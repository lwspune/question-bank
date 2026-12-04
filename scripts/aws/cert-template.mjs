// The certificate CloudFront serves for pyqvault.com, www and intl (AWS plan, owner 2026-12-04).
// CloudFront takes certificates only from us-east-1, so this stack is deployed there. ACM checks
// each name through a record it adds to our Route 53 zone, which works only once the .com registry
// names Route 53's servers. Kept if the stack is deleted: CloudFront may still be serving it.
//   node scripts/aws/cert-template.mjs <out.json>
import { writeFileSync } from "node:fs";

export const CERT_DOMAINS = ["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com"];

export function buildCertTemplate() {
  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "Certificate for pyqvault.com, www and intl (CloudFront, us-east-1), validated in Route 53",
    Parameters: { HostedZoneId: { Type: "AWS::Route53::HostedZone::Id" } },
    Resources: {
      Certificate: {
        Type: "AWS::CertificateManager::Certificate",
        DeletionPolicy: "Retain",
        Properties: {
          DomainName: CERT_DOMAINS[0],
          SubjectAlternativeNames: CERT_DOMAINS.slice(1),
          ValidationMethod: "DNS",
          DomainValidationOptions: CERT_DOMAINS.map((d) => ({ DomainName: d, HostedZoneId: { Ref: "HostedZoneId" } })),
        },
      },
    },
    Outputs: { CertificateArn: { Value: { Ref: "Certificate" } } },
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  if (!process.argv[2]) {
    console.error("usage: cert-template.mjs <out.json>");
    process.exit(2);
  }
  writeFileSync(process.argv[2], JSON.stringify(buildCertTemplate(), null, 2));
}
