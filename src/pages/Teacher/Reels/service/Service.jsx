import { useState, useRef } from 'react';
import {  useScroll, useTransform } from 'framer-motion';

const PersonalizedLearning = () => {
  const containerRef = useRef(null);
  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const features = [
    {
      id: 1,
      icon: '🎯',
      title: 'Custom Study Plans',
      description: 'AI-powered learning paths tailored to your goals and pace'
    },
    {
      id: 2,
      icon: '📊',
      title: 'Progress Tracking',
      description: 'Real-time analytics to monitor your improvement'
    },
    {
      id: 3,
      icon: '⚡',
      title: 'Adaptive Learning',
      description: 'Content difficulty adjusts based on your performance'
    },
    {
      id: 4,
      icon: '💡',
      title: 'Smart Recommendations',
      description: 'Get personalized course and teacher suggestions'
    }
  ];

  const benefits = [
    { id: 1, text: 'Learn at your own pace', icon: '🐢' },
    { id: 2, text: 'Focus on weak areas', icon: '🎯' },
    { id: 3, text: 'Skip known topics', icon: '⏭️' },
    { id: 4, text: 'Instant feedback', icon: '⚡' },
    { id: 5, text: 'Track improvement', icon: '📈' }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-16 sm:py-20 lg:py-24 bg-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y: y1, backgroundColor: accentColor }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
        />
        <motion.div 
          style={{ y: y2, backgroundColor: primaryColor }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10"
        />
      </div>

      <motion.div 
        style={{ opacity }}
        className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6 backdrop-blur-sm"
              style={{ 
                backgroundColor: `${primaryColor}30`,
                border: `1px solid ${accentColor}30`
              }}
            >
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
              <span className="text-sm font-medium text-gray-300">Personalized Learning</span>
            </motion.div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Learning Made <br />
              <span style={{ color: accentColor }}>Just For You</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Our AI-powered system creates a unique learning path based on your strengths, 
              weaknesses, and goals. No more one-size-fits-all education.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${primaryColor}40` }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <span className="text-white font-medium text-lg group-hover:text-gray-300 transition-colors duration-300">
                    {benefit.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 overflow-hidden group/btn"
              style={{ backgroundColor: primaryColor }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Create Your Plan
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  →
                </motion.span>
              </span>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-white/10 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
              
              {/* Border Glow */}
              <div 
                className="absolute -inset-0.5 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-sm"
                style={{ backgroundColor: accentColor }}
              />
            </motion.button>
          </motion.div>

          {/* Right Column - Floating Cards */}
          <div className="relative h-[500px] sm:h-[600px]">
            {features.map((feature, index) => (
              <FloatingCard 
                key={feature.id} 
                feature={feature} 
                index={index}
                primaryColor={primaryColor}
                accentColor={accentColor}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          {[
            { value: '10K+', label: 'Custom Plans Created', icon: '📋' },
            { value: '85%', label: 'Faster Learning', icon: '⚡' },
            { value: '4.9/5', label: 'User Satisfaction', icon: '⭐' },
            { value: '24/7', label: 'AI Support', icon: '🤖' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="relative group"
            >
              <div 
                className="text-center p-6 border border-white/10 rounded-2xl transition-all duration-300 group-hover:border-white/20"
                style={{ backgroundColor: `${primaryColor}10` }}
              >
                {/* Icon */}
                <div className="text-3xl mb-3">
                  {stat.icon}
                </div>
                
                {/* Value */}
                <div className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: accentColor }}>
                  {stat.value}
                </div>
                
                {/* Label */}
                <p className="text-sm text-gray-400 font-medium">
                  {stat.label}
                </p>
              </div>

              {/* Animated Border */}
              <motion.div
                className="absolute -inset-0.5 rounded-2xl border-2"
                style={{ borderColor: accentColor }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// Floating Card Component
const FloatingCard = ({ feature, index, primaryColor, accentColor }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate positions for cards
  const positions = [
    { top: '10%', left: '5%' },
    { top: '15%', right: '5%' },
    { bottom: '25%', left: '10%' },
    { bottom: '10%', right: '10%' }
  ];

  const position = positions[index];
  const delay = index * 0.2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50, ...position }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        y: [0, -15, 0],
        rotate: [0, 1, 0, -1, 0]
      }}
      transition={{
        opacity: { duration: 0.6, delay: delay },
        scale: { duration: 0.6, delay: delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.3
        },
        rotate: {
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2
        }
      }}
      className="absolute w-56 sm:w-64 z-10"
      style={position}
    >
      <div 
        className="relative border border-white/10 rounded-2xl p-6 overflow-hidden transition-all duration-300 group-hover:border-white/20"
        style={{ backgroundColor: `${primaryColor}10` }}
      >
        {/* Top Accent */}
        <div 
          className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ backgroundColor: accentColor }}
        />
        
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
          style={{ backgroundColor: accentColor }}
        />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon with Animation */}
          <motion.div
            animate={isHovered ? { 
              scale: [1, 1.1, 1],
              rotate: [0, 360]
            } : {}}
            transition={{ duration: 0.5 }}
            className="mb-5"
          >
            <div className="relative">
              {/* Icon Glow */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl"
                style={{ backgroundColor: accentColor }}
              />
              
              {/* Icon */}
              <div 
                className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                style={{ backgroundColor: `${primaryColor}40` }}
              >
                {feature.icon}
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-400 leading-relaxed mb-4">
            {feature.description}
          </p>

          {/* Hover Arrow */}
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            whileHover={{ x: 0, opacity: 1 }}
            className="flex items-center gap-1 text-sm font-medium"
            style={{ color: accentColor }}
          >
            <span>Learn more</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>

        {/* Corner Accent */}
        <div 
          className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    </motion.div>
  );
};

export default PersonalizedLearning;