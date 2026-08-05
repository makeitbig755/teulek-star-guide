import { PageLayout, Section } from "./PageLayout";

const PrivacyPolicy = () => (
  <PageLayout title="Privacy Policy" lastUpdated="12 April 2026">
    <Section title="Introduction">
      <p>
        Myro ("we", "our", "us") operates a mobile application that provides astrology,
        numerology, psychic and tarot readings via human and AI-powered consultants. Myro is
        operated by <strong>Teulek Ventures LLP</strong>.
      </p>
    </Section>

    <Section title="1. Information We Collect">
      <ul>
        <li>Phone number (for login and authentication)</li>
        <li>
          Date of birth, time of birth and place of birth (required to generate Kundli,
          matchmaking, horoscope and similar astrological reports)
        </li>
        <li>Gender</li>
        <li>
          Name and, where provided, details of family members (e.g., for matchmaking or child
          name suggestions)
        </li>
        <li>Chat and call history with consultants</li>
        <li>
          Payment and transaction records (excluding full card/bank details, which are handled
          by our payment providers)
        </li>
      </ul>
    </Section>

    <Section title="2. How We Use Your Information">
      <ul>
        <li>Create and manage user accounts</li>
        <li>Provide personalized astrology, numerology, psychic and tarot readings and reports</li>
        <li>Enable communication with human and AI-powered consultants</li>
        <li>Process payments, refunds and cancellations</li>
        <li>Improve app experience and consultant quality</li>
      </ul>
    </Section>

    <Section title="3. AI-Powered Consultants and Automated Processing">
      <p>
        Some readings on Myro are generated or assisted by AI-powered consultants. Where you
        interact with an AI-powered consultant, your birth details and chat inputs are processed
        by automated systems (which may include third-party AI service providers under
        contractual confidentiality obligations) to generate your reading. We take reasonable
        steps to ensure such providers do not use your data for purposes beyond providing the
        Service.
      </p>
    </Section>

    <Section title="4. Payments">
      <ul>
        <li>
          Myro offers paid services, currently charged on a per-reading and per-minute basis for
          chat/call consultations, and on a per-order basis for reports; pricing models may
          change from time to time
        </li>
        <li>Payments are processed securely via third-party payment providers</li>
        <li>We do not store your full payment card or bank account details</li>
      </ul>
    </Section>

    <Section title="5. Chat and User Interaction">
      <ul>
        <li>Users can chat with human and AI-powered consultants</li>
        <li>
          Conversations may be stored to improve service quality, resolve disputes, and provide
          support
        </li>
      </ul>
    </Section>

    <Section title="6. Data Sharing">
      <p>We do not sell user data. We may share data only:</p>
      <ul>
        <li>With service providers (for app functionality, payments, and AI-assisted readings)</li>
        <li>If required by law or a valid legal request</li>
      </ul>
    </Section>

    <Section title="7. Data Retention">
      <p>
        We retain your account, birth details and chat/call history for as long as your account
        remains active, and for a reasonable period thereafter as needed to resolve disputes,
        comply with legal obligations, or enforce our agreements. You may request earlier
        deletion as described in Section 9.
      </p>
    </Section>

    <Section title="8. Data Security">
      <p>We take reasonable steps to protect your data using secure systems and practices.</p>
    </Section>

    <Section title="9. User Rights">
      <ul>
        <li>Request access to, correction of, or deletion of your account and data</li>
        <li>Withdraw consent to non-essential data processing, where applicable</li>
        <li>Contact us or our Grievance Officer for any privacy-related concerns</li>
      </ul>
    </Section>

    <Section title="10. Children's Privacy">
      <p>Our app is not intended for users under 18.</p>
    </Section>

    <Section title="11. Changes to This Policy">
      <p>We may update this Privacy Policy from time to time.</p>
    </Section>

    <Section title="12. Grievance Officer">
      <p>
        In accordance with applicable Indian data protection law, any complaints or grievances
        relating to this Privacy Policy may be addressed to our Grievance Officer at the contact
        details below.
      </p>
    </Section>

    <Section title="13. Contact Us">
      <p>
        Email: <a href="mailto:makeitbig755@gmail.com">makeitbig755@gmail.com</a>
      </p>
    </Section>
  </PageLayout>
);

export default PrivacyPolicy;
