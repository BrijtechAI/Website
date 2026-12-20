import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

/**
 * Formerly a testimonials carousel. The previous testimonials, client names
 * and "trusted by" strip were unverifiable template content and were removed
 * (2026-12-20). Restore real, permissioned client proof here when available.
 */
const steps = [
  {
    icon: Search,
    title: '1. Discovery call',
    description:
      'A free 30-minute call to understand your product, timeline and budget. We reply within 1 business day and tell you honestly if we are not the right fit.',
  },
  {
    icon: PenTool,
    title: '2. Scope & USD quote',
    description:
      'A written scope with milestones, timeline and a clear price in USD — projects typically start from $8,000. No surprise line items later.',
  },
  {
    icon: Code2,
    title: '3. Build with weekly demos',
    description:
      'Agile delivery from Bangalore, India, with daily overlap with UK/EU hours and overlap with US Eastern mornings. You see working software every week.',
  },
  {
    icon: Rocket,
    title: '4. Launch & support',
    description:
      'Deployment, handover documentation and maintenance options agreed upfront, so your product keeps running after launch.',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            How Working With <span className="gradient-text">BrijTech</span> Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            An India-based studio working with clients in the US, UK, EU and Australia —
            clear scope, USD pricing and regular demos from first call to launch.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-shadow p-8 rounded-2xl h-full"
              >
                <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/contact"
            className="inline-block brand-gradient-primary text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300"
          >
            Book a Free Consultation
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">We reply within 1 business day.</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
