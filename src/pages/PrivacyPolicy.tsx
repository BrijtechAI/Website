import React from 'react';
import LegalLayout, { type LegalSection } from '@/components/ui/legal-layout';

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const sections: LegalSection[] = [
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: (
      <>
        <p>
          We collect information you provide directly to us, such as when you create an
          account, contact us, or use our services. This may include:
        </p>
        <List
          items={[
            'Personal information (name, email address, phone number)',
            'Company information (company name, job title, industry)',
            'Technical information (IP address, browser type, device information)',
            'Usage data (how you interact with our services)',
            'Communication data (messages, feedback, support requests)',
          ]}
        />
      </>
    ),
  },
  {
    id: 'how-we-use-your-information',
    title: 'How We Use Your Information',
    body: (
      <>
        <p>We use the information we collect to:</p>
        <List
          items={[
            'Provide, maintain, and improve our services',
            'Process transactions and send related information',
            'Send technical notices, updates, and support messages',
            'Respond to your comments, questions, and customer service requests',
            'Communicate with you about products, services, and events',
            'Monitor and analyze trends, usage, and activities',
            'Detect, investigate, and prevent fraudulent transactions',
          ]}
        />
      </>
    ),
  },
  {
    id: 'information-security',
    title: 'Information Security',
    body: (
      <>
        <p>
          We implement appropriate technical and organizational measures to protect your
          personal information:
        </p>
        <List
          items={[
            'Encryption of data in transit and at rest',
            'Regular security assessments and audits',
            'Access controls and authentication mechanisms',
            'Employee training on data protection',
            'Incident response procedures',
            'Compliance with industry security standards',
            'Regular backup and disaster recovery procedures',
          ]}
        />
      </>
    ),
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing',
    body: (
      <>
        <p>
          We do not sell, trade, or otherwise transfer your personal information to third
          parties except:
        </p>
        <List
          items={[
            'With your explicit consent',
            'To trusted service providers who assist in our operations',
            'When required by law or to protect our rights',
            'In connection with a merger, acquisition, or sale of assets',
            'To prevent fraud or security threats',
            'For legitimate business purposes with appropriate safeguards',
          ]}
        />
      </>
    ),
  },
  {
    id: 'your-rights-and-choices',
    title: 'Your Rights and Choices',
    body: (
      <>
        <p>You have the following rights regarding your personal information:</p>
        <List
          items={[
            'Access: Request access to your personal information',
            'Correction: Request correction of inaccurate information',
            'Deletion: Request deletion of your personal information',
            'Portability: Request transfer of your information',
            'Objection: Object to processing of your information',
            'Restriction: Request restriction of processing',
          ]}
        />
        <p>
          To exercise these rights, please contact us at{' '}
          <a href="mailto:support@brijtech.in">support@brijtech.in</a>.
        </p>
      </>
    ),
  },
  {
    id: 'cookies-and-tracking',
    title: 'Cookies and Tracking',
    body: (
      <>
        <p>We use cookies and similar tracking technologies to:</p>
        <List
          items={[
            'Remember your preferences and settings',
            'Analyze website traffic and usage patterns',
            'Provide personalized content and advertisements',
            'Improve our services and user experience',
          ]}
        />
        <p>
          You can control cookies through your browser settings. However, disabling cookies
          may affect the functionality of our services.
        </p>
      </>
    ),
  },
  {
    id: 'contact-information',
    title: 'Contact Information',
    body: (
      <>
        <p>
          If you have any questions about this Privacy Policy or our data practices, please
          contact us:
        </p>
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:support@brijtech.in">support@brijtech.in</a>
          <br />
          <strong>Studio:</strong> Remote-first, working worldwide
        </p>
      </>
    ),
  },
];

const PrivacyPolicy: React.FC = () => (
  <LegalLayout
    title="Privacy"
    serifAccent="policy"
    intro="Your privacy is important to us. This policy explains how we collect, use, and protect your personal information."
    updated="January 15, 2025"
    sections={sections}
  />
);

export default PrivacyPolicy;
