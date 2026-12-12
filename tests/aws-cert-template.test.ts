import { describe, it, expect } from "vitest";
import { CERT_DOMAINS, coveringCertificate, requestArgs, validationChanges } from "../scripts/aws/cert-template.mjs";
import { TEACHER_ORIGIN } from "../src/lib/sites/teacher";
import { DATA_ORIGIN } from "../src/lib/sites/data";

/**
 * The certificate CloudFront serves for the real domains (AWS plan, owner 2026-12-04). CloudFront
 * accepts only us-east-1 certificates, and the account's region policy allows only GLOBAL services
 * there (ACM yes, CloudFormation no), so it is requested from ACM directly and its validation
 * records are written to our Route 53 zone (global) by validationChanges.
 */
describe("certificate request", () => {
  it("covers the apex, www, intl, the teacher site and the data site, validated by DNS, with a fixed idempotency token", () => {
    expect(CERT_DOMAINS).toEqual(["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com", "createquestionpaper.pyqvault.com", "data.pyqvault.com"]);
    const a = requestArgs();
    expect(a).toEqual([
      "--domain-name", "pyqvault.com",
      "--subject-alternative-names", "www.pyqvault.com", "intl.pyqvault.com", "createquestionpaper.pyqvault.com", "data.pyqvault.com",
      "--validation-method", "DNS",
      // A new name list needs a new token, or ACM hands back the earlier request: 2026c (four
      // names, the teacher site), 2026d (five, the data site, 2026-12-12).
      "--idempotency-token", "pyqvault2026d",
    ]);
  });

  it("names the teacher site's host as the app does", () => {
    expect(CERT_DOMAINS).toContain(new URL(TEACHER_ORIGIN).hostname);
  });

  it("names the data site's host as the app does", () => {
    expect(CERT_DOMAINS).toContain(new URL(DATA_ORIGIN).hostname);
  });
});

describe("reusing a certificate already made", () => {
  // `aws acm list-certificates` summaries: the live three-name certificate and a new four-name one.
  const old3 = {
    CertificateArn: "arn:old",
    DomainName: "pyqvault.com",
    SubjectAlternativeNameSummaries: ["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com"],
    Status: "ISSUED",
  };
  const new4 = { ...old3, CertificateArn: "arn:new", SubjectAlternativeNameSummaries: [...CERT_DOMAINS] };

  it("skips a certificate that misses a name (the live three-name one)", () => {
    expect(coveringCertificate({ CertificateSummaryList: [old3] })).toBeNull();
  });

  it("reuses one that covers every name", () => {
    expect(coveringCertificate({ CertificateSummaryList: [old3, new4] })).toBe("arn:new");
  });

  it("never reuses a failed or expired one", () => {
    expect(coveringCertificate({ CertificateSummaryList: [{ ...new4, Status: "FAILED" }] })).toBeNull();
    expect(coveringCertificate({ CertificateSummaryList: [{ ...new4, Status: "EXPIRED" }] })).toBeNull();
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
