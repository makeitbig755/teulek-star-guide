import { PageLayout, Section } from "./PageLayout";

const Contact = () => (
  <PageLayout title="Contact Us">
    <Section title="Get in touch">
      <p>For support, refunds, cancellations or any other query, reach out to us:</p>
      <ul>
        <li>
          Email:{" "}
          <a href="mailto:makeitbig755@gmail.com">makeitbig755@gmail.com</a>
        </li>
        <li>
          Phone: <a href="tel:+918796912438">+91 87969 12438</a>
        </li>
      </ul>
    </Section>

    <Section title="Registered office">
      <p>
        Teulek Ventures LLP
        <br />
        Fourth Floor, V-10/43, V Block, DLF Phase 3
        <br />
        Gurugram, Haryana, 122002
        <br />
        India
      </p>
    </Section>
  </PageLayout>
);

export default Contact;
