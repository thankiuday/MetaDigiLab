import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Lightbulb, 
  TrendingUp,
  CheckCircle,
  Clock,
  Award,
  BarChart3
} from 'lucide-react';

const Consulting = () => {
  const consultingServices = [
    {
      icon: Target,
      title: "Strategic Planning",
      description: "Develop comprehensive technology strategies aligned with your business objectives.",
      benefits: [
        "Technology Roadmap Development",
        "ROI Analysis & Projections",
        "Risk Assessment",
        "Implementation Timeline"
      ]
    },
    {
      icon: Lightbulb,
      title: "Solution Architecture",
      description: "Design scalable, robust architectures that support your long-term growth.",
      benefits: [
        "System Architecture Design",
        "Technology Stack Selection",
        "Integration Planning",
        "Scalability Assessment"
      ]
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization",
      description: "Analyze and improve your existing systems for maximum efficiency.",
      benefits: [
        "Performance Audits",
        "Bottleneck Identification",
        "Optimization Recommendations",
        "Monitoring Setup"
      ]
    },
    {
      icon: Users,
      title: "Team Training",
      description: "Empower your team with Oracle APEX expertise and best practices.",
      benefits: [
        "Developer Training Programs",
        "Best Practices Workshops",
        "Mentoring Sessions",
        "Knowledge Transfer"
      ]
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We analyze your current systems, business processes, and objectives to understand your unique requirements."
    },
    {
      step: "02",
      title: "Strategy",
      description: "Our experts develop a comprehensive strategy tailored to your specific needs and long-term goals."
    },
    {
      step: "03",
      title: "Planning",
      description: "We create detailed implementation plans with clear timelines, milestones, and resource requirements."
    },
    {
      step: "04",
      title: "Execution",
      description: "Our team works closely with you to implement the strategy and ensure successful outcomes."
    }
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
              <span className="text-primary-500 font-medium">Expert Consulting</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-6">
              Strategic Oracle APEX{' '}
              <span className="gradient-text">Consulting</span>
            </h1>
            
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-4xl mx-auto leading-relaxed">
              Get expert guidance to optimize your Oracle APEX investments, accelerate development, 
              and achieve your technology goals with confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Consulting Services */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Our Consulting Services
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto">
              Comprehensive consulting services to guide your Oracle APEX journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {consultingServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">
                  {service.title}
                </h3>
                
                <p className="text-light-textMuted dark:text-dark-textMuted mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <li
                      key={benefitIndex}
                      className="flex items-center text-sm text-light-textMuted dark:text-dark-textMuted"
                    >
                      <CheckCircle className="w-4 h-4 text-primary-500 mr-3 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-light-card/30 dark:bg-dark-card/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-light-text dark:text-dark-text mb-6">
              Our Consulting Process
            </h2>
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto">
              A proven methodology that delivers results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </motion.div>
                
                <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">
                  {step.title}
                </h3>
                
                <p className="text-light-textMuted dark:text-dark-textMuted leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, number: "95%", label: "Projects On Time" },
              { icon: Award, number: "500+", label: "Successful Consultations" },
              { icon: BarChart3, number: "300%", label: "Average ROI Improvement" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <div className="text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                
                <div className="text-light-textMuted dark:text-dark-textMuted">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Accelerate Your Success?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get expert Oracle APEX consulting to optimize your technology investments.
            </p>
            <motion.button
              className="px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Consulting;
