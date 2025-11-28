import { useState, useEffect } from 'react';
import { Star, Trash2, ExternalLink, Download, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import type { Scheme, SchemeCategory } from '@/types/chat';
import { toast } from 'sonner';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [favoriteSchemes, setFavoriteSchemes] = useState<Scheme[]>([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favoriteSchemes') || '[]');
    setFavorites(new Set(savedFavorites));
    
    const schemes = GOVERNMENT_SCHEMES.filter((scheme) => 
      savedFavorites.includes(scheme.id)
    );
    setFavoriteSchemes(schemes);
  }, []);

  const removeFavorite = (schemeId: string) => {
    const newFavorites = new Set(favorites);
    newFavorites.delete(schemeId);
    setFavorites(newFavorites);
    localStorage.setItem('favoriteSchemes', JSON.stringify([...newFavorites]));
    setFavoriteSchemes(favoriteSchemes.filter((s) => s.id !== schemeId));
    toast.success('Removed from favorites');
  };

  const clearAllFavorites = () => {
    setFavorites(new Set());
    setFavoriteSchemes([]);
    localStorage.setItem('favoriteSchemes', '[]');
    toast.success('All favorites cleared');
  };

  const exportFavorites = () => {
    const data = favoriteSchemes.map((scheme) => ({
      name: scheme.name,
      category: scheme.category,
      description: scheme.description,
      benefits: scheme.benefits,
      eligibility: scheme.eligibility,
    }));
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `favorite-schemes-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Favorites exported successfully');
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
          <div className="flex-1 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Favorite Schemes</h1>
              <p className="text-sm text-white/80">
                {favoriteSchemes.length} saved scheme{favoriteSchemes.length !== 1 ? 's' : ''}
              </p>
            </div>
            {favoriteSchemes.length > 0 && (
              <div className="flex gap-2">
                <Button onClick={exportFavorites} variant="ghost" size="sm" className="text-white hover:bg-[#017561]">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button onClick={clearAllFavorites} variant="ghost" size="sm" className="text-white hover:bg-[#017561]">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6">
        {/* Favorites List */}
        {favoriteSchemes.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <Star className="h-16 w-16 text-gray-400" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No favorites yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Start adding schemes to your favorites to see them here
                </p>
                <Button onClick={() => window.location.href = '/search'}>
                  Browse Schemes
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {favoriteSchemes.map((scheme) => (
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
                      onClick={() => removeFavorite(scheme.id)}
                      className="shrink-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-5 w-5" />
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
