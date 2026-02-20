import { motion } from 'framer-motion';
import { Trophy, TrendingUp, Star } from 'lucide-react';

const Hero = () => {
  const titleWords = ['NBA', 'LEGENDS'];
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-nba-navy">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-nba-gold/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nba-orange/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nba-purple/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        </div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `linear-gradient(rgba(244, 196, 48, 0.5) 1px, transparent 1px), 
                               linear-gradient(90deg, rgba(244, 196, 48, 0.5) 1px, transparent 1px)`,
              backgroundSize: '100px 100px'
            }}
          />
        </div>
        
        {/* Noise Overlay */}
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <Trophy className="w-4 h-4 text-nba-gold" />
          <span className="text-sm font-medium text-gray-300 tracking-wider uppercase">Greatest of All Time</span>
        </motion.div>

        {/* Main Title */}
        <div className="mb-8 overflow-hidden">
          {titleWords.map((word, index) => (
            <motion.h1
              key={word}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="font-display text-7xl md:text-9xl lg:text-[12rem] leading-none tracking-tight"
              style={{
                textShadow: '0 0 80px rgba(244, 196, 48, 0.3)',
              }}
            >
              <span className="bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent">
                {word}
              </span>
            </motion.h1>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-400 font-light mb-12 max-w-2xl mx-auto"
        >
          Celebrate the icons who defined excellence on basketball's grandest stage
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16"
        >
          {[
            { icon: Trophy, value: '75+', label: 'Championships' },
            { icon: Star, value: '13', label: 'Legends' },
            { icon: TrendingUp, value: '60', label: 'Years of Greatness' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <stat.icon className="w-6 h-6 text-nba-gold mb-2" />
              <span className="font-display text-4xl md:text-5xl text-white">{stat.value}</span>
              <span className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1], y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-nba-gold rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-nba-gold rounded-full animate-pulse" />
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-nba-orange rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-nba-purple rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  );
};

export default Hero;