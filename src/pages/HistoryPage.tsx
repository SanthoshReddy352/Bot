import { useState, useEffect } from 'react';
import { ArrowLeft, FileText, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Application {
  id: string;
  schemeName: string;
  applicantName: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected';
  aadhaar: string;
}

export default function HistoryPage() {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    // Load applications from localStorage
    const storedApplications = localStorage.getItem('applicationHistory');
    if (storedApplications) {
      setApplications(JSON.parse(storedApplications));
    } else {
      // Add some mock data for demo
      const mockApplications: Application[] = [
        {
          id: 'APP12345678',
          schemeName: 'Pradhan Mantri Jan Dhan Yojana',
          applicantName: 'Rajesh Kumar',
          submittedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'approved',
          aadhaar: 'XXXX-XXXX-1234',
        },
        {
          id: 'APP87654321',
          schemeName: 'Ayushman Bharat',
          applicantName: 'Priya Sharma',
          submittedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'pending',
          aadhaar: 'XXXX-XXXX-5678',
        },
        {
          id: 'APP11223344',
          schemeName: 'PM Kisan Samman Nidhi',
          applicantName: 'Amit Patel',
          submittedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'approved',
          aadhaar: 'XXXX-XXXX-9012',
        },
      ];
      setApplications(mockApplications);
      localStorage.setItem('applicationHistory', JSON.stringify(mockApplications));
    }
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-600 hover:bg-green-700">Approved</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-600 hover:bg-yellow-700">Pending</Badge>;
      case 'rejected':
        return <Badge className="bg-red-600 hover:bg-red-700">Rejected</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getDaysAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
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
            <h1 className="text-2xl font-bold">Application History</h1>
            <p className="text-sm text-white/80">Track your scheme applications</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 xl:p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Applications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#008069]">{applications.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Approved
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">
                {applications.filter(app => app.status === 'approved').length}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">
                {applications.filter(app => app.status === 'pending').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Applications List */}
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Your Applications</CardTitle>
            <CardDescription>View and track all your scheme applications</CardDescription>
          </CardHeader>
          <CardContent>
            {applications.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No applications yet</h3>
                <p className="text-gray-600 mb-4">Start by applying for a government scheme</p>
                <Link to="/">
                  <Button className="bg-[#008069] hover:bg-[#017561]">
                    Browse Schemes
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-col xl:flex-row xl:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
                  >
                    <div className="flex items-start gap-4 mb-4 xl:mb-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#008069] text-white">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{app.schemeName}</h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <span className="font-medium">ID:</span>
                            <span className="font-mono">{app.id}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">Name:</span>
                            <span>{app.applicantName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="font-medium">Aadhaar:</span>
                            <span className="font-mono">{app.aadhaar}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(app.submittedDate)}</span>
                          <span>•</span>
                          <span>{getDaysAgo(app.submittedDate)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusIcon(app.status)}
                      {getStatusBadge(app.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
