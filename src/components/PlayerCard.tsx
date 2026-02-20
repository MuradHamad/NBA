import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Award, Star, TrendingUp, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  index: number;
}

const PlayerCard = ({ player, index }: PlayerCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  const getTeamGradient = (team: string) => {
    const gradients: Record<string, string> = {
      'Chicago Bulls': 'from-red-600 to-black',
      'Los Angeles Lakers': 'from-purple-600 to-yellow-500',
      'Boston Celtics': 'from-green-600 to-green-800',
      'Milwaukee Bucks': 'from-green-500 to-cream',
      'San Antonio Spurs': 'from-gray-400 to-black',
      'Houston Rockets': 'from-red-500 to-silver',
      'Philadelphia 76ers': 'from-blue-600 to-red-500',
      'Orlando Magic': 'from-blue-500 to-silver',
      'Miami Heat': 'from-red-500 to-yellow-500',
      'Golden State': 'from-blue-500 to-yellow-400',
      'Toronto Raptors': 'from-red-600 to-purple-600',
    };
    return gradients[team] || 'from-gray-600 to-gray-800';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="relative group perspective-1000"
    >
      <motion.div
        animate={{
          rotateY: isHovered ? (mousePosition.x - 50) * 0.1 : 0,
          rotateX: isHovered ? (mousePosition.y - 50) * -0.1 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card Container */}
        <div className="relative h-full glass rounded-2xl overflow-hidden card-shine transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-nba-gold/10">
          
          {/* Holographic Background */}
          <div 
            className="absolute inset-0 holo-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              '--mouse-x': `${mousePosition.x}%`,
              '--mouse-y': `${mousePosition.y}%`,
            } as React.CSSProperties}
          />

          {/* Spotlight Effect */}
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(244, 196, 48, 0.15) 0%, transparent 50%)`,
            }}
          />

          {/* Top Section with Image Placeholder */}
          <div className="relative h-64 overflow-hidden">
            {/* Team Color Accent */}
            <div className={`absolute inset-0 bg-gradient-to-br ${getTeamGradient(player.teams[0])} opacity-20`} />
            
            {/* Player Number Background */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span 
                className="font-display text-[12rem] text-white/5 select-none transform -translate-y-4"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}
              >
                {player.position}
              </span>
            </div>

            {/* Player Placeholder Image */}
            <div className="absolute inset-0 flex items-end justify-center pb-4">
              <div 
                className="w-40 h-52 bg-gradient-to-t from-white/10 to-transparent rounded-t-full border-2 border-white/20 border-b-0"
                style={{
                  background: `linear-gradient(180deg, ${player.color}20 0%, transparent 100%)`,
                }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-display text-6xl text-white/30">{player.name.charAt(0)}</span>
                </div>
              </div>
            </div>

            {/* Position Badge */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-bold text-nba-gold border border-nba-gold/30">
                {player.position}
              </span>
            </div>

            {/* Era Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs text-white/80 border border-white/20">
                {player.era}
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="relative p-6 z-10">
            {/* Name & Nickname */}
            <div className="mb-4">
              <h3 className="font-display text-3xl text-white mb-1 group-hover:text-nba-gold transition-colors duration-300">
                {player.name}
              </h3>
              <p className="text-sm text-nba-orange font-medium">"{player.nickname}"</p>
            </div>

            {/* Teams */}
            <div className="flex items-center gap-2 mb-4 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>{player.teams.join(' • ')}</span>
            </div>

            {/* Years */}
            <div className="flex items-center gap-2 mb-6 text-gray-400 text-sm">
              <Calendar className="w-4 h-4" />
              <span>{player.yearsActive}</span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="w-3 h-3 text-nba-gold" />
                </div>
                <span className="block font-display text-2xl text-white">{player.stats.points}</span>
                <span className="text-xs text-gray-500">PPG</span>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Trophy className="w-3 h-3 text-nba-gold" />
                </div>
                <span className="block font-display text-2xl text-white">{player.stats.championships}</span>
                <span className="text-xs text-gray-500">Rings</span>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Award className="w-3 h-3 text-nba-gold" />
                </div>
                <span className="block font-display text-2xl text-white">{player.stats.mvps}</span>
                <span className="text-xs text-gray-500">MVP</span>
              </div>
            </div>

            {/* Expandable Achievements */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-sm font-semibold text-nba-gold mb-3 flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      Career Highlights
                    </h4>
                    <ul className="space-y-2">
                      {player.achievements.slice(0, 4).map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <ChevronRight className="w-4 h-4 text-nba-gold flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-400 italic leading-relaxed">
                      "{player.bio}"
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hover Hint */}
            {!isHovered && (
              <div className="text-center mt-4">
                <span className="text-xs text-gray-500 animate-pulse">Hover to see more</span>
              </div>
            )}
          </div>

          {/* Border Glow Effect */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `linear-gradient(135deg, transparent 40%, ${player.color}40 50%, transparent 60%)`,
              backgroundSize: '200% 200%',
              animation: 'shine 2s linear infinite',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PlayerCard;