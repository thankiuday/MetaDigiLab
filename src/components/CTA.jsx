import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Rocket, 
  Calendar,
  CheckCircle,
  Star,
  Users,
  Award
} from 'lucide-react';

const CTA = () => {
  const ref = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.8]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const features = [
    { icon: CheckCircle, text: "Free Consultation" },
    { icon: Users, text: "Expert Team" },
    { icon: Award, text: "Proven Results" },
    { icon: Star, text: "5-Star Rating" }
  ];

  return (
    <section 
      ref={ref} 
      className="relative section-padding bg-gradient-to-br from-light-bg via-primary-50/20 to-primary-100/10 dark:from-dark-bg dark:via-primary-900/10 dark:to-primary-800/5 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0"
      >
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            x: [0, 30, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-primary-400/20 to-primary-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, -50, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-3xl"
        />

        {/* Floating Icons */}
        {[Sparkles, Rocket, Star].map((Icon, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{
              left: `${20 + index * 30}%`,
              top: `${30 + index * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 360],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5
            }}
          >
            <Icon className="w-6 h-6 text-primary-400" />
          </motion.div>
        ))}
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main CTA Content */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 mb-8"
          >
            <Rocket className="w-5 h-5 text-primary-500 mr-2" />
            <span className="text-primary-500 font-medium">Ready to Transform?</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-light-text dark:text-dark-text mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Ready to Build the{' '}
            <span className="gradient-text relative">
              Future
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-primary-400/20 to-primary-600/20 rounded-lg blur-lg"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </span>
            ?
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-light-textMuted dark:text-dark-textMuted mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Join hundreds of satisfied clients who've transformed their business with our expertise. 
            Let's discuss your project and turn your vision into reality.
          </motion.p>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-4 rounded-lg bg-light-card/50 dark:bg-dark-card/50 backdrop-blur-sm border border-light-border/30 dark:border-dark-border/30"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                custom={index}
                animation={{ delay: 0.8 + index * 0.1 }}
              >
                <motion.div
                  className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-2"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(0,166,147,0.3)",
                      "0 0 20px rgba(0,166,147,0.6)",
                      "0 0 0px rgba(0,166,147,0.3)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                >
                  <feature.icon className="w-5 h-5 text-white" />
                </motion.div>
                <span className="text-sm font-medium text-light-text dark:text-dark-text text-center">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={{ perspective: "1000px" }}
        >
          {/* Primary CTA Button */}
          <motion.button
            className="group relative px-12 py-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-primary-500/30 overflow-hidden min-w-[280px]"
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              boxShadow: "0 30px 60px rgba(0, 166, 147, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              transformStyle: "preserve-3d",
              transformOrigin: "center center"
            }}
            animate={{
              boxShadow: [
                "0 20px 40px rgba(0, 166, 147, 0.3)",
                "0 25px 50px rgba(0, 166, 147, 0.4)",
                "0 20px 40px rgba(0, 166, 147, 0.3)"
              ]
            }}
            transition={{
              boxShadow: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            {/* Magnetic Background Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(45, 212, 191, 0.3), transparent 40%)`
              }}
            />
            
            {/* Pulse Effect */}
            <motion.div
              className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100"
              animate={{
                scale: [0, 2],
                opacity: [0.3, 0]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />

            <span className="relative z-10 flex items-center justify-center">
              <Calendar className="mr-3 w-6 h-6" />
              Schedule Free Consultation
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="ml-3 w-6 h-6" />
              </motion.div>
            </span>
          </motion.button>

          {/* Secondary CTA Button */}
          <motion.button
            className="group relative px-10 py-6 border-2 border-primary-500 text-primary-500 rounded-2xl font-bold text-lg hover:bg-primary-500 hover:text-white transition-all duration-300 overflow-hidden backdrop-blur-sm min-w-[240px]"
            whileHover={{ 
              scale: 1.05,
              rotateY: -5,
              borderColor: "#2dd4bf"
            }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              transformStyle: "preserve-3d",
              transformOrigin: "center center"
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 flex items-center justify-center">
              <Sparkles className="mr-2 w-5 h-5" />
              View Portfolio
            </span>
          </motion.button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <p className="text-light-textMuted dark:text-dark-textMuted text-sm mb-4">
            Trusted by 500+ companies worldwide
          </p>
          <div className="flex justify-center items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
              >
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
              </motion.div>
            ))}
            <span className="ml-2 text-light-textMuted dark:text-dark-textMuted text-sm">
              4.9/5 Rating
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
