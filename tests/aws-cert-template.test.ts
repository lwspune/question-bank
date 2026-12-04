import { describe, it, expect } from "vitest";
import { buildCertTemplate, CERT_DOMAINS } from "../scripts/aws/cert-template.mjs";

/**
 * The certificate CloudFront serves for the real domains (AWS plan, owner 2026-12-04). CloudFront
 * accepts only certificates made in us-east-1. It is validated by DNS in our Route 53 zone, which
 * works only once the .com registry names Route 53's servers.
 */
describe("certificate", () => {
  const t: any = buildCertTemplate();
  const c = t.Resources.Certificate.Properties;

  it("covers the apex, www and intl, and nothing else", () => {
    expect(CERT_DOMAINS).toEqual(["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com"]);
    expect(c.DomainName).toBe("pyqvault.com");
    expect(c.SubjectAlternativeNames).toEqual(["www.pyqvault.com", "intl.pyqvault.com"]);
  });

  it("validates every name by DNS in the given Route 53 zone", () => {
    expect(c.ValidationMethod).toBe("DNS");
    expect(c.DomainValidationOptions.map((o: any) => o.DomainName)).toEqual(CERT_DOMAINS);
    for (const o of c.DomainValidationOptions) expect(o.HostedZoneId).toEqual({ Ref: "HostedZoneId" });
  });

  it("is kept if the stack is deleted, and puts out its ARN", () => {
    expect(t.Resources.Certificate.DeletionPolicy).toBe("Retain");
    expect(t.Outputs.CertificateArn.Value).toEqual({ Ref: "Certificate" });
  });
});
