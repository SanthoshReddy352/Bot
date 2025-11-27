import { User, Calendar, MapPin, CreditCard } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { AadhaarData, LanguageCode } from '@/types/chat';
import { getTranslation } from '@/data/languages';

interface ProfileCardProps {
  data: AadhaarData;
  language: LanguageCode;
}

export default function ProfileCard({ data, language }: ProfileCardProps) {
  return (
    <Card className="mt-3 bg-gradient-to-br from-blue-50 to-green-50 border-2">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{getTranslation('name', language)}</p>
            <p className="font-semibold">{data.name}</p>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">{getTranslation('age', language)}</p>
              <p className="font-medium">{data.age} years</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">{getTranslation('gender', language)}</p>
              <p className="font-medium">{data.gender}</p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex items-start gap-2">
          <MapPin className="h-4 w-4 text-primary mt-1" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Location</p>
            <p className="text-sm font-medium">{data.district}, {data.state}</p>
            <p className="text-xs text-muted-foreground mt-1">{data.pincode}</p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-primary" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Aadhaar</p>
            <p className="font-mono text-sm font-medium">{data.maskedAadhaar}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
