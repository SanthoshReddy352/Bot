import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Loader2, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { createApplication, createNotification } from '@/db/api';

interface FormField {
  id: string;
  label: string;
  value: string;
  filled: boolean;
}

export default function ApplicationFormPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [fields, setFields] = useState<FormField[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Get data from URL params
    const name = searchParams.get('name') || 'Rajesh Kumar';
    const dob = searchParams.get('dob') || '15/03/1985';
    const age = searchParams.get('age') || '39';
    const gender = searchParams.get('gender') || 'Male';
    const aadhaar = searchParams.get('aadhaar') || 'XXXX-XXXX-1234';
    const address = searchParams.get('address') || '123 MG Road';
    const state = searchParams.get('state') || 'Karnataka';
    const district = searchParams.get('district') || 'Bangalore Urban';
    const pincode = searchParams.get('pincode') || '560001';
    const scheme = searchParams.get('scheme') || 'Government Scheme';

    const formFields: FormField[] = [
      { id: 'scheme', label: 'Scheme Name', value: scheme, filled: false },
      { id: 'name', label: 'Full Name', value: name, filled: false },
      { id: 'dob', label: 'Date of Birth', value: dob, filled: false },
      { id: 'age', label: 'Age', value: `${age} years`, filled: false },
      { id: 'gender', label: 'Gender', value: gender, filled: false },
      { id: 'aadhaar', label: 'Aadhaar Number', value: aadhaar, filled: false },
      { id: 'address', label: 'Address', value: address, filled: false },
      { id: 'state', label: 'State', value: state, filled: false },
      { id: 'district', label: 'District', value: district, filled: false },
      { id: 'pincode', label: 'PIN Code', value: pincode, filled: false },
      { id: 'mobile', label: 'Mobile Number', value: '+91 98765 43210', filled: false },
      { id: 'email', label: 'Email Address', value: 'user@example.com', filled: false },
    ];

    setFields(formFields);
    
    // Start auto-filling after 1 second
    setTimeout(() => {
      setCurrentIndex(0);
    }, 1000);
  }, [searchParams]);

  useEffect(() => {
    if (currentIndex >= 0 && currentIndex < fields.length) {
      const timer = setTimeout(() => {
        setFields((prev) =>
          prev.map((field, idx) =>
            idx === currentIndex ? { ...field, filled: true } : field
          )
        );
        setCurrentIndex((prev) => prev + 1);
      }, 500);

      return () => clearTimeout(timer);
    } else if (currentIndex >= fields.length && !isComplete) {
      // All fields filled, submit form
      setTimeout(async () => {
        try {
          // Get form data
          const schemeId = searchParams.get('schemeId') || 'unknown';
          const schemeName = searchParams.get('scheme') || 'Government Scheme';
          const schemeCategory = searchParams.get('category') || null;
          const name = searchParams.get('name') || 'Unknown';
          const age = parseInt(searchParams.get('age') || '0');
          const gender = searchParams.get('gender') || 'Other';
          const state = searchParams.get('state') || null;
          const district = searchParams.get('district') || null;
          const income = searchParams.get('income') ? parseInt(searchParams.get('income')!) : null;
          
          // Create application in database
          const application = await createApplication({
            scheme_id: schemeId,
            scheme_name: schemeName,
            scheme_category: schemeCategory,
            applicant_name: name,
            age,
            gender,
            state,
            district,
            income,
            status: 'submitted',
          });
          
          if (application) {
            setApplicationId(application.application_id);
            setIsComplete(true);
            toast.success('Application submitted successfully!');
            
            // Create notification
            await createNotification({
              type: 'success',
              title: 'Application Submitted',
              message: `Your application for ${schemeName} has been submitted successfully. Application ID: ${application.application_id}`,
            });
            
            // Store application ID in localStorage for chat to retrieve
            localStorage.setItem('lastApplicationId', application.application_id);
            localStorage.setItem('applicationComplete', 'true');
          } else {
            toast.error('Failed to submit application. Please try again.');
          }
        } catch (error) {
          console.error('Error submitting application:', error);
          toast.error('Failed to submit application. Please try again.');
        }
      }, 1000);
    }
  }, [currentIndex, fields.length, isComplete, searchParams]);

  useEffect(() => {
    if (isComplete && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isComplete && countdown === 0) {
      // Redirect back to chat
      window.close(); // Try to close the tab
      // If can't close (not opened by script), navigate back
      setTimeout(() => {
        navigate('/');
      }, 100);
    }
  }, [isComplete, countdown, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="bg-[#008069] text-white p-3 sm:p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/')}
            className="text-white hover:bg-white/20 h-9 w-9 sm:h-10 sm:w-10"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg xl:text-xl font-bold truncate">Government Scheme Application</h1>
            <p className="text-xs sm:text-sm opacity-90 truncate">Automated Form Filling in Progress</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-3 sm:p-4 xl:p-6">
        {!isComplete ? (
          <Card className="shadow-xl border-2 border-primary/20">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b p-4 sm:p-6">
              <CardTitle className="flex items-center gap-2 sm:gap-3">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary animate-spin" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-base sm:text-lg xl:text-xl font-bold truncate">Auto-Filling Application Form</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-normal truncate">
                    Please wait while we fill in your details...
                  </div>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="p-3 sm:p-4 xl:p-6">
              <div className="space-y-3 sm:space-y-4">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 ${
                      field.filled
                        ? 'bg-green-50 border-green-300'
                        : index === currentIndex
                        ? 'bg-blue-50 border-blue-300 animate-pulse'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-4">
                      <div className="flex-shrink-0">
                        {field.filled ? (
                          <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-green-500 flex items-center justify-center">
                            <Check className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                          </div>
                        ) : index === currentIndex ? (
                          <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-blue-500 flex items-center justify-center">
                            <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 text-white animate-spin" />
                          </div>
                        ) : (
                          <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-gray-300 border-2 border-gray-400" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <Label className="text-xs sm:text-sm font-medium text-muted-foreground mb-1">
                          {field.label}
                        </Label>
                        <Input
                          value={field.filled || index === currentIndex ? field.value : ''}
                          readOnly
                          className={`mt-1 text-xs sm:text-sm ${
                            field.filled || index === currentIndex
                              ? 'font-semibold'
                              : 'text-transparent'
                          }`}
                        />
                      </div>

                      <div className="flex-shrink-0 w-14 sm:w-20 text-right">
                        {field.filled && (
                          <span className="text-xs sm:text-sm font-semibold text-green-600">Filled</span>
                        )}
                        {index === currentIndex && !field.filled && (
                          <span className="text-sm font-semibold text-blue-600">Filling...</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-blue-700">
                  <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                  <span>
                    Filling field {Math.min(currentIndex + 1, fields.length)} of {fields.length}...
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-xl border-2 border-green-300">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 border-b p-4 sm:p-6">
              <CardTitle className="flex items-center gap-2 sm:gap-3">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <Check className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-xl xl:text-2xl font-bold text-green-700 truncate">Application Submitted!</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-normal truncate">
                    Your application has been successfully submitted
                  </div>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="p-4 sm:p-6 xl:p-8">
              <div className="text-center space-y-4 sm:space-y-6">
                <div className="p-4 sm:p-6 bg-green-50 rounded-lg border-2 border-green-200">
                  <div className="text-xs sm:text-sm text-muted-foreground mb-2">Application ID</div>
                  <div className="text-xl sm:text-2xl xl:text-3xl font-bold text-green-700 tracking-wider break-all">
                    {applicationId}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Please save this Application ID for future reference.
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    You will receive updates on your registered mobile number and email.
                  </p>
                </div>

                <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-blue-700">
                    <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                    <span>Redirecting back to chat in {countdown} seconds...</span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/')}
                  size="lg"
                  className="w-full"
                >
                  Return to Chat Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
