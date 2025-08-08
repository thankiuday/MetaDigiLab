import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Target, 
  Heart,
  Lightbulb,
  Shield,
  Zap,
  Globe
} from 'lucide-react';

const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is our priority. We build lasting partnerships through exceptional service and results."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of technology trends to deliver cutting-edge solutions that drive competitive advantage."
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in every client relationship."
    },
    {
      icon: Zap,
      title: "Excellence",
      description: "We pursue perfection in every project, delivering quality that exceeds expectations."
    }
  ];

  const team = [
    {
      name: "John Anderson",
      role: "CEO & Founder",
      image: "/api/placeholder/300/300",
      bio: "15+ years of Oracle APEX expertise with a passion for transforming businesses through technology."
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      image: "/api/placeholder/300/300",
      bio: "Technical visionary with deep expertise in enterprise architecture and system design."
    },
    {
      name: "Michael Rodriguez",
      role: "Lead Developer",
      image: "/api/placeholder/300/300",
      bio: "Oracle APEX specialist focused on creating scalable, high-performance applications."
    },
    {
      name: "Emily Johnson",
      role: "Solutions Architect",
      image: "/api/placeholder/300/300",
      bio: "Expert in designing complex system integrations and modernization strategies."
    }
  ];

  const milestones = [
    { year: "2018", title: "Company Founded", description: "Started with a vision to democratize Oracle APEX development" },
    { year: "2019", title: "First Major Client", description: "Delivered our first enterprise-scale modernization project" },
    { year: "2020", title: "Team Expansion", description: "Grew to 15+ Oracle APEX specialists and consultants" },
    { year: "2021", title: "Industry Recognition", description: "Awarded 'Oracle Partner of the Year' for innovation" },
    { year: "2022", title: "Global Reach", description: "Expanded services to clients across 25+ countries" },
    { year: "2023", title: "500+ Projects", description: "Celebrated 500+ successful project deliveries" }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-light-bg via-primary-50/20 to-primary-100/10 dark:from-dark-bg dark:via-primary-900/10 dark:to-primary-800/5">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 mb-6">
              <Users className="w-5 h-5 text-primary-500 mr-2" />
              <span className="text-primary-500 font-medium">About Us</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-6">
              Transforming Businesses with{' '}
              <span className="gradient-text">Oracle APEX</span>
            </h1>
            
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-4xl mx-auto leading-relaxed">
              Since 2018, we've been helping businesses modernize their systems and accelerate growth 
              through innovative Oracle APEX solutions. Our passion for technology drives everything we do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
                Our Story
              </h2>
              <p className="text-light-textMuted dark:text-dark-textMuted leading-relaxed mb-6">
                Meta Digi Labs was born from a simple observation: businesses were struggling with 
                outdated systems that hindered their growth. We saw the transformative power of 
                Oracle APEX and knew we could help organizations unlock their full potential.
              </p>
              <p className="text-light-textMuted dark:text-dark-textMuted leading-relaxed mb-6">
                What started as a small team of passionate developers has grown into a leading 
                Oracle APEX consultancy, serving clients across the globe. Our commitment to 
                excellence and innovation remains unchanged.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">500+</div>
                  <div className="text-light-textMuted dark:text-dark-textMuted">Projects Delivered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">98%</div>
                  <div className="text-light-textMuted dark:text-dark-textMuted">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="w-full h-96 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                <Globe className="w-24 h-24 text-white opacity-80" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-light-card/30 dark:bg-dark-card/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Our Values
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="text-center"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">
                  {value.title}
                </h3>
                
                <p className="text-light-textMuted dark:text-dark-textMuted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto">
              Passionate experts dedicated to your success
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                  {member.name}
                </h3>
                
                <div className="text-primary-500 font-medium mb-4">
                  {member.role}
                </div>
                
                <p className="text-light-textMuted dark:text-dark-textMuted text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="section-padding bg-light-card/30 dark:bg-dark-card/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto">
              Key milestones in our growth and success
            </p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={`flex items-center gap-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1 card">
                  <div className="text-2xl font-bold gradient-text mb-2">
                    {milestone.year}
                  </div>
                  <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-light-textMuted dark:text-dark-textMuted">
                    {milestone.description}
                  </p>
                </div>
                
                <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex-shrink-0" />
                
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted mb-8">
              Let's discuss how we can help transform your business with Oracle APEX.
            </p>
            <motion.button
              className="button-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
