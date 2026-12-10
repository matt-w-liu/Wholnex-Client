import { LegalDocument } from '@/components/legal-document';

const CONTACT_EMAIL = 'ravindrakuvar@wholnex.net';

/** Terms & Conditions text as supplied by WHOLNEX. Publication status lives in src/lib/legal.ts. */
export function TermsPage() {
  return (
    <LegalDocument id="terms">
      <p>
        These Terms and Conditions (“Terms”) govern your use of the VPN services (“Service”) provided by FluxShield VPN
        and all associated websites (the “Site”). By accessing or using the Service, you agree to these Terms, which
        form a legally binding agreement between you and FluxShield VPN.
      </p>

      <h2>1. Acceptable Use Policy</h2>
      <p>
        You agree to use the Service in accordance with all applicable laws and regulations. You must not use the
        Service in any way that:
      </p>
      <ul>
        <li>Involves sending unsolicited or unauthorized messages.</li>
        <li>Involves accessing, sharing, or distributing unlawful content.</li>
        <li>Infringes on intellectual property rights.</li>
        <li>Attempts to gain unauthorized access to networks, devices, or systems.</li>
        <li>Harms, disrupts, or interferes with the Service or other users.</li>
      </ul>
      <p>
        Violation of this Acceptable Use Policy may result in temporary or permanent restrictions, including blocking
        access to the Service. FluxShield VPN grants you a limited, non-exclusive license to use the application solely
        for its intended purpose. Any unauthorized copying, modification, or reverse engineering of the software is
        prohibited.
      </p>

      <h2>2. Privacy and Data Collection</h2>
      <p>
        FluxShield VPN is committed to protecting your privacy. We do not collect or store personal browsing activity,
        traffic logs, or any information that identifies what users do online.
      </p>
      <p>To maintain and improve the Service, we may collect the following non-personal information:</p>
      <ul>
        <li>Device type and operating system</li>
        <li>App version and performance metrics</li>
        <li>Connection timestamps</li>
        <li>Aggregated data transfer amounts</li>
        <li>Diagnostic or crash information (non-identifiable)</li>
      </ul>
      <p>
        This information is used exclusively to improve performance, ensure stability, and troubleshoot technical
        issues. Any analytics or diagnostic data shared with third-party service providers is anonymous and
        non-identifiable.
      </p>

      <h2>3. Disclaimers</h2>
      <p>
        The Service is provided on an “as is” and “as available” basis. FluxShield VPN does not make any warranties,
        expressed or implied, including fitness for a particular purpose, reliability, or uninterrupted availability.
      </p>
      <p>You acknowledge that:</p>
      <ul>
        <li>Network conditions, third-party services, and external factors may affect performance.</li>
        <li>
          FluxShield VPN is not responsible for any losses or damages arising from service interruptions, connectivity
          issues, or third-party website content.
        </li>
        <li>
          Links to external websites are provided for convenience only and FluxShield VPN is not responsible for their
          content or practices.
        </li>
      </ul>
      <p>You use the Service and Site at your own discretion and risk.</p>

      <h2>4. Service Availability</h2>
      <p>
        FluxShield VPN aims to maintain high service availability. However, temporary interruptions may occur due to:
      </p>
      <ul>
        <li>Maintenance or updates</li>
        <li>Network limitations</li>
        <li>User device configuration</li>
        <li>Server load or capacity</li>
        <li>Events outside our control</li>
      </ul>
      <p>We will make reasonable efforts to restore the Service promptly when disruptions occur.</p>

      <h2>5. Changes to the Terms</h2>
      <p>
        FluxShield VPN may update these Terms from time to time to reflect changes in regulations, service
        improvements, or operational adjustments. Continued use of the Service after changes are published constitutes
        acceptance of the updated Terms.
      </p>

      <h2>6. Contact Information</h2>
      <p>
        If you have any questions regarding these Terms, please contact us at:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalDocument>
  );
}

export default TermsPage;
