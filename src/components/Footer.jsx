import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Github, 
  Facebook,
  Instagram,
  ArrowUp,
  Code,
  Heart,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Story', path: '/about#story' },
      { name: 'Team', path: '/about#team' },
      { name: 'Careers', path: '/careers' },
    ],
    services: [
      { name: 'Oracle APEX Development', path: '/services#apex' },
      { name: 'Legacy Modernization', path: '/services#legacy' },
      { name: 'System Integration', path: '/services#integration' },
      { name: 'Consulting', path: '/consulting' },
    ],
    resources: [
      { name: 'Blog', path: '/blog' },
      { name: 'Case Studies', path: '/case-studies' },
      { name: 'Documentation', path: '/docs' },
      { name: 'Downloads', path: '/downloads' },
    ],
    support: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'Support Center', path: '/support' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
    ]
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/company/metadigilabs', color: 'hover:text-blue-400' },
    { icon: Twitter, href: 'https://twitter.com/metadigilabs', color: 'hover:text-sky-400' },
    { icon: Github, href: 'https://github.com/metadigilabs', color: 'hover:text-gray-300' },
    { icon: Facebook, href: 'https://facebook.com/metadigilabs', color: 'hover:text-blue-600' },
    { icon: Instagram, href: 'https://instagram.com/metadigilabs', color: 'hover:text-pink-400' },
  ];

  const contactInfo = [
    { icon: Mail, text: 'hello@metadigilabs.com', href: 'mailto:hello@metadigilabs.com' },
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, text: 'New York, NY 10001', href: 'https://maps.google.com' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <footer className="relative bg-light-bg dark:bg-dark-bg border-t border-light-border dark:border-dark-border overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 50, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-primary-400/20 to-primary-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, -30, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-3xl"
        />
      </div>

      {/* Main Footer Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6 sm:pb-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25"
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5,
                  boxShadow: "0 20px 40px rgba(0, 166, 147, 0.4)"
                }}
                transition={{ duration: 0.3 }}
              >
                <Code className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <span className="text-lg xs:text-xl sm:text-2xl font-bold bg-gradient-to-r from-light-text to-light-text/80 dark:from-dark-text dark:to-dark-text/80 bg-clip-text text-transparent">
                  Meta Digi Labs
                </span>
                <div className="text-xs text-primary-500 font-medium tracking-wider hidden xs:block">
                  ORACLE APEX EXPERTS
                </div>
              </div>
            </Link>

            <p className="text-sm xs:text-base text-light-textMuted dark:text-dark-textMuted leading-relaxed mb-4 sm:mb-6">
              Transforming businesses through innovative Oracle APEX solutions. 
              We turn complex ideas into powerful, scalable applications that drive growth.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((contact, index) => (
                <motion.a
                  key={index}
                  href={contact.href}
                  className="flex items-center space-x-3 text-light-textMuted dark:text-dark-textMuted hover:text-primary-500 transition-colors duration-300 group"
                  whileHover={{ x: 5 }}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <motion.div
                    className="w-8 h-8 bg-light-card dark:bg-dark-card rounded-lg flex items-center justify-center group-hover:bg-primary-500/10 transition-colors duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    <contact.icon className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm">{contact.text}</span>
                  {contact.href.startsWith('http') && (
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <motion.div
                key={category}
                variants={itemVariants}
                className="space-y-4"
              >
                <h3 className="text-base xs:text-lg font-semibold text-light-text dark:text-dark-text capitalize mb-3 sm:mb-4 relative">
                  {category}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-primary-500 to-primary-600"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                  />
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {links.map((link, linkIndex) => (
                    <motion.li
                      key={linkIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + linkIndex * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        className="text-light-textMuted dark:text-dark-textMuted hover:text-primary-500 transition-colors duration-300 text-xs xs:text-sm group flex items-center">
                      >
                        <motion.span
                          className="group-hover:translate-x-1 transition-transform duration-300"
                        >
                          {link.name}
                        </motion.span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-light-border dark:via-dark-border to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
        >
          {/* Copyright */}
          <div className="flex items-center space-x-2 text-light-textMuted dark:text-dark-textMuted text-xs xs:text-sm text-center sm:text-left">
            <span>© {currentYear} Meta Digi Labs. Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            </motion.div>
            <span>in New York</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3 xs:space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 bg-light-card dark:bg-dark-card rounded-lg flex items-center justify-center text-light-textMuted dark:text-dark-textMuted ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                whileHover={{ 
                  y: -3,
                  boxShadow: "0 10px 25px rgba(0, 166, 147, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 z-50"
        whileHover={{ 
          scale: 1.1,
          boxShadow: "0 20px 40px rgba(0, 166, 147, 0.4)"
        }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600" />
    </footer>
  );
};

export default Footer;
