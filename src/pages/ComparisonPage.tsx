import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, X, Check, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import type { Scheme } from '@/types/chat';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function ComparisonPage() {
  const [selectedSchemes, setSelectedSchemes] = useState<Scheme[]>([]);
  const [availableSchemes, setAvailableSchemes] = useState<Scheme[]>(GOVERNMENT_SCHEMES);

  useEffect(() => {
    // Load comparison from localStorage if exists
    const stored = localStorage.getItem('comparisonSchemes');
    if (stored) {
      const schemeIds = JSON.parse(stored);
      const schemes = GOVERNMENT_SCHEMES.filter(s => schemeIds.includes(s.id));
      setSelectedSchemes(schemes);
    }
  }, []);

  const addScheme = (schemeId: string) => {
    if (selectedSchemes.length >= 3) {
      return; // Max 3 schemes for comparison
    }
    
    const scheme = GOVERNMENT_SCHEMES.find(s => s.id === schemeId);
    if (scheme && !selectedSchemes.find(s => s.id === schemeId)) {
      const updated = [...selectedSchemes, scheme];
      setSelectedSchemes(updated);
      localStorage.setItem('comparisonSchemes', JSON.stringify(updated.map(s => s.id)));
    }
  };

  const removeScheme = (schemeId: string) => {
    const updated = selectedSchemes.filter(s => s.id !== schemeId);
    setSelectedSchemes(updated);
    localStorage.setItem('comparisonSchemes', JSON.stringify(updated.map(s => s.id)));
  };

  const getEligibilityIcon = (eligible: boolean) => {
    return eligible ? (
      <Check className="h-5 w-5 text-green-600" />
    ) : (
      <Minus className="h-5 w-5 text-gray-400" />
    );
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
            <h1 className="text-2xl font-bold">Compare Schemes</h1>
            <p className="text-sm text-white/80">Compare up to 3 government schemes side by side</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6">
        {/* Scheme Selector */}
        <Card className="bg-white shadow-lg mb-6">
          <CardHeader>
            <CardTitle>Select Schemes to Compare</CardTitle>
            <CardDescription>Choose up to 3 schemes for side-by-side comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {selectedSchemes.map((scheme) => (
                <Badge
                  key={scheme.id}
                  className="bg-[#008069] hover:bg-[#017561] text-white px-4 py-2 text-sm flex items-center gap-2"
                >
                  {scheme.nameTranslations.en}
                  <button
                    onClick={() => removeScheme(scheme.id)}
                    className="hover:bg-white/20 rounded-full p-0.5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </Badge>
              ))}
              
              {selectedSchemes.length < 3 && (
                <Select onValueChange={addScheme}>
                  <SelectTrigger className="w-64">
                    <SelectValue placeholder="Add a scheme..." />
                  </SelectTrigger>
                  <SelectContent>
                    {GOVERNMENT_SCHEMES.filter(
                      s => !selectedSchemes.find(selected => selected.id === s.id)
                    ).map((scheme) => (
                      <SelectItem key={scheme.id} value={scheme.id}>
                        {scheme.nameTranslations.en}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Comparison Table */}
        {selectedSchemes.length === 0 ? (
          <Card className="bg-white shadow-lg">
            <CardContent className="py-12">
              <div className="text-center">
                <Plus className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No schemes selected</h3>
                <p className="text-gray-600">Select schemes above to start comparing</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="overflow-x-auto">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-0">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 w-48">
                        Feature
                      </th>
                      {selectedSchemes.map((scheme) => (
                        <th key={scheme.id} className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                          <div className="space-y-2">
                            <div>{scheme.nameTranslations.en}</div>
                            <Badge className="bg-[#008069]">{scheme.category}</Badge>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {/* Description */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Description
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {scheme.descriptionTranslations.en}
                        </td>
                      ))}
                    </tr>

                    {/* Benefits */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Benefits
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {scheme.benefitsTranslations.en}
                        </td>
                      ))}
                    </tr>

                    {/* Age Eligibility */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Age Requirement
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {scheme.eligibility.minAge && scheme.eligibility.maxAge
                            ? `${scheme.eligibility.minAge} - ${scheme.eligibility.maxAge} years`
                            : scheme.eligibility.minAge
                            ? `${scheme.eligibility.minAge}+ years`
                            : 'All ages'}
                        </td>
                      ))}
                    </tr>

                    {/* Gender Eligibility */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Gender
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {scheme.eligibility.gender && scheme.eligibility.gender.length > 0
                            ? scheme.eligibility.gender.join(', ')
                            : 'All'}
                        </td>
                      ))}
                    </tr>

                    {/* Income Limit */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Income Limit
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {scheme.eligibility.incomeLimit
                            ? `₹${scheme.eligibility.incomeLimit.toLocaleString('en-IN')}/year`
                            : 'No limit'}
                        </td>
                      ))}
                    </tr>

                    {/* States */}
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        Applicable States
                      </td>
                      {selectedSchemes.map((scheme) => (
                        <td key={scheme.id} className="px-6 py-4 text-sm text-gray-700">
                          {!scheme.eligibility.states || scheme.eligibility.states.length === 0
                            ? 'All India'
                            : scheme.eligibility.states.join(', ')}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
