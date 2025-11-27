import { FileText, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Scheme, LanguageCode } from '@/types/chat';
import { getTranslation } from '@/data/languages';

interface SchemeCardProps {
  scheme: Scheme;
  language: LanguageCode;
  onApply: () => void;
}

export default function SchemeCard({ scheme, language, onApply }: SchemeCardProps) {
  return (
    <Card className="w-full hover:shadow-lg transition-all duration-300 hover:scale-[1.02] animate-scale-in">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg">{scheme.nameTranslations[language]}</CardTitle>
            <CardDescription className="mt-1 flex items-center gap-2 text-xs">
              <Building2 className="h-3 w-3" />
              {scheme.department}
            </CardDescription>
          </div>
          <Badge variant="secondary">{scheme.category}</Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {scheme.descriptionTranslations[language]}
          </p>
        </div>
        
        <div className="bg-muted/50 p-3 rounded-md">
          <div className="flex items-start gap-2">
            <FileText className="h-4 w-4 mt-0.5 text-primary flex-shrink-0" />
            <p className="text-xs text-muted-foreground">
              {scheme.benefitsTranslations[language]}
            </p>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        <Button onClick={onApply} className="w-full">
          {getTranslation('apply', language)}
        </Button>
      </CardFooter>
    </Card>
  );
}
