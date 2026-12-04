import { describe, it, expect } from "vitest";
import { CERT_DOMAINS, requestArgs, validationChanges } from "../scripts/aws/cert-template.mjs";

/**
 * The certificate CloudFront serves for the real domains (AWS plan, owner 2026-12-04). CloudFront
 * accepts only us-east-1 certificates, and the account's region policy allows only GLOBAL services
 * there (ACM yes, CloudFormation no), so it is requested from ACM directly and its validation
 * records are written to our Route 53 zone (global) by validationChanges.
 */
describe("certificate request", () => {
  it("covers the apex, www and intl, validated by DNS, with a fixed idempotency token", () => {
    expect(CERT_DOMAINS).toEqual(["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com"]);
    const a = requestArgs();
    expect(a).toEqual([
      "--domain-name", "pyqvault.com",
      "--subject-alternative-names", "www.pyqvault.com", "intl.pyqvault.com",
      "--validation-method", "DNS",
      "--idempotency-token", "pyqvault2026b",
    ]);
  });
});

describe("validation records", () => {
  const rr = (n: string) => ({ Name: `_${n}.pyqvault.com.`, Type: "CNAME", Value: `_${n}.acm-validations.aws.` });
  const described = {
    Certificate: {
      DomainValidationOptions: [
        { DomainName: "pyqvault.com", ResourceRecord: rr("a") },
        { DomainName: "www.pyqvault.com", ResourceRecord: rr("b") },
        { DomainName: "intl.pyqvault.com", ResourceRecord: rr("c") },
      ],
    },
  };

  it("writes one CNAME per name ACM asks for", () => {
    const c = validationChanges(described);
    expect(c).toEqual(["a", "b", "c"].map((n) => ({
      Action: "UPSERT",
      ResourceRecordSet: { Name: `_${n}.pyqvault.com.`, Type: "CNAME", TTL: 300, ResourceRecords: [{ Value: `_${n}.acm-validations.aws.` }] },
    })));
  });

  it("writes a record ACM repeats for two names only once", () => {
    const twice = { Certificate: { DomainValidationOptions: [...described.Certificate.DomainValidationOptions, { DomainName: "x", ResourceRecord: rr("a") }] } };
    expect(validationChanges(twice)).toHaveLength(3);
  });

  it("returns null until ACM has made every record", () => {
    const partial = { Certificate: { DomainValidationOptions: [{ DomainName: "pyqvault.com" }, ...described.Certificate.DomainValidationOptions.slice(1)] } };
    expect(validationChanges(partial)).toBeNull();
  });

  it("refuses a record outside pyqvault.com", () => {
    const odd = { Certificate: { DomainValidationOptions: [{ DomainName: "pyqvault.com", ResourceRecord: { Name: "_a.example.com.", Type: "CNAME", Value: "x." } }] } };
    expect(() => validationChanges(odd)).toThrow(/pyqvault\.com/);
  });
});
