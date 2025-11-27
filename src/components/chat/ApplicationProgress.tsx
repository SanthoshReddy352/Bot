import { CheckCircle2, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { LanguageCode } from '@/types/chat';

interface ApplicationProgressProps {
  progress: number;
  language: LanguageCode;
}

const steps = [
  { key: 'verify', label: { en: 'Verifying Details', hi: 'विवरण सत्यापित करना', te: 'వివరాలను ధృవీకరిస్తోంది', ta: 'விவரங்களை சரிபார்க்கிறது', mr: 'तपशील सत्यापित करत आहे', bn: 'বিবরণ যাচাই করা হচ্ছে', kn: 'ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ' } },
  { key: 'fill', label: { en: 'Auto-filling Form', hi: 'फॉर्म स्वतः भरना', te: 'ఫారమ్ స్వయంచాలకంగా నింపడం', ta: 'படிவத்தை தானாக நிரப்புதல்', mr: 'फॉर्म स्वयं भरणे', bn: 'ফর্ম স্বয়ংক্রিয়ভাবে পূরণ', kn: 'ಫಾರ್ಮ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತುಂಬುವುದು' } },
  { key: 'validate', label: { en: 'Validating Information', hi: 'जानकारी मान्य करना', te: 'సమాచారాన్ని ధృవీకరిస్తోంది', ta: 'தகவலை சரிபார்க்கிறது', mr: 'माहिती प्रमाणित करत आहे', bn: 'তথ্য যাচাই করা হচ্ছে', kn: 'ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ' } },
  { key: 'submit', label: { en: 'Submitting Application', hi: 'आवेदन जमा करना', te: 'దరఖాస్తును సమర్పిస్తోంది', ta: 'விண்ணப்பத்தை சமர்ப்பிக்கிறது', mr: 'अर्ज सबमिट करत आहे', bn: 'আবেদন জমা দেওয়া হচ্ছে', kn: 'ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ' } },
  { key: 'complete', label: { en: 'Generating ID', hi: 'आईडी उत्पन्न करना', te: 'ID ను రూపొందిస్తోంది', ta: 'அடையாள எண் உருவாக்குகிறது', mr: 'आयडी तयार करत आहे', bn: 'আইডি তৈরি করা হচ্ছে', kn: 'ID ಅನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ' } },
];

export default function ApplicationProgress({ progress, language }: ApplicationProgressProps) {
  const currentStepIndex = Math.floor((progress / 100) * steps.length);

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-primary/20">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">Processing Application</h3>
          <span className="text-sm font-bold text-primary">{progress}%</span>
        </div>

        <Progress value={progress} className="h-2" />

        <div className="space-y-2">
          {steps.map((step, index) => {
            const isComplete = index < currentStepIndex;
            const isCurrent = index === currentStepIndex;
            
            return (
              <div
                key={step.key}
                className={`flex items-center gap-2 text-sm ${
                  isComplete ? 'text-green-600' : isCurrent ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {isComplete ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : isCurrent ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <div className="h-4 w-4 rounded-full border-2 border-current" />
                )}
                <span>{step.label[language]}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
