import { useState } from 'react';
import { ArrowLeft, Users, FileText, TrendingUp, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';

export default function DashboardPage() {
  // Mock statistics data
  const totalApplications = 1247;
  const totalUsers = 856;
  const successRate = 87;
  const activeSchemes = GOVERNMENT_SCHEMES.length;

  // Scheme applications data
  const schemeData = GOVERNMENT_SCHEMES.slice(0, 6).map((scheme, index) => ({
    name: scheme.nameTranslations.en.split(' ').slice(0, 3).join(' '),
    applications: Math.floor(Math.random() * 200) + 50,
    approved: Math.floor(Math.random() * 150) + 30,
  }));

  // Age distribution data
  const ageData = [
    { name: '18-25', value: 234 },
    { name: '26-35', value: 312 },
    { name: '36-45', value: 278 },
    { name: '46-60', value: 189 },
    { name: '60+', value: 134 },
  ];

  // Monthly applications trend
  const monthlyData = [
    { month: 'Jan', applications: 145 },
    { month: 'Feb', applications: 178 },
    { month: 'Mar', applications: 203 },
    { month: 'Apr', applications: 189 },
    { month: 'May', applications: 234 },
    { month: 'Jun', applications: 298 },
  ];

  // Gender distribution
  const genderData = [
    { name: 'Male', value: 512 },
    { name: 'Female', value: 344 },
  ];

  const COLORS = ['#008069', '#25D366', '#128C7E', '#075E54', '#34B7F1', '#ECE5DD'];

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
            <h1 className="text-2xl font-bold">Statistics Dashboard</h1>
            <p className="text-sm text-white/80">Government Scheme Application Analytics</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Applications
              </CardTitle>
              <FileText className="h-5 w-5 text-[#008069]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#008069]">{totalApplications}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Users
              </CardTitle>
              <Users className="h-5 w-5 text-[#25D366]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#25D366]">{totalUsers}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 8%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Success Rate
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-[#128C7E]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#128C7E]">{successRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">↑ 3%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Schemes
              </CardTitle>
              <Award className="h-5 w-5 text-[#075E54]" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#075E54]">{activeSchemes}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all categories
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Scheme Applications Chart */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Applications by Scheme</CardTitle>
              <CardDescription>Top performing government schemes</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={schemeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="applications" fill="#008069" name="Applications" />
                  <Bar dataKey="approved" fill="#25D366" name="Approved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly Trend Chart */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Application Trend</CardTitle>
              <CardDescription>Monthly application submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="applications" 
                    stroke="#008069" 
                    strokeWidth={3}
                    name="Applications"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Age Distribution Chart */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Age Distribution</CardTitle>
              <CardDescription>Users by age group</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ageData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gender Distribution Chart */}
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Gender Distribution</CardTitle>
              <CardDescription>Users by gender</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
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
