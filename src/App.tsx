import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import PlayerCard from './components/PlayerCard';
import { players } from './data/players';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('All');
  const [selectedEra, setSelectedEra] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const filteredAndSortedPlayers = useMemo(() => {
    let result = [...players];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        player =>
          player.name.toLowerCase().includes(query) ||
          player.nickname.toLowerCase().includes(query) ||
          player.teams.some(team => team.toLowerCase().includes(query))
      );
    }

    // Position filter
    if (selectedPosition !== 'All') {
      result = result.filter(player => player.position === selectedPosition);
    }

    // Era filter
    if (selectedEra !== 'All') {
      result = result.filter(player => player.era === selectedEra);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'points':
          return b.stats.points - a.stats.points;
        case 'championships':
          return b.stats.championships - a.stats.championships;
        case 'mvps':
          return b.stats.mvps - a.stats.mvps;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return result;
  }, [searchQuery, selectedPosition, selectedEra, sortBy]);

  return (
    <div className="min-h-screen bg-nba-navy">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <main className="relative px-4 md:px-8 lg:px-16 pb-24">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-nba-gold/30 to-transparent" />
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-nba-orange/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-nba-purple/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 pt-16"
          >
            <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
              The <span className="text-nba-gold">Immortals</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Explore the careers of basketball's most legendary figures. Filter, search, and discover what made them unforgettable.
            </p>
          </motion.div>

          {/* Filter Bar */}
          <FilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedPosition={selectedPosition}
            onPositionChange={setSelectedPosition}
            selectedEra={selectedEra}
            onEraChange={setSelectedEra}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 text-gray-500"
          >
            Showing {filteredAndSortedPlayers.length} legend{filteredAndSortedPlayers.length !== 1 ? 's' : ''}
          </motion.div>

          {/* Players Grid */}
          {filteredAndSortedPlayers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredAndSortedPlayers.map((player, index) => (
                <PlayerCard key={player.id} player={player} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24"
            >
              <div className="inline-block p-8 glass rounded-2xl">
                <p className="text-2xl text-gray-400 mb-2">No legends found</p>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl text-nba-gold">NBA</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-400">Legends Showcase</span>
            </div>
            <p className="text-gray-600 text-sm">
              Celebrating the greatest to ever play the game
            </p>
            <p className="text-gray-700 text-sm">
              © 2026 NBA Legends
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;