import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedPosition: string;
  onPositionChange: (position: string) => void;
  selectedEra: string;
  onEraChange: (era: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const FilterBar = ({
  searchQuery,
  onSearchChange,
  selectedPosition,
  onPositionChange,
  selectedEra,
  onEraChange,
  sortBy,
  onSortChange,
}: FilterBarProps) => {
  const positions = ['All', 'PG', 'SG', 'SF', 'PF', 'C'];
  const eras = ['All', '1960s', '1970s', '1980s', '1990s', '2000s'];
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'points', label: 'Points' },
    { value: 'championships', label: 'Championships' },
    { value: 'mvps', label: 'MVP Awards' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-4 z-40 mb-12"
    >
      <div className="glass-strong rounded-2xl p-4 md:p-6 shadow-2xl shadow-black/50">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search legends..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-nba-gold/50 focus:bg-white/10 transition-all duration-300"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            {/* Position Filter */}
            <div className="relative group">
              <select
                value={selectedPosition}
                onChange={(e) => onPositionChange(e.target.value)}
                className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white cursor-pointer hover:bg-white/10 transition-all duration-300 focus:border-nba-gold/50 min-w-[120px]"
              >
                {positions.map(pos => (
                  <option key={pos} value={pos} className="bg-nba-navy-light">
                    {pos === 'All' ? 'All Positions' : pos}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Era Filter */}
            <div className="relative group">
              <select
                value={selectedEra}
                onChange={(e) => onEraChange(e.target.value)}
                className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white cursor-pointer hover:bg-white/10 transition-all duration-300 focus:border-nba-gold/50 min-w-[120px]"
              >
                {eras.map(era => (
                  <option key={era} value={era} className="bg-nba-navy-light">
                    {era === 'All' ? 'All Eras' : era}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative group">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-10 text-white cursor-pointer hover:bg-white/10 transition-all duration-300 focus:border-nba-gold/50 min-w-[140px]"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value} className="bg-nba-navy-light">
                    Sort: {option.label}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        {(selectedPosition !== 'All' || selectedEra !== 'All') && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5"
          >
            <span className="text-sm text-gray-500">Active filters:</span>
            {selectedPosition !== 'All' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-nba-gold/20 text-nba-gold rounded-full text-sm">
                Position: {selectedPosition}
              </span>
            )}
            {selectedEra !== 'All' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-nba-gold/20 text-nba-gold rounded-full text-sm">
                Era: {selectedEra}
              </span>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default FilterBar;