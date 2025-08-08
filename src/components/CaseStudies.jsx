import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Clock,
  Award,
  ExternalLink,
  CheckCircle
} from 'lucide-react';

const CaseStudies = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const caseStudies = [
    {
      id: 1,
      client: "Global Manufacturing Corp",
      title: "Enterprise ERP Modernization",
      description: "Transformed a 20-year-old legacy system into a modern Oracle APEX solution, improving efficiency by 300% and reducing operational costs by $2M annually.",
      image: "/api/placeholder/600/400",
      results: [
        { icon: TrendingUp, label: "300% Efficiency Gain", value: "300%" },
        { icon: Users, label: "5,000+ Users", value: "5K+" },
        { icon: Clock, label: "6 Months Delivery", value: "6M" },
        { icon: Award, label: "$2M Cost Savings", value: "$2M" }
      ],
      technologies: ["Oracle APEX", "PL/SQL", "REST APIs", "JavaScript"],
      category: "Enterprise",
      gradient: "from-blue-600 to-purple-600",
      bgGradient: "from-blue-500/10 to-purple-500/10"
    },
    {
      id: 2,
      client: "HealthTech Solutions",
      title: "Patient Management System",
      description: "Built a comprehensive patient management platform that streamlined operations for 50+ healthcare facilities, improving patient care and reducing administrative overhead.",
      image: "/api/placeholder/600/400",
      results: [
        { icon: Users, label: "50+ Facilities", value: "50+" },
        { icon: TrendingUp, label: "85% Time Reduction", value: "85%" },
        { icon: Clock, label: "4 Months Delivery", value: "4M" },
        { icon: Award, label: "HIPAA Compliant", value: "100%" }
      ],
      technologies: ["Oracle APEX", "REST APIs", "Security", "Mobile"],
      category: "Healthcare",
      gradient: "from-green-600 to-teal-600",
      bgGradient: "from-green-500/10 to-teal-500/10"
    }
  ];

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 opacity-30"
      >
        <div className="absolute top-40 left-20 w-96 h-96 bg-gradient-to-r from-primary-400/20 to-primary-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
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
            <Award className="w-5 h-5 text-primary-500 mr-2" />
            <span className="text-primary-500 font-medium">Success Stories</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-6">
            <span className="gradient-text">Proven</span> Results
          </h2>
          
          <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-3xl mx-auto leading-relaxed">
            See how we've helped businesses transform their operations and achieve 
            remarkable results with our Oracle APEX expertise.
          </p>
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-20">
          {caseStudies.map((study, index) => (
            <CaseStudyCard 
              key={study.id} 
              study={study} 
              index={index} 
              isReverse={index % 2 === 1}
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
          <div className="card max-w-4xl mx-auto text-center p-12">
            <h3 className="text-3xl font-bold text-light-text dark:text-dark-text mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-light-textMuted dark:text-dark-textMuted mb-8 text-lg">
              Join hundreds of satisfied clients who've transformed their business with our expertise.
            </p>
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
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CaseStudyCard = ({ study, index, isReverse }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const wipeProgress = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isReverse ? 'lg:flex-row-reverse' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Content */}
      <div className={`${isReverse ? 'lg:order-2' : ''} space-y-6`}>
        <motion.div
          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${study.bgGradient} border border-primary-500/20`}
          whileHover={{ scale: 1.05 }}
        >
          {study.category}
        </motion.div>

        <div>
          <h3 className="text-lg text-primary-500 font-medium mb-2">
            {study.client}
          </h3>
          <h4 className="text-3xl md:text-4xl font-bold text-light-text dark:text-dark-text mb-4">
            {study.title}
          </h4>
          <p className="text-light-textMuted dark:text-dark-textMuted text-lg leading-relaxed">
            {study.description}
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-2 gap-4">
          {study.results.map((result, resultIndex) => (
            <motion.div
              key={resultIndex}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + resultIndex * 0.1 }}
              className="bg-light-card dark:bg-dark-card rounded-lg p-4 border border-light-border dark:border-dark-border"
              whileHover={{ scale: 1.05 }}
            >
              <result.icon className="w-6 h-6 text-primary-500 mb-2" />
              <div className="text-2xl font-bold gradient-text mb-1">
                {result.value}
              </div>
              <div className="text-sm text-light-textMuted dark:text-dark-textMuted">
                {result.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technologies */}
        <div>
          <h5 className="text-sm font-medium text-light-textMuted dark:text-dark-textMuted mb-3">
            Technologies Used:
          </h5>
          <div className="flex flex-wrap gap-2">
            {study.technologies.map((tech, techIndex) => (
              <motion.span
                key={techIndex}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + techIndex * 0.1 }}
                className="px-3 py-1 bg-primary-500/10 text-primary-500 rounded-full text-sm font-medium border border-primary-500/20"
                whileHover={{ scale: 1.1 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <motion.button
          className="group flex items-center text-primary-500 font-medium hover:text-primary-400 transition-colors duration-300"
          whileHover={{ x: 5 }}
        >
          View Full Case Study
          <ExternalLink className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
        </motion.button>
      </div>

      {/* Image with Wipe Effect */}
      <div className={`${isReverse ? 'lg:order-1' : ''} relative`}>
        <motion.div
          className="relative overflow-hidden rounded-2xl shadow-2xl"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Placeholder Image */}
          <div className={`w-full h-80 lg:h-96 bg-gradient-to-br ${study.gradient} rounded-2xl flex items-center justify-center relative overflow-hidden`}>
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                backgroundPosition: isHovered ? ["0% 0%", "100% 100%"] : "0% 0%"
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: "30px 30px"
              }}
            />
            
            <div className="text-center z-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              <h4 className="text-white text-xl font-bold mb-2">
                {study.client}
              </h4>
              <p className="text-white/80">
                Success Story
              </p>
            </div>
          </div>

          {/* Wipe Effect Overlay */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${study.gradient}`}
            style={{
              x: useTransform(wipeProgress, [0, 1], ["0%", "100%"]),
            }}
            initial={{ x: "0%" }}
          />

          {/* Glow Effect on Hover */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${study.gradient} opacity-0 blur-xl`}
            animate={{
              opacity: isHovered ? 0.3 : 0
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CaseStudies;
