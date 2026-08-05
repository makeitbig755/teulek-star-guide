import { PageLayout, Section } from "./PageLayout";

const TermsAndConditions = () => (
  <PageLayout title="Terms and Conditions" lastUpdated="August 5, 2026">
    <Section title="1. Acceptance of Terms">
      <p>
        By accessing or using <strong>Myro</strong>, you agree to be bound by these Terms and
        Conditions. Our services are intended for users aged 18 and above. If you do not agree
        to these terms, please refrain from using the platform.
      </p>
    </Section>

    <Section title="2. Nature of Service (The Disclaimer)">
      <p>
        All tarot readings, astrology consultations, and spiritual guidance provided on this
        platform are for entertainment purposes only.
      </p>
      <ul>
        <li>
          <strong>No Guarantees</strong>: Predictions are not a guarantee of future events.
        </li>
        <li>
          <strong>Not Professional Advice</strong>: Readings do not substitute for professional
          legal, medical, or financial advice.
        </li>
      </ul>
    </Section>

    <Section title="3. User Accounts & Wallet">
      <ul>
        <li>
          <strong>Accuracy:</strong> You are responsible for maintaining the confidentiality of
          your login credentials.
        </li>
        <li>
          <strong>Wallet Balance:</strong> Once a chat/call session has started or a report has
          been generated, that service is considered delivered and is non-refundable. Refunds
          are considered only in limited cases — a platform technical issue, a duplicate
          payment, or a cancellation within 1 hour of payment before the session/report has
          begun — per our full{" "}
          <a href="#/refund-policy">Refund &amp; Cancellation Policy</a>.
        </li>
        <li>
          <strong>Transaction Security:</strong> All payments are processed through secure
          third-party gateways.
        </li>
      </ul>
    </Section>

    <Section title="4. Privacy & Data">
      <p>
        Your privacy is our priority. We collect minimal data required to provide a personalized
        experience. Please refer to our{" "}
        <a href="#/privacy-policy">Privacy Policy</a> for details on how your chat transcripts
        and personal details are encrypted and stored.
      </p>
    </Section>

    <Section title="5. Code of Conduct">
      <p>
        Users are expected to maintain a respectful tone with readers. Any form of harassment,
        hate speech, or sharing of personal contact information during a session will lead to an
        immediate permanent ban.
      </p>
    </Section>

    <Section title="6. Governing Law">
      <p>
        This platform is operated by <strong>Teulek Ventures LLP</strong>. These Terms are
        governed by the laws of India, and any disputes are subject to the exclusive
        jurisdiction of the courts of Gurugram, Haryana.
      </p>
    </Section>
  </PageLayout>
);

export default TermsAndConditions;
