import { useState } from 'react';
import { ArrowLeft, Calculator, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { GOVERNMENT_SCHEMES, filterSchemesByEligibility } from '@/data/schemes';
import type { Scheme } from '@/types/chat';

export default function CalculatorPage() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [state, setState] = useState('');
  const [income, setIncome] = useState('');
  const [matchingSchemes, setMatchingSchemes] = useState<Scheme[]>([]);
  const [hasCalculated, setHasCalculated] = useState(false);

  const calculateEligibility = () => {
    if (!age || !gender) {
      return;
    }

    const ageNum = parseInt(age);
    const genderValue = gender as 'Male' | 'Female' | 'Other';
    const stateValue = state || undefined;

    const eligible = filterSchemesByEligibility(GOVERNMENT_SCHEMES, ageNum, genderValue, stateValue);
    setMatchingSchemes(eligible);
    setHasCalculated(true);
  };

  const reset = () => {
    setAge('');
    setGender('');
    setState('');
    setIncome('');
    setMatchingSchemes([]);
    setHasCalculated(false);
  };

  const getEligibilityScore = (scheme: Scheme) => {
    let score = 0;
    const ageNum = parseInt(age);
    const incomeNum = income ? parseInt(income) : 0;

    // Age match
    if (scheme.eligibility.minAge && ageNum >= scheme.eligibility.minAge) score += 25;
    if (scheme.eligibility.maxAge && ageNum <= scheme.eligibility.maxAge) score += 25;
    if (!scheme.eligibility.minAge && !scheme.eligibility.maxAge) score += 50;

    // Gender match
    if (scheme.eligibility.gender && scheme.eligibility.gender.includes(gender as any)) score += 25;
    if (!scheme.eligibility.gender || scheme.eligibility.gender.length === 0) score += 25;

    // State match
    if (scheme.eligibility.states && scheme.eligibility.states.length > 0) {
      if (state && scheme.eligibility.states.includes(state)) score += 15;
    } else {
      score += 15;
    }

    // Income match
    if (scheme.eligibility.incomeLimit) {
      if (incomeNum <= scheme.eligibility.incomeLimit) score += 10;
    } else {
      score += 10;
    }

    return Math.min(score, 100);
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
            <h1 className="text-2xl font-bold">Eligibility Calculator</h1>
            <p className="text-sm text-white/80">Find schemes you're eligible for</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Input Form */}
          <Card className="bg-white shadow-lg xl:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Your Details
              </CardTitle>
              <CardDescription>Enter your information to find eligible schemes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min="0"
                  max="120"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender *</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">State (Optional)</Label>
                <Select value={state} onValueChange={setState}>
                  <SelectTrigger id="state">
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Karnataka">Karnataka</SelectItem>
                    <SelectItem value="Maharashtra">Maharashtra</SelectItem>
                    <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                    <SelectItem value="West Bengal">West Bengal</SelectItem>
                    <SelectItem value="Uttar Pradesh">Uttar Pradesh</SelectItem>
                    <SelectItem value="Gujarat">Gujarat</SelectItem>
                    <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="income">Annual Income (Optional)</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="Enter annual income in ₹"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  min="0"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  onClick={calculateEligibility}
                  disabled={!age || !gender}
                  className="flex-1 bg-[#008069] hover:bg-[#017561]"
                >
                  Calculate
                </Button>
                <Button
                  onClick={reset}
                  variant="outline"
                  className="flex-1"
                >
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="xl:col-span-2">
            {!hasCalculated ? (
              <Card className="bg-white shadow-lg">
                <CardContent className="py-12">
                  <div className="text-center">
                    <Calculator className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Calculate</h3>
                    <p className="text-gray-600">Fill in your details and click Calculate to find eligible schemes</p>
                  </div>
                </CardContent>
              </Card>
            ) : matchingSchemes.length === 0 ? (
              <Card className="bg-white shadow-lg">
                <CardContent className="py-12">
                  <div className="text-center">
                    <div className="text-6xl mb-4">😔</div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Matching Schemes</h3>
                    <p className="text-gray-600 mb-4">We couldn't find any schemes matching your criteria</p>
                    <Button onClick={reset} variant="outline">
                      Try Again
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <Card className="bg-white shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Eligible Schemes ({matchingSchemes.length})
                    </CardTitle>
                    <CardDescription>
                      Based on your profile, you're eligible for the following schemes
                    </CardDescription>
                  </CardHeader>
                </Card>

                {matchingSchemes.map((scheme) => {
                  const score = getEligibilityScore(scheme);
                  
                  return (
                    <Card key={scheme.id} className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg mb-2">{scheme.nameTranslations.en}</CardTitle>
                            <div className="flex flex-wrap gap-2 mb-2">
                              <Badge className="bg-[#008069]">{scheme.category}</Badge>
                              <Badge variant="outline">{scheme.department}</Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-[#008069]">{score}%</div>
                            <div className="text-xs text-gray-600">Match Score</div>
                          </div>
                        </div>
                        <CardDescription>{scheme.descriptionTranslations.en}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-sm text-gray-900 mb-1">Benefits</h4>
                            <p className="text-sm text-gray-700">{scheme.benefitsTranslations.en}</p>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                            <div>
                              <h4 className="font-semibold text-xs text-gray-600 mb-1">Age Requirement</h4>
                              <p className="text-sm text-gray-900">
                                {scheme.eligibility.minAge && scheme.eligibility.maxAge
                                  ? `${scheme.eligibility.minAge} - ${scheme.eligibility.maxAge} years`
                                  : scheme.eligibility.minAge
                                  ? `${scheme.eligibility.minAge}+ years`
                                  : 'All ages'}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-xs text-gray-600 mb-1">Gender</h4>
                              <p className="text-sm text-gray-900">
                                {scheme.eligibility.gender && scheme.eligibility.gender.length > 0
                                  ? scheme.eligibility.gender.join(', ')
                                  : 'All'}
                              </p>
                            </div>
                            {scheme.eligibility.incomeLimit && (
                              <div>
                                <h4 className="font-semibold text-xs text-gray-600 mb-1">Income Limit</h4>
                                <p className="text-sm text-gray-900">
                                  ₹{scheme.eligibility.incomeLimit.toLocaleString('en-IN')}/year
                                </p>
                              </div>
                            )}
                            {scheme.eligibility.states && scheme.eligibility.states.length > 0 && (
                              <div>
                                <h4 className="font-semibold text-xs text-gray-600 mb-1">States</h4>
                                <p className="text-sm text-gray-900">
                                  {scheme.eligibility.states.join(', ')}
                                </p>
                              </div>
                            )}
                          </div>

                          <div className="pt-2">
                            <Link to="/">
                              <Button className="w-full bg-[#008069] hover:bg-[#017561]">
                                Apply Now
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
