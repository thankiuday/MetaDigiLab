import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  RefreshCw, 
  Zap, 
  Users, 
  ArrowRight, 
  CheckCircle,
  Code2,
  Database,
  Shield
} from 'lucide-react';

const Services = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const services = [
    {
      icon: RefreshCw,
      title: "Legacy Modernization",
      description: "Transform outdated systems into modern, efficient Oracle APEX applications with seamless data migration and enhanced performance.",
      features: [
        "Database Migration & Optimization",
        "Legacy System Analysis",
        "Modern UI/UX Design",
        "Performance Enhancement"
      ],
      gradient: "from-blue-500 to-purple-500",
      bgGradient: "from-blue-500/10 to-purple-500/10",
      hoverGradient: "from-blue-400 to-purple-400"
    },
    {
      icon: Zap,
      title: "Rapid Development",
      description: "Build enterprise-grade applications faster with our proven Oracle APEX development methodologies and best practices.",
      features: [
        "Agile Development Process",
        "Custom Component Libraries",
        "API Integration",
        "Responsive Design"
      ],
      gradient: "from-primary-500 to-emerald-500",
      bgGradient: "from-primary-500/10 to-emerald-500/10",
      hoverGradient: "from-primary-400 to-emerald-400"
    },
    {
      icon: Users,
      title: "Expert Consulting",
      description: "Get strategic guidance from Oracle APEX experts to optimize your development process and maximize ROI on your technology investments.",
      features: [
        "Architecture Planning",
        "Technical Strategy",
        "Team Training",
        "Performance Audits"
      ],
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      hoverGradient: "from-purple-400 to-pink-400"
    }
  ];

  return (
    <section ref={ref} className="py-12 sm:py-16 lg:py-20 px-3 xs:px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 opacity-30"
      >
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-primary-400/20 to-primary-600/20 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 mb-6"
          >
            <Code2 className="w-5 h-5 text-primary-500 mr-2" />
            <span className="text-primary-500 font-medium">Our Services</span>
          </motion.div>
          
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-light-text dark:text-dark-text mb-4 sm:mb-6">
            <span className="gradient-text">Precision</span> in Every Solution
          </h2>
          
          <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto leading-relaxed">
            We specialize in delivering enterprise-grade Oracle APEX solutions that transform 
            businesses through innovative technology and expert craftsmanship.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              service={service} 
              index={index} 
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center mt-20"
        >
          <motion.button
            className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-semibold text-lg shadow-xl shadow-primary-500/25 overflow-hidden"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 25px 50px rgba(0, 166, 147, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 flex items-center">
              Explore All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className="group relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className={`relative card hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 h-full overflow-hidden ${
          isHovered ? 'border-primary-500/30' : ''
        }`}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {/* Magnetic Gradient Effect */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${service.bgGradient} opacity-0 transition-opacity duration-300`}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          style={{
            background: isHovered
              ? `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 166, 147, 0.1), transparent 40%)`
              : undefined,
          }}
        />

        {/* Icon */}
        <motion.div
          className={`relative z-10 w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
          whileHover={{ 
            scale: 1.1,
            rotate: 5,
          }}
          transition={{ duration: 0.3 }}
        >
          <service.icon className="w-8 h-8 text-white" />
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-2xl"
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
              opacity: isHovered ? [0.2, 0.4, 0.2] : 0.2,
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4 group-hover:text-primary-500 transition-colors duration-300">
            {service.title}
          </h3>
          
          <p className="text-light-textMuted dark:text-dark-textMuted mb-6 leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <ul className="space-y-3 mb-6">
            {service.features.map((feature, featureIndex) => (
              <motion.li
                key={featureIndex}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + featureIndex * 0.1 }}
                className="flex items-center text-sm text-light-textMuted dark:text-dark-textMuted"
              >
                <CheckCircle className="w-4 h-4 text-primary-500 mr-3 flex-shrink-0" />
                {feature}
              </motion.li>
            ))}
          </ul>

          {/* Learn More Button */}
          <motion.button
            className="group/btn relative w-full py-3 px-6 border border-primary-500/30 text-primary-500 rounded-lg font-medium hover:bg-primary-500 hover:text-white transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 flex items-center justify-center">
              Learn More
              <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </span>
          </motion.button>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-4 right-4 w-20 h-20 opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Database className="w-full h-full text-primary-500" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
