/**
 * `mustCreateUser`: a test user that is created, or a failure that says why.
 *
 * 152 test files call `auth.admin.createUser`, and many read the result as
 * `data.user!.id` with the error thrown away. On 2026-12-05 two of them
 * (billing-grant, upload-rls) failed as "Cannot read properties of null",
 * which names neither the call nor the reason. This helper throws with the
 * label and Supabase's own message, retries what looks like a passing blip,
 * and waits out a rate limit, as `mustSignIn` does.
 */
import { describe, it, expect } from "vitest";
import { mustCreateUser } from "./helpers/fixture";

type Result = { data: { user: { id: string } | null }; error: { message: string } | null };

function fakeAdmin(results: Result[]) {
  const calls: unknown[] = [];
  return {
    calls,
    auth: {
      admin: {
        createUser: async (attrs: unknown) => {
          calls.push(attrs);
          return results[Math.min(calls.length - 1, results.length - 1)];
        },
      },
    },
  };
}

const ATTRS = { email: "alice@test.local", password: "pw", email_confirm: true };
const ok = (id: string): Result => ({ data: { user: { id } }, error: null });
const fail = (message: string): Result => ({ data: { user: null }, error: { message } });
const FAST = { waitMs: 1, maxWaits: 2, backoffMs: 1 };

describe("mustCreateUser", () => {
  it("returns the new user's id and passes the attributes straight through", async () => {
    const admin = fakeAdmin([ok("u1")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).resolves.toBe("u1");
    expect(admin.calls).toEqual([ATTRS]);
  });

  it("THROWS on a real error at once, naming the label and the reason", async () => {
    const admin = fakeAdmin([fail("A user with this email address has already been registered")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).rejects.toThrow(
      /create user "alice" failed: A user with this email address has already been registered/,
    );
    expect(admin.calls).toHaveLength(1);
  });

  it("throws when the call succeeds but returns no user", async () => {
    const admin = fakeAdmin([{ data: { user: null }, error: null }]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).rejects.toThrow(/create user "alice" failed: no user returned/);
  });

  it("retries a passing blip and returns the user it then gets", async () => {
    const admin = fakeAdmin([fail("fetch failed"), ok("u2")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).resolves.toBe("u2");
    expect(admin.calls).toHaveLength(2);
  });

  it("names the earlier blip when its retry finds the user already made", async () => {
    // The blip may have reached the server: the user exists, and the retry says so.
    const admin = fakeAdmin([fail("Database error creating new user"), fail("A user with this email address has already been registered")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).rejects.toThrow(/after "Database error creating new user"/);
  });

  it("gives up on blips after three tries, with the reason", async () => {
    const admin = fakeAdmin([fail("socket hang up")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).rejects.toThrow(/create user "alice" failed: socket hang up/);
    expect(admin.calls).toHaveLength(3);
  });

  it("WAITS OUT a rate limit a bounded number of times, then throws with the reason", async () => {
    const admin = fakeAdmin([fail("Request rate limit reached")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).rejects.toThrow(/Request rate limit reached/);
    expect(admin.calls).toHaveLength(3); // first try + 2 waits
  });

  it("returns the user once a rate limit has passed", async () => {
    const admin = fakeAdmin([fail("Request rate limit reached"), ok("u3")]);
    await expect(mustCreateUser("alice", admin, ATTRS, FAST)).resolves.toBe("u3");
  });
});
