import { PageLayout, Section } from "./PageLayout";

const About = () => (
  <PageLayout title="About Myro">
    <Section title="Who we are">
      <p>
        Myro is an online astrology app built by <strong>Teulek Ventures LLP</strong>. On our
        platform, the first chat or reading is free.
      </p>
      <p>
        Our current focus is tarot astrology, with more services on the way, including Vedic,
        Hindu, Nadi, Western and KP astrology, numerology, Lal Kitab astrology, Prashna Chart,
        psychic reading, face reading, palmistry, Vastu, Drik Panchang and Janampatri.
      </p>
    </Section>

    <Section title="What we offer">
      <ul>
        <li>Detailed, personalized predictions</li>
        <li>Kundli and matchmaking services (Kundli Milan)</li>
        <li>Daily, weekly, monthly and yearly horoscopes</li>
        <li>Live tarot reading / chat sessions with astrologers</li>
      </ul>
      <p>
        We list the best astrologers on our platform, with affordable, per-reading pricing.
      </p>
    </Section>

    <Section title="We can help with">
      <ul className="grid grid-cols-2 gap-x-4">
        <li>Career</li>
        <li>Relationship</li>
        <li>Marriage obstacles</li>
        <li>Education</li>
        <li>Child name suggestions</li>
        <li>Match-making</li>
        <li>Abroad settlement</li>
        <li>Remedial consultancy</li>
        <li>Gemstones consultancy</li>
      </ul>
    </Section>

    <Section title="Disclaimer">
      <p>
        Myro is a marketplace for experts in astrology, numerology, psychic and tarot reading.
        Myro charges for the chat/call service offered on this platform on a per-minute or
        per-reading basis and holds no responsibility or liability for the reality or reliability
        of the astrological effects on human physiology by any products or services represented
        or sold. We do not take responsibility for the accuracy of the astrological predictions.
      </p>
    </Section>

    <Section title="Company">
      <p>
        Myro is operated by <strong>Teulek Ventures LLP</strong>, registered at Fourth Floor,
        V-10/43, V Block, DLF Phase 3, Gurugram, Haryana, 122002, India.
      </p>
    </Section>
  </PageLayout>
);

export default About;
