import { useState, useMemo } from 'react';
import { Search, Filter, Star, X, FileText, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import type { Scheme, SchemeCategory } from '@/types/chat';
import { toast } from 'sonner';

const CATEGORIES: SchemeCategory[] = [
  'Health',
  'Education',
  'Agriculture',
  'Women & Child',
  'Employment',
  'Housing',
  'Social Welfare',
  'Financial',
  'Energy',
  'Pension',
  'Savings'
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<Set<string>>(
    new Set(JSON.parse(localStorage.getItem('favoriteSchemes') || '[]'))
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredSchemes = useMemo(() => {
    let schemes = GOVERNMENT_SCHEMES;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      schemes = schemes.filter(
        (scheme) =>
          scheme.name.toLowerCase().includes(query) ||
          scheme.description.toLowerCase().includes(query) ||
          scheme.category.toLowerCase().includes(query) ||
          scheme.department.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      schemes = schemes.filter((scheme) => scheme.category === selectedCategory);
    }

    // Filter by favorites
    if (showFavoritesOnly) {
      schemes = schemes.filter((scheme) => favorites.has(scheme.id));
    }

    return schemes;
  }, [searchQuery, selectedCategory, showFavoritesOnly, favorites]);

  const toggleFavorite = (schemeId: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(schemeId)) {
      newFavorites.delete(schemeId);
      toast.success('Removed from favorites');
    } else {
      newFavorites.add(schemeId);
      toast.success('Added to favorites');
    }
    setFavorites(newFavorites);
    localStorage.setItem('favoriteSchemes', JSON.stringify([...newFavorites]));
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setShowFavoritesOnly(false);
  };

  const getCategoryColor = (category: SchemeCategory) => {
    const colors: Record<SchemeCategory, string> = {
      'Health': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'Education': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Agriculture': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Women & Child': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'Employment': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Housing': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Social Welfare': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
      'Financial': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Energy': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
      'Pension': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
      'Savings': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#efeae2] to-[#d9d4cc]">
      {/* Header */}
      <div className="bg-[#008069] text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon" className="text-white hover:bg-[#017561]">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Search Schemes</h1>
            <p className="text-sm text-white/80">Find schemes from {GOVERNMENT_SCHEMES.length} programs</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-4 space-y-4">
            <div className="flex flex-col xl:flex-row gap-4">
              {/* Search Input */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search by name, category, or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>

              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full xl:w-[200px] h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Favorites Toggle */}
              <Button
                variant={showFavoritesOnly ? 'default' : 'outline'}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className="h-12"
              >
                <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                Favorites
              </Button>
            </div>

            {/* Active Filters */}
            {(searchQuery || selectedCategory !== 'all' || showFavoritesOnly) && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">Active filters:</span>
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1">
                    Search: {searchQuery}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </Badge>
                )}
                {selectedCategory !== 'all' && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedCategory}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory('all')} />
                  </Badge>
                )}
                {showFavoritesOnly && (
                  <Badge variant="secondary" className="gap-1">
                    Favorites Only
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setShowFavoritesOnly(false)} />
                  </Badge>
                )}
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear All
                </Button>
              </div>
            )}

            {/* Results Count */}
            <div className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredSchemes.length}</span> of {GOVERNMENT_SCHEMES.length} schemes
            </div>
          </CardContent>
        </Card>

        {/* Schemes Grid */}
        {filteredSchemes.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <Search className="h-16 w-16 text-gray-400" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No schemes found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search or filters
                </p>
              </div>
              <Button onClick={clearFilters} variant="outline">
                Clear all filters
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredSchemes.map((scheme) => (
              <Card key={scheme.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{scheme.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {scheme.description}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleFavorite(scheme.id)}
                      className="shrink-0"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          favorites.has(scheme.id)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-400'
                        }`}
                      />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Category Badge */}
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(scheme.category)}>
                      {scheme.category}
                    </Badge>
                    <Badge variant="outline">{scheme.department}</Badge>
                  </div>

                  {/* Eligibility */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Eligibility:</h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      {scheme.eligibility.minAge && (
                        <p>• Age: {scheme.eligibility.minAge}-{scheme.eligibility.maxAge || '∞'} years</p>
                      )}
                      {scheme.eligibility.gender && (
                        <p>• Gender: {scheme.eligibility.gender.join(', ')}</p>
                      )}
                      {scheme.eligibility.incomeLimit && (
                        <p>• Income: Below ₹{scheme.eligibility.incomeLimit.toLocaleString()}</p>
                      )}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Benefits:</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {scheme.benefits}
                    </p>
                  </div>

                  {/* Required Documents */}
                  {scheme.requiredDocuments && scheme.requiredDocuments.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Required Documents:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {scheme.requiredDocuments.slice(0, 3).map((doc, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {doc}
                          </Badge>
                        ))}
                        {scheme.requiredDocuments.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{scheme.requiredDocuments.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1" size="sm">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
