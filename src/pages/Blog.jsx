import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  Search,
  Tag,
  BookOpen,
  TrendingUp
} from 'lucide-react';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Oracle APEX', 'Development', 'Best Practices', 'Case Studies', 'Tutorials'];

  const blogPosts = [
    {
      id: 1,
      title: "10 Oracle APEX Best Practices for Enterprise Applications",
      excerpt: "Learn the essential best practices that will help you build scalable, maintainable Oracle APEX applications for enterprise environments.",
      author: "John Anderson",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Best Practices",
      image: "/api/placeholder/600/400",
      featured: true
    },
    {
      id: 2,
      title: "Modernizing Legacy Systems with Oracle APEX: A Complete Guide",
      excerpt: "Step-by-step approach to successfully modernize your legacy systems using Oracle APEX, including planning, migration strategies, and common pitfalls to avoid.",
      author: "Sarah Chen",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "Oracle APEX",
      image: "/api/placeholder/600/400",
      featured: true
    },
    {
      id: 3,
      title: "Case Study: 300% Performance Improvement with Oracle APEX",
      excerpt: "How we helped a manufacturing company achieve dramatic performance improvements by migrating from their legacy system to Oracle APEX.",
      author: "Michael Rodriguez",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "Case Studies",
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 4,
      title: "Advanced Security Features in Oracle APEX 23.1",
      excerpt: "Explore the latest security enhancements in Oracle APEX 23.1 and learn how to implement them in your applications.",
      author: "Emily Johnson",
      date: "2023-12-28",
      readTime: "10 min read",
      category: "Oracle APEX",
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 5,
      title: "Building Responsive Oracle APEX Applications",
      excerpt: "Master the art of creating responsive, mobile-friendly Oracle APEX applications that work seamlessly across all devices.",
      author: "John Anderson",
      date: "2023-12-20",
      readTime: "7 min read",
      category: "Development",
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 6,
      title: "Oracle APEX vs Other Low-Code Platforms: A Comparison",
      excerpt: "An objective comparison of Oracle APEX with other popular low-code platforms, highlighting strengths and use cases.",
      author: "Sarah Chen",
      date: "2023-12-15",
      readTime: "9 min read",
      category: "Oracle APEX",
      image: "/api/placeholder/600/400",
      featured: false
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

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
              <BookOpen className="w-5 h-5 text-primary-500 mr-2" />
              <span className="text-primary-500 font-medium">Knowledge Hub</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-light-text dark:text-dark-text mb-6">
              Oracle APEX{' '}
              <span className="gradient-text">Insights</span> & Tips
            </h1>
            
            <p className="text-xl text-light-textMuted dark:text-dark-textMuted max-w-4xl mx-auto leading-relaxed">
              Stay updated with the latest Oracle APEX trends, best practices, case studies, 
              and expert insights from our team of specialists.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex flex-col md:flex-row gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-light-textMuted dark:text-dark-textMuted" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                      : 'bg-light-card dark:bg-dark-card text-light-textMuted dark:text-dark-textMuted hover:bg-primary-500/10 hover:text-primary-500'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'All' && (
        <section className="section-padding bg-light-card/30 dark:bg-dark-card/30">
          <div className="max-w-6xl mx-auto">
            <motion.div
              className="flex items-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <TrendingUp className="w-6 h-6 text-primary-500 mr-3" />
              <h2 className="text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text">
                Featured Articles
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 group cursor-pointer"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-full h-48 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg mb-6 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-white opacity-80" />
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-primary-500/10 text-primary-500 rounded text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="px-2 py-1 bg-yellow-500/10 text-yellow-600 rounded text-xs font-medium">
                      Featured
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-3 group-hover:text-primary-500 transition-colors duration-300">
                    {post.title}
                  </h3>

                  <p className="text-light-textMuted dark:text-dark-textMuted mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-light-textMuted dark:text-dark-textMuted">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center text-primary-500 font-medium transition-colors duration-300">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <BookOpen className="w-6 h-6 text-primary-500 mr-3" />
            <h2 className="text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text">
              {selectedCategory === 'All' ? 'Latest Articles' : `${selectedCategory} Articles`}
            </h2>
            <span className="ml-3 px-2 py-1 bg-primary-500/10 text-primary-500 rounded text-sm font-medium">
              {filteredPosts.length} articles
            </span>
          </motion.div>

          {filteredPosts.length === 0 ? (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <BookOpen className="w-16 h-16 text-light-textMuted dark:text-dark-textMuted mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-light-text dark:text-dark-text mb-2">
                No Articles Found
              </h3>
              <p className="text-light-textMuted dark:text-dark-textMuted">
                Try adjusting your search terms or category filter.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(selectedCategory === 'All' ? regularPosts : filteredPosts).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="card hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 group cursor-pointer"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-full h-40 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="w-10 h-10 text-white opacity-80" />
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-3 h-3 text-primary-500" />
                    <span className="text-primary-500 text-xs font-medium">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-3 group-hover:text-primary-500 transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-light-textMuted dark:text-dark-textMuted mb-4 leading-relaxed text-sm line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-light-textMuted dark:text-dark-textMuted mb-4">
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>

                  <div className="flex items-center text-primary-500 font-medium text-sm transition-colors duration-300">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay Updated with Oracle APEX Insights
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get the latest articles, tutorials, and industry insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 transition-all duration-300"
              />
              <motion.button
                className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
