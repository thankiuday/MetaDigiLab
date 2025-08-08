import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight, Code, Database, Zap, Sparkles, Cpu, Globe } from 'lucide-react';

const Hero = () => {
  const ref = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 15]);

  // Mouse parallax effect
  const mouseX = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });
  const mouseY = useSpring(useMotionValue(0), { stiffness: 100, damping: 30 });

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX - innerWidth / 2) / innerWidth;
      const y = (clientY - innerHeight / 2) / innerHeight;
      
      setMousePosition({ x, y });
      mouseX.set(x * 15);
      mouseY.set(y * 15);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const quoteWords = ["We", "Turn", "Ideas", "Into", "Reality"];
  const subWords = [
    "Modernizing", "Business", "with", "Enterprise-Grade", 
    "Oracle", "APEX", "Solutions"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      rotateX: -90,
      scale: 0.5
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.2, 0.65, 0.3, 0.9],
        type: "spring",
        stiffness: 100
      }
    }
  };

  const floating3DElements = [
    { 
      icon: Code, 
      delay: 0, 
      x: "15%", 
      y: "20%", 
      size: "w-16 h-16",
      color: "from-blue-400 to-purple-400",
      rotateAxis: "rotateY"
    },
    { 
      icon: Database, 
      delay: 0.5, 
      x: "85%", 
      y: "25%", 
      size: "w-20 h-20",
      color: "from-primary-400 to-emerald-400",
      rotateAxis: "rotateX"
    },
    { 
      icon: Zap, 
      delay: 1, 
      x: "75%", 
      y: "70%", 
      size: "w-14 h-14",
      color: "from-purple-400 to-pink-400",
      rotateAxis: "rotateZ"
    },
    { 
      icon: Sparkles, 
      delay: 1.5, 
      x: "10%", 
      y: "75%", 
      size: "w-12 h-12",
      color: "from-orange-400 to-red-400",
      rotateAxis: "rotateY"
    },
    { 
      icon: Cpu, 
      delay: 2, 
      x: "90%", 
      y: "60%", 
      size: "w-16 h-16",
      color: "from-indigo-400 to-blue-400",
      rotateAxis: "rotateX"
    },
    { 
      icon: Globe, 
      delay: 2.5, 
      x: "20%", 
      y: "50%", 
      size: "w-14 h-14",
      color: "from-green-400 to-teal-400",
      rotateAxis: "rotateZ"
    }
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20">
      {/* Animated Background */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-light-bg via-primary-50/30 to-primary-100/20 dark:from-dark-bg dark:via-primary-900/20 dark:to-primary-800/10 z-0"
      />
      
      {/* 3D Floating Background Elements */}
      <motion.div
        style={{ opacity, rotateX, scale }}
        className="absolute inset-0 overflow-hidden z-1"
      >
        {/* Enhanced Gradient Orbs with 3D effect */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-primary-400/30 to-primary-600/30 rounded-full blur-3xl"
          style={{
            transform: `translateX(${mousePosition.x * 5}px) translateY(${mousePosition.y * 5}px)`
          }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, 50, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          style={{
            transform: `translateX(${mousePosition.x * -3}px) translateY(${mousePosition.y * -3}px)`
          }}
        />

        {/* Subtle Floating Tech Icons */}
        {floating3DElements.map((item, index) => (
          <motion.div
            key={index}
            className="absolute pointer-events-none hidden md:block"
            style={{ 
              left: item.x, 
              top: item.y
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={isVisible ? { 
              opacity: [0, 0.4, 0.3],
              scale: [0, 1, 1],
              y: [0, -5, 0]
            } : {}}
            transition={{
              delay: item.delay + 1,
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.div
              className={`${item.size} bg-gradient-to-br ${item.color} rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/10`}
              animate={{
                boxShadow: [
                  "0 4px 16px rgba(0,166,147,0.1)",
                  "0 6px 20px rgba(0,166,147,0.2)",
                  "0 4px 16px rgba(0,166,147,0.1)"
                ],
                scale: [1, 1.02, 1]
              }}
              transition={{
                boxShadow: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                scale: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            >
              <item.icon className="w-6 h-6 text-white/80 drop-shadow-sm" />
              
              {/* Very subtle pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-white/10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0, 0.3]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: index * 1
                }}
              />
            </motion.div>
          </motion.div>
        ))}

        {/* Elegant Space Background */}
        <motion.div className="absolute inset-0 overflow-hidden">
          {/* Subtle Floating Particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-primary-400/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, -200],
                opacity: [0, 0.6, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeOut"
              }}
            />
          ))}
          
          {/* Gentle Twinkling Stars */}
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute bg-white/60 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${0.5 + Math.random() * 1}px`,
                height: `${0.5 + Math.random() * 1}px`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
          
          {/* Soft Ambient Glow */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 25% 25%, rgba(0, 166, 147, 0.05) 0%, transparent 50%), radial-gradient(ellipse at 75% 75%, rgba(59, 130, 246, 0.03) 0%, transparent 50%)',
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Minimalist Light Rays */}
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={`ray-${i}`}
              className="absolute"
              style={{
                left: `${20 + i * 30}%`,
                top: '-10%',
                width: '1px',
                height: '120%',
                background: `linear-gradient(180deg, transparent 0%, rgba(0, 166, 147, 0.1) 30%, rgba(0, 166, 147, 0.05) 70%, transparent 100%)`,
                transform: `rotate(${-15 + i * 15}deg)`,
              }}
              animate={{
                opacity: [0, 0.3, 0],
                scaleY: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 6 + i * 2,
                repeat: Infinity,
                delay: i * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        style={{ opacity, x: mouseX * 0.3, y: mouseY * 0.3 }}
        className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center"
      >
        {/* Main Quote - "We Turn Ideas Into Reality" */}
        <motion.div
          className="mb-12"
          style={{ perspective: "1000px" }}
        >
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-4 px-2"
            style={{ transformStyle: "preserve-3d" }}
          >
            {quoteWords.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className={`inline-block mx-2 ${
                  index === 2 || index === 4 ? 'gradient-text' : 'text-light-text dark:text-dark-text'
                }`}
                style={{ 
                  transformOrigin: "center"
                }}
                whileHover={{
                  color: "#00A693"
                }}
                animate={{
                  textShadow: [
                    "0 0 0px rgba(0,166,147,0)",
                    "0 0 10px rgba(0,166,147,0.3)",
                    "0 0 0px rgba(0,166,147,0)"
                  ]
                }}
                transition={{
                  hover: {
                    duration: 0.2,
                    ease: "easeOut"
                  },
                  textShadow: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated Underline */}
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2, duration: 1, ease: "easeOut" }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.h2
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight mb-6 sm:mb-8 px-2"
          style={{ perspective: "1000px" }}
        >
          {subWords.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              className={`inline-block mr-3 ${
                index >= 4 ? 'gradient-text' : 'text-light-text dark:text-dark-text'
              }`}
              style={{ 
                transformOrigin: "center"
              }}
              whileHover={{
                color: "#00A693"
              }}
              transition={{
                duration: 0.2,
                ease: "easeOut"
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>

        {/* Enhanced Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="text-sm xs:text-base sm:text-lg md:text-xl text-light-textMuted dark:text-dark-textMuted mb-6 sm:mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4 sm:px-6"
        >
          We build secure, scalable, and high-performance applications that drive growth 
          and transform your business operations with cutting-edge Oracle APEX solutions.
        </motion.p>

        {/* Enhanced 3D CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 px-4"
          style={{ perspective: "1000px" }}
        >
          <motion.button
            className="group relative px-6 xs:px-8 sm:px-12 py-3 xs:py-4 sm:py-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl sm:rounded-2xl font-bold text-sm xs:text-base sm:text-lg shadow-2xl shadow-primary-500/30 overflow-hidden w-full sm:w-auto max-w-sm sm:max-w-none"
            whileHover={{ 
              scale: 1.05,
              y: -2,
              boxShadow: "0 20px 40px rgba(0, 166, 147, 0.4)"
            }}
            whileTap={{ 
              scale: 0.98
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ 
              transformOrigin: "center center"
            }}
            animate={{
              boxShadow: [
                "0 20px 40px rgba(0, 166, 147, 0.3)",
                "0 25px 50px rgba(0, 166, 147, 0.4)",
                "0 20px 40px rgba(0, 166, 147, 0.3)"
              ]
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ transform: "translateZ(-5px)" }}
            />
            <motion.div
              className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                scale: [0, 1.5, 0],
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
            <span className="relative z-10 flex items-center">
              Schedule a Free Consultation
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="ml-3 w-6 h-6" />
              </motion.div>
            </span>
          </motion.button>

          <motion.button
            className="group relative px-6 xs:px-8 sm:px-10 py-3 xs:py-4 sm:py-6 border-2 border-primary-500 text-primary-500 rounded-xl sm:rounded-2xl font-bold text-sm xs:text-base sm:text-lg hover:bg-primary-500 hover:text-white transition-all duration-300 overflow-hidden backdrop-blur-sm w-full sm:w-auto max-w-sm sm:max-w-none"
            whileHover={{ 
              scale: 1.03,
              y: -2,
              borderColor: "#2dd4bf"
            }}
            whileTap={{ scale: 0.95 }}
            style={{ 
              transformOrigin: "center center"
            }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10">View Our Work</span>
          </motion.button>
        </motion.div>

        {/* Enhanced 3D Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto px-4 sm:px-6"
          style={{ perspective: "1000px" }}
        >
          {[
            { number: "500+", label: "Projects Delivered", icon: "🚀" },
            { number: "98%", label: "Client Satisfaction", icon: "⭐" },
            { number: "24/7", label: "Support Available", icon: "🛡️" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="relative text-center p-4 sm:p-6 lg:p-8 card hover:shadow-2xl hover:shadow-primary-500/20 group"
              whileHover={{ 
                scale: 1.05,
                y: -4
              }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              style={{ 
                transformOrigin: "center center"
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ 
                opacity: 1, 
                y: 0,
                delay: 3.5 + index * 0.2, 
                duration: 0.8,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
            >
              {/* Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-primary-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              
                             {/* Icon */}
               <div className="text-4xl mb-4">
                 {stat.icon}
               </div>
              
              {/* Number */}
              <div 
                className="text-5xl md:text-6xl font-black gradient-text mb-3"
                style={{ 
                  position: "relative"
                }}
              >
                {stat.number}
              </div>
              
              {/* Label */}
              <div 
                className="text-light-textMuted dark:text-dark-textMuted text-lg font-medium"
              >
                {stat.label}
              </div>

              {/* Removed particles to prevent animation conflicts */}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Enhanced 3D Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 4, duration: 1, type: "spring" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30"
        style={{ perspective: "1000px" }}
      >
        <motion.div
          animate={{ 
            y: [0, 15, 0],
            rotateX: [0, 10, 0]
          }}
          transition={{ 
            duration: 2.5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative w-8 h-12 border-2 border-primary-500 rounded-full flex justify-center shadow-lg shadow-primary-500/30"
          style={{ 
            transformStyle: "preserve-3d",
            background: "rgba(0, 166, 147, 0.1)",
            backdropFilter: "blur(10px)"
          }}
          whileHover={{
            scale: 1.2,
            rotateY: 10
          }}
        >
          <motion.div
            animate={{ 
              y: [0, 16, 0],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-1.5 h-4 bg-gradient-to-b from-primary-400 to-primary-600 rounded-full mt-2 shadow-lg"
            style={{ transform: "translateZ(5px)" }}
          />
          
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 border-2 border-primary-400/50 rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
        
        {/* Scroll text */}
        <motion.div
          className="absolute top-16 left-1/2 transform -translate-x-1/2 text-primary-500 text-sm font-medium whitespace-nowrap"
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Scroll to Explore
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
