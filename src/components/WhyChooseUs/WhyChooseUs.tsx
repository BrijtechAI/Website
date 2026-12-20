import { Link } from 'react-router-dom';
import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Shield, Brain, Cloud, Lightbulb, TrendingUp } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const advantages = [
    {
      icon: Rocket,
      title: 'Fast & Scalable Development',
      description: 'Agile methodologies and modern frameworks ensure rapid delivery without compromising on quality or scalability.',
      stat: 'Agile',
      color: 'primary'
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Secure-by-design development: encryption in transit, access controls and careful handling of client data.',
      stat: 'Secure',
      color: 'secondary'
    },
    {
      icon: Brain,
      title: 'AI-Driven Innovation',
      description: 'Leverage cutting-edge artificial intelligence and machine learning to create intelligent solutions.',
      stat: 'AI-first',
      color: 'accent'
    },
    {
      icon: Cloud,
      title: 'Cloud-Native & Future-Ready',
      description: 'Built for the cloud with auto-scaling, high availability, and future-proof architecture.',
      stat: 'Cloud',
      color: 'primary'
    },
    {
      icon: TrendingUp,
      title: 'Transparent Delivery',
      description: 'Clear scope, milestones and regular demos — you always know what is built, what is next and what it costs in USD.',
      stat: 'USD pricing',
      color: 'secondary'
    },
    {
      icon: Lightbulb,
      title: 'Innovation-First Approach',
      description: 'Stay ahead of the curve with emerging technologies and forward-thinking solutions.',
      stat: 'Practical',
      color: 'accent'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'brand-gradient-primary';
      case 'secondary':
        return 'brand-gradient-secondary';
      case 'accent':
        return 'brand-gradient-secondary';
      default:
        return 'brand-gradient-primary';
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Why Choose <span className="brand-text-gradient">BrijTech</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            An India-based team with daily timezone overlap for UK/EU clients and
            overlap with US Eastern mornings — without US-agency overhead.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <motion.div
                  className="card-shadow p-8 rounded-2xl h-full transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {advantage.stat}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                    {advantage.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {advantage.description}
                  </p>
                  
                  {/* Hover effect indicator */}
                  <motion.div
                    className="h-1 bg-primary rounded-full mt-6 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link to="/contact"
            className="btn-primary px-12 py-4 text-lg"
>
Start Your Project Today
                  </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;