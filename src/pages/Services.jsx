import { motion } from 'framer-motion';
import { 
  RefreshCw, 
  Zap, 
  Users, 
  Database,
  Code,
  Shield,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: RefreshCw,
      title: "Legacy System Modernization",
      description: "Transform your outdated systems into modern, efficient Oracle APEX applications with seamless data migration and enhanced performance.",
      features: [
        "Database Migration & Optimization",
        "Legacy System Analysis",
        "Modern UI/UX Design",
        "Performance Enhancement",
        "Security Upgrades"
      ],
      gradient: "from-blue-500 to-purple-500",
      bgGradient: "from-blue-500/10 to-purple-500/10"
    },
    {
      icon: Zap,
      title: "Rapid Application Development",
      description: "Build enterprise-grade applications faster with our proven Oracle APEX development methodologies and best practices.",
      features: [
        "Agile Development Process",
        "Custom Component Libraries",
        "API Integration",
        "Responsive Design",
        "Cross-platform Compatibility"
      ],
      gradient: "from-primary-500 to-emerald-500",
      bgGradient: "from-primary-500/10 to-emerald-500/10"
    },
    {
      icon: Users,
      title: "Expert Consulting & Training",
      description: "Get strategic guidance from Oracle APEX experts to optimize your development process and maximize ROI on your technology investments.",
      features: [
        "Architecture Planning",
        "Technical Strategy",
        "Team Training",
        "Performance Audits",
        "Best Practices Implementation"
      ],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10"
    },
    {
      icon: Database,
      title: "Database Design & Optimization",
      description: "Design robust, scalable database architectures that support your business growth and ensure optimal performance.",
      features: [
        "Database Architecture",
        "Performance Tuning",
        "Data Modeling",
        "Query Optimization",
        "Backup & Recovery"
      ],
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-500/10 to-red-500/10"
    },
    {
      icon: Code,
      title: "Custom Development Solutions",
      description: "Develop tailored Oracle APEX applications that perfectly match your unique business requirements and workflows.",
      features: [
        "Custom Workflows",
        "Business Logic Implementation",
        "Third-party Integrations",
        "Mobile Optimization",
        "Real-time Features"
      ],
      gradient: "from-indigo-500 to-blue-500",
      bgGradient: "from-indigo-500/10 to-blue-500/10"
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Implement enterprise-grade security measures and ensure compliance with industry standards and regulations.",
      features: [
        "Security Audits",
        "Access Control",
        "Data Encryption",
        "Compliance Management",
        "Risk Assessment"
      ],
      gradient: "from-green-500 to-teal-500",
      bgGradient: "from-green-500/10 to-teal-500/10"
    }
  ];

  return (
    <div className="min-h-screen pt-16 sm:pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-3 xs:px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-light-bg via-primary-50/20 to-primary-100/10 dark:from-dark-bg dark:via-primary-900/10 dark:to-primary-800/5">
        <div className="max-w-6xl mx-auto text-center px-2 sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 mb-6">
              <Code className="w-5 h-5 text-primary-500 mr-2" />
              <span className="text-primary-500 font-medium">Our Services</span>
            </div>
            
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-text dark:text-dark-text mb-4 sm:mb-6">
              Comprehensive Oracle APEX{' '}
              <span className="gradient-text">Solutions</span>
            </h1>
            
            <p className="text-base xs:text-lg sm:text-xl text-light-textMuted dark:text-dark-textMuted max-w-4xl mx-auto leading-relaxed px-2">
              From legacy modernization to custom development, we provide end-to-end Oracle APEX services 
              that transform your business operations and drive sustainable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 lg:py-20 px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="group relative"
              >
                <div className="card hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 h-full">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4 group-hover:text-primary-500 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-light-textMuted dark:text-dark-textMuted mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-light-textMuted dark:text-dark-textMuted"
                      >
                        <CheckCircle className="w-4 h-4 text-primary-500 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Button */}
                  <button
                    className="group/btn relative w-full py-3 px-6 border border-primary-500/30 text-primary-500 rounded-lg font-medium hover:bg-primary-500 hover:text-white transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-3 xs:px-4 sm:px-6 lg:px-8 bg-light-card/30 dark:bg-dark-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-4 sm:mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-base xs:text-lg sm:text-xl text-light-textMuted dark:text-dark-textMuted mb-6 sm:mb-8 px-2">
              Let's discuss your project and create a custom solution that drives results.
            </p>
            <motion.button
              className="button-primary w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
