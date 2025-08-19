'use client';

import { FC, useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { FilterOptions } from '@/lib/types';
import { debounce } from '@/lib/game-utils';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onFilter: (filter: FilterOptions) => void;
  placeholder?: string;
}

const SearchBar: FC<SearchBarProps> = ({
  onSearch,
  onFilter,
  placeholder = 'Search creations...'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'trending' | 'new' | 'top'>('trending');
  const [showFilters, setShowFilters] = useState(false);
  
  const debouncedSearch = debounce((query: string) => {
    onSearch(query);
  }, 500);
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    debouncedSearch(query);
  };
  
  const handleFilterChange = (filter: 'trending' | 'new' | 'top') => {
    setActiveFilter(filter);
    onFilter({ sortBy: filter });
  };
  
  const filters = [
    { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
    { id: 'new', label: 'New', icon: 'Clock' },
    { id: 'top', label: 'Top Rated', icon: 'Award' }
  ];
  
  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon name="Search" size={20} />
          </div>
          <Input
            type="text"
            placeholder={placeholder}
            value={searchQuery}
            onChange={handleSearchChange}
            className="pl-10"
          />
        </div>
        
        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="secondary"
          className="flex items-center gap-2"
        >
          <Icon name="Filter" size={20} />
          Filters
          {showFilters && (
            <span className="w-2 h-2 bg-[#E63946] rounded-full"></span>
          )}
        </Button>
      </div>
      
      {/* Filter Options */}
      {showFilters && (
        <div className="bg-white rounded-xl shadow-md p-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => handleFilterChange(filter.id as any)}
                variant={activeFilter === filter.id ? 'primary' : 'ghost'}
                size="sm"
                className="flex items-center gap-2"
              >
                <Icon name={filter.icon as any} size={16} />
                {filter.label}
              </Button>
            ))}
          </div>
          
          {/* Additional Filter Tags */}
          <div className="pt-3 border-t border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-2">Quick Filters:</p>
            <div className="flex flex-wrap gap-2">
              {['Traditional', 'Creative', 'Fusion', 'Spicy', 'Vegetarian'].map((tag) => (
                <button
                  key={tag}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                    'bg-gray-100 text-gray-600 hover:bg-[#F4A261] hover:text-white'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;