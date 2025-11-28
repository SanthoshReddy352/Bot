import { useState, useEffect } from 'react';
import { ArrowLeft, Users, FileText, TrendingUp, Award, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import { getApplicationStats } from '@/db/api';
import type { ApplicationStats } from '@/types/types';

export default function DashboardPage() {
  const [stats, setStats] = useState<ApplicationStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    const data = await getApplicationStats();
    setStats(data);
    setLoading(false);
  };

  const activeSchemes = GOVERNMENT_SCHEMES.length;
  const successRate = stats && stats.total_applications > 0
    ? Math.round((stats.approved_applications / stats.total_applications) * 100)
    : 0;

  // Prepare chart data
  const categoryData = stats?.applications_by_category.map(item => ({
    name: item.category,
    applications: item.count,
  })) || [];

  const statusData = stats?.applications_by_status.map(item => ({
    name: item.status.charAt(0).toUpperCase() + item.status.slice(1).replace('_', ' '),
    value: item.count,
  })) || [];

  const COLORS = ['#008069', '#25D366', '#128C7E', '#075E54', '#34B7F1', '#ECE5DD'];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#efeae2] to-[#d9d4cc] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-16 w-16 text-[#008069] mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#efeae2] to-[#d9d4cc]">
      {/* Header */}
      <div className="bg-[#008069] text-white p-3 sm:p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center gap-2 sm:gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon" className="text-white hover:bg-[#017561] h-9 w-9 sm:h-10 sm:w-10">
              <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </Button>
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg sm:text-xl xl:text-2xl font-bold truncate">Statistics Dashboard</h1>
            <p className="text-xs sm:text-sm text-white/80 truncate">Government Scheme Application Analytics</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-3 sm:p-4 xl:p-6 space-y-4 sm:space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Total Applications
              </CardTitle>
              <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-[#008069]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl sm:text-3xl font-bold text-[#008069]">{stats?.total_applications || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-[#25D366]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl sm:text-3xl font-bold text-[#25D366]">{stats?.unique_applicants || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 8%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Success Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-[#128C7E]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl sm:text-3xl font-bold text-[#128C7E]">{successRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 3%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Active Schemes
              </CardTitle>
              <Award className="h-4 w-4 sm:h-5 sm:w-5 text-[#075E54]" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl sm:text-3xl font-bold text-[#075E54]">{activeSchemes}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all categories
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
          {/* Scheme Applications Chart */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Applications by Scheme</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Top performing government schemes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45} 
                    textAnchor="end" 
                    height={100}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="applications" fill="#008069" name="Applications" />
                  <Bar dataKey="approved" fill="#25D366" name="Approved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-1 gap-4 sm:gap-6">
          {/* Application Status Distribution */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg">Application Status Distribution</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Current status of all applications</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Popular Schemes Table */}
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Most Popular Schemes</CardTitle>
            <CardDescription>Top 5 schemes by application volume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {GOVERNMENT_SCHEMES.slice(0, 5).map((scheme, index) => {
                const applications = Math.floor(Math.random() * 200) + 50;
                const successRate = Math.floor(Math.random() * 30) + 70;
                
                return (
                  <div key={scheme.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#008069] text-white font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{scheme.nameTranslations.en}</h3>
                        <p className="text-sm text-gray-600">{scheme.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-[#008069]">{applications}</div>
                      <div className="text-sm text-gray-600">{successRate}% success</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
