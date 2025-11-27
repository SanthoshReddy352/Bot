import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { AadhaarData, LanguageCode } from '@/types/chat';
import { getTranslation } from '@/data/languages';

interface FormFillingAnimationProps {
  data: AadhaarData;
  schemeName: string;
  language: LanguageCode;
  onComplete: () => void;
}

interface FormField {
  label: string;
  value: string;
  filled: boolean;
}

export default function FormFillingAnimation({ 
  data, 
  schemeName, 
  language, 
  onComplete 
}: FormFillingAnimationProps) {
  const [fields, setFields] = useState<FormField[]>([
    { label: 'Full Name', value: data.name, filled: false },
    { label: 'Date of Birth', value: data.dob, filled: false },
    { label: 'Age', value: `${data.age} years`, filled: false },
    { label: 'Gender', value: data.gender, filled: false },
    { label: 'Aadhaar Number', value: data.maskedAadhaar, filled: false },
    { label: 'Address', value: data.address, filled: false },
    { label: 'State', value: data.state, filled: false },
    { label: 'District', value: data.district, filled: false },
    { label: 'PIN Code', value: data.pincode, filled: false },
    { label: 'Mobile Number', value: '+91 98765 43210', filled: false },
    { label: 'Email Address', value: 'user@example.com', filled: false },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < fields.length) {
      const timer = setTimeout(() => {
        setFields((prev) =>
          prev.map((field, idx) =>
            idx === currentIndex ? { ...field, filled: true } : field
          )
        );
        setCurrentIndex((prev) => prev + 1);
      }, 400);

      return () => clearTimeout(timer);
    } else {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(completeTimer);
    }
  }, [currentIndex, fields.length, onComplete]);

  return (
    <Card className="w-full bg-white border-2 border-primary/20 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b">
        <CardTitle className="text-lg flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
          </div>
          <div>
            <div className="text-base font-semibold">Auto-Filling Application Form</div>
            <div className="text-xs text-muted-foreground font-normal">{schemeName}</div>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-4 space-y-2 max-h-96 overflow-y-auto">
        {fields.map((field, index) => (
          <div
            key={field.label}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              field.filled
                ? 'bg-green-50 border border-green-200'
                : index === currentIndex
                ? 'bg-blue-50 border border-blue-200 animate-pulse'
                : 'bg-muted/30 border border-transparent'
            }`}
          >
            <div className="flex-shrink-0">
              {field.filled ? (
                <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              ) : index === currentIndex ? (
                <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                  <Loader2 className="h-3 w-3 text-white animate-spin" />
                </div>
              ) : (
                <div className="h-6 w-6 rounded-full bg-muted border-2 border-muted-foreground/20" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="text-xs text-muted-foreground font-medium">{field.label}</div>
              <div
                className={`text-sm font-semibold truncate transition-all duration-300 ${
                  field.filled || index === currentIndex
                    ? 'opacity-100'
                    : 'opacity-30'
                }`}
              >
                {field.value}
              </div>
            </div>
            
            {field.filled && (
              <div className="text-xs text-green-600 font-medium">Filled</div>
            )}
            {index === currentIndex && !field.filled && (
              <div className="text-xs text-blue-600 font-medium">Filling...</div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
