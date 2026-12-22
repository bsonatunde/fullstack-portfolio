import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Coffee, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  const stats = [
    { icon: <Award size={24} />, number: '3+', label: 'Years Experience' },
    { icon: <Coffee size={24} />, number: '50+', label: 'Projects Completed' },
    { icon: <Heart size={24} />, number: '100%', label: 'Client Satisfaction' },
    { icon: <User size={24} />, number: '20+', label: 'Happy Clients' }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            I build web and mobile software, from the interface to the systems behind it.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-summary-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="about-tag">My Journey</div>
            <h3>Building modern web and mobile products with purpose</h3>
            <p>
              I&apos;m a full-stack and mobile developer based in Lagos, Nigeria. I work on web applications, APIs, and mobile products, taking projects from the interface through the services and data behind them.
            </p>
            <p>
              I value clear communication, maintainable code, and thoughtful user experiences. I like to understand the problem first, then choose a straightforward approach and build it carefully.
            </p>

            <div className="about-highlights">
              <h4>What I Bring</h4>
              <ul>
                <li>Full-stack web development expertise</li>
                <li>Mobile app development (React Native, Flutter)</li>
                <li>Modern JavaScript frameworks and libraries</li>
                <li>Database design and optimization</li>
                <li>API development and integration</li>
                <li>Agile development methodologies</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="about-stats-panel"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="stats-card">
              <h4>Fast facts</h4>
              <p className="stats-description">
                A proven developer with experience across web, mobile, backend, and product delivery.
              </p>
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-block">
                    <div className="stat-icon">{stat.icon}</div>
                    <div>
                      <div className="stat-number">{stat.number}</div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
