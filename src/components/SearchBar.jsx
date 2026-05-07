import { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, placeholder = "Search animals..." }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      setIsOpen(false);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="relative">
      {/* Search Button (Mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden p-2 rounded-lg bg-forest-800/50 hover:bg-forest-700/50 transition-colors"
      >
        <Search className="w-4 h-4 text-forest-300" />
      </button>

      {/* Search Input */}
      <div className={`absolute top-0 left-0 right-0 lg:relative lg:top-auto lg:left-auto lg:right-auto z-50 ${isOpen ? 'block' : 'hidden lg:block'}`}>
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-forest-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={placeholder}
              className="w-full lg:w-80 pl-10 pr-10 py-2 bg-forest-800/50 border border-forest-700/30 rounded-lg text-white placeholder-forest-400 focus:outline-none focus:border-forest-500/50 focus:bg-forest-800/70 transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded hover:bg-forest-700/50 transition-colors"
              >
                <X className="w-3 h-3 text-forest-400" />
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
