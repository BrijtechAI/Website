import { Link } from 'react-router-dom';
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, Globe, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To innovate and empower businesses with next-generation technology solutions that drive sustainable growth and competitive advantage.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be a trusted India-based engineering partner for ambitious teams around the world.'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Trust, speed, scalability, and innovation form the foundation of everything we do, ensuring exceptional results for our clients.'
    },
    {
      icon: Users,
      title: 'Our Team',
      description: 'A diverse collective of visionary developers, designers, and strategists united by passion for technological excellence.'
    }
  ];

  const achievements = [
    { icon: Award, number: 'India', label: 'Bangalore-based studio', color: 'primary' },
    { icon: Globe, number: 'Global', label: 'US · UK · EU · Australia', color: 'secondary' },
    { icon: Users, number: 'Overlap', label: 'Daily timezone overlap', color: 'accent' },
    { icon: TrendingUp, number: 'USD', label: 'Transparent pricing', color: 'primary' }
  ];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-orbitron font-bold mb-6">
              About <span className="gradient-text">BrijTech</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We are a forward-thinking software development company specializing in creating 
              innovative, scalable solutions that transform businesses and accelerate digital transformation
            </p>
          </motion.div>

          {/* Company Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <motion.div
                    className="glass p-8 rounded-3xl h-full hover:glow transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <div className="w-16 h-16 brand-gradient-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-orbitron font-semibold mb-4">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass p-12 rounded-3xl mb-24"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    className="space-y-4"
                  >
                    <div className="w-16 h-16 brand-gradient-primary rounded-2xl flex items-center justify-center mx-auto">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl md:text-4xl font-orbitron font-bold gradient-text">
                      {achievement.number}
                    </div>
                    <div className="text-muted-foreground">{achievement.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How we work */}
      <section id="team" className="py-24 bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">
            India-Based, <span className="gradient-text">Working Globally</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            BrijTech is based in Bangalore, India and works remotely with clients in the
            US, UK, EU and Australia. We keep daily overlap with UK/EU working hours and
            overlap with US Eastern mornings, price in USD, and reply within 1 business day.
            Book a call to meet the people who would actually work on your project.
          </p>
          <Link to="/contact" className="inline-block brand-gradient-primary text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300">
            Book a Free Consultation
          </Link>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-orbitron font-bold mb-6">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  BrijTech is an AI and software development studio based in Bangalore, India.
                  We help founders and businesses around the world turn ambitious ideas into
                  working web, mobile and AI products.
                </p>
                <p>
                  We work remotely across time zones — daily overlap with the UK and EU,
                  and overlap with US Eastern mornings — with clear USD pricing, written
                  milestones and regular demos so you always know where your project stands.
                </p>
                <p>
                  Our focus areas are AI/ML and automation, cloud-native architecture, and
                  modern web and mobile applications. Tell us what you are building and we
                  will reply within 1 business day with honest next steps.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="glass p-8 rounded-3xl">
                <img
                  src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Our Journey"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <h3 className="text-2xl font-orbitron font-semibold mb-4">
                  Innovation at Our Core
                </h3>
                <p className="text-muted-foreground">
                  Based in Bangalore, India, working with clients in the US, UK, EU and Australia.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;