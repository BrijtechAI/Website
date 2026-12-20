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
    id: 'service-agreement',
    title: 'Service Agreement',
    body: (
      <>
        <p>
          By accessing and using BrijTech&apos;s services, you agree to be bound by these
          Terms of Service:
        </p>
        <List
          items={[
            'These terms constitute a legally binding agreement between you and BrijTech',
            'You must be at least 18 years old to use our services',
            'You represent that you have the authority to enter into this agreement',
            'These terms apply to all users, clients, and visitors of our services',
            'We reserve the right to modify these terms at any time with notice',
          ]}
        />
      </>
    ),
  },
  {
    id: 'scope-of-services',
    title: 'Scope of Services',
    body: (
      <>
        <p>
          BrijTech provides software development and technology consulting services
          including:
        </p>
        <List
          items={[
            'Custom software development and programming',
            'Web and mobile application development',
            'Cloud infrastructure and DevOps services',
            'AI/ML solution development and implementation',
            'UI/UX design and digital strategy consulting',
            'Technical consulting and code review services',
            'Ongoing maintenance and support services',
          ]}
        />
      </>
    ),
  },
  {
    id: 'client-responsibilities',
    title: 'Client Responsibilities',
    body: (
      <>
        <p>As our client, you agree to:</p>
        <List
          items={[
            'Provide accurate and complete project requirements',
            'Supply necessary access, credentials, and resources',
            'Respond to requests for feedback and approvals in a timely manner',
            'Respect intellectual property rights of third parties',
            'Pay all fees according to the agreed payment schedule',
            'Maintain confidentiality of proprietary information',
            'Use our services in compliance with applicable laws',
          ]}
        />
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual Property',
    body: (
      <>
        <p>Intellectual property rights are handled as follows:</p>
        <List
          items={[
            'Client retains ownership of their pre existing intellectual property',
            'BrijTech retains ownership of our pre existing tools and methodologies',
            "Custom code developed specifically for client becomes client's property upon full payment",
            'Open source components remain subject to their respective licenses',
            'BrijTech may use general knowledge and experience gained from projects',
            'Both parties respect and protect confidential information',
          ]}
        />
      </>
    ),
  },
  {
    id: 'payment-terms',
    title: 'Payment Terms',
    body: (
      <>
        <p>Payment terms and conditions:</p>
        <List
          items={[
            'Project fees are outlined in individual service agreements',
            'Payment schedules are typically milestone-based',
            'Invoices are due within 30 days of receipt',
            'Late payments may incur additional fees',
            'Work may be suspended for overdue payments',
            'All fees are non-refundable unless otherwise specified',
          ]}
        />
      </>
    ),
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    body: (
      <>
        <p>
          To the maximum extent permitted by law, BrijTech&apos;s liability is limited to the
          amount paid for the specific service that gave rise to the claim. We are not liable
          for:
        </p>
        <List
          items={[
            'Indirect, incidental, or consequential damages',
            'Loss of profits, data, or business opportunities',
            'Third party claims or actions',
            'Force majeure events beyond our control',
            "Client's failure to follow our recommendations",
          ]}
        />
      </>
    ),
  },
  {
    id: 'termination',
    title: 'Termination',
    body: (
      <>
        <p>Either party may terminate services under the following conditions:</p>
        <List
          items={[
            'With 30 days written notice for ongoing services',
            'Immediately for material breach of terms',
            'For non-payment of fees after notice period',
            'For violation of intellectual property rights',
          ]}
        />
        <p>
          Upon termination, all outstanding fees become immediately due and payable.
        </p>
      </>
    ),
  },
  {
    id: 'contact-information',
    title: 'Contact Information',
    body: (
      <>
        <p>For questions about these Terms of Service, please contact us:</p>
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:support@brijtech.in">support@brijtech.in</a>
          <br />
          <strong>Studio:</strong> Remote first, working worldwide
        </p>
      </>
    ),
  },
];

const TermsOfService: React.FC = () => (
  <LegalLayout
    title="Terms of"
    serifAccent="service"
    intro="These terms govern your use of BrijTech's services and establish the rights and responsibilities of both parties."
    updated="January 15, 2025"
    sections={sections}
  />
);

export default TermsOfService;
