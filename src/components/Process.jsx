import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Search, 
  Lightbulb, 
  Code, 
  Rocket, 
  CheckCircle,
  ArrowDown 
} from 'lucide-react';

const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const steps = [
    {
      icon: Search,
      title: "Discovery & Analysis",
      description: "We dive deep into your business requirements, analyze existing systems, and identify optimization opportunities.",
      details: [
        "Stakeholder interviews",
        "System architecture review",
        "Performance assessment",
        "Gap analysis"
      ],
      color: "from-blue-500 to-purple-500",
      bgColor: "from-blue-500/10 to-purple-500/10"
    },
    {
      icon: Lightbulb,
      title: "Strategy & Planning",
      description: "Our experts craft a comprehensive roadmap tailored to your specific needs and business objectives.",
      details: [
        "Technical strategy development",
        "Resource planning",
        "Timeline definition",
        "Risk assessment"
      ],
      color: "from-primary-500 to-emerald-500",
      bgColor: "from-primary-500/10 to-emerald-500/10"
    },
    {
      icon: Code,
      title: "Development & Testing",
      description: "We build robust, scalable solutions using Oracle APEX best practices and rigorous testing methodologies.",
      details: [
        "Agile development",
        "Code reviews",
        "Automated testing",
        "Quality assurance"
      ],
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/10 to-pink-500/10"
    },
    {
      icon: Rocket,
      title: "Deployment & Support",
      description: "Seamless deployment with comprehensive training and ongoing support to ensure your success.",
      details: [
        "Production deployment",
        "User training",
        "Documentation",
        "24/7 support"
      ],
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/10 to-red-500/10"
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-light-card/30 dark:bg-dark-card/30 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-primary-400/30 to-primary-600/30 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/30 to-pink-400/30 rounded-full blur-2xl"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 mb-6"
          >
            <CheckCircle className="w-5 h-5 text-primary-500 mr-2" />
            <span className="text-primary-500 font-medium">Our Process</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-6">
            <span className="gradient-text">Proven</span> Development Process
          </h2>
          
          <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto leading-relaxed">
            Our systematic approach ensures every project is delivered on time, 
            within budget, and exceeds expectations.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* SVG Path */}
          <div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 md:w-1">
            <svg
              className="w-full h-full"
              viewBox="0 0 4 100"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M2,0 L2,100"
                stroke="url(#gradient)"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                style={{ pathLength }}
                transition={{ duration: 0.5 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00A693" />
                  <stop offset="50%" stopColor="#2dd4bf" />
                  <stop offset="100%" stopColor="#5eead4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Process Steps */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <ProcessStep 
                key={index}
                step={step}
                index={index}
                scrollProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessStep = ({ step, index, scrollProgress }) => {
  const isEven = index % 2 === 0;
  
  // Calculate when this step should animate based on scroll progress
  const stepProgress = useTransform(
    scrollProgress,
    [index * 0.25, (index + 1) * 0.25],
    [0, 1]
  );

  const opacity = useTransform(stepProgress, [0, 0.5], [0, 1]);
  const x = useTransform(stepProgress, [0, 1], [isEven ? -50 : 50, 0]);

  return (
    <motion.div
      style={{ opacity, x }}
      className={`flex items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-col md:flex-row gap-8`}
    >
      {/* Content */}
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'} text-center md:text-left`}>
        <motion.div
          className="card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500"
          whileHover={{ scale: 1.02, y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mx-auto md:mx-0 ${
              isEven ? 'md:ml-auto' : 'md:mr-auto'
            } mb-6 shadow-lg`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            <step.icon className="w-8 h-8 text-white" />
          </motion.div>

          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">
            {step.title}
          </h3>
          
          <p className="text-light-textMuted dark:text-dark-textMuted mb-6 leading-relaxed">
            {step.description}
          </p>

          <ul className="space-y-2">
            {step.details.map((detail, detailIndex) => (
              <motion.li
                key={detailIndex}
                initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: detailIndex * 0.1 }}
                className={`flex items-center text-sm text-light-textMuted dark:text-dark-textMuted ${
                  isEven ? 'md:justify-end' : 'md:justify-start'
                } justify-center`}
              >
                <CheckCircle className={`w-4 h-4 text-primary-500 flex-shrink-0 ${
                  isEven ? 'md:order-2 md:ml-2' : 'mr-2'
                }`} />
                {detail}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Timeline Node */}
      <motion.div
        className="relative flex items-center justify-center w-16 h-16 bg-light-bg dark:bg-dark-bg border-4 border-primary-500 rounded-full shadow-lg z-10"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2, type: "spring", stiffness: 200 }}
      >
        <motion.div
          className="w-6 h-6 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Step Number */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
          {index + 1}
        </div>
      </motion.div>

      {/* Spacer for mobile */}
      <div className="flex-1 md:block hidden" />
    </motion.div>
  );
};

export default Process;
