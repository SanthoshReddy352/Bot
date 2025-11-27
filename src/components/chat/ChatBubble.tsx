import { format } from 'date-fns';
import { User, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { ChatMessage, LanguageCode, Scheme } from '@/types/chat';
import { getTranslation } from '@/data/languages';
import SchemeCard from './SchemeCard';
import ProfileCard from './ProfileCard';

interface ChatBubbleProps {
  message: ChatMessage;
  onQuickReply?: (action: string) => void;
  onSchemeSelect?: (scheme: Scheme) => void;
  language: LanguageCode;
}

export default function ChatBubble({ message, onQuickReply, onSchemeSelect, language }: ChatBubbleProps) {
  const isUser = message.type === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        isUser ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
      }`}>
        {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </div>

      <div className={`flex-1 max-w-[70%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
        <Card className={`p-3 ${
          isUser 
            ? 'bg-primary text-primary-foreground rounded-br-none' 
            : 'bg-card text-card-foreground rounded-bl-none'
        }`}>
          {message.content && (
            <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
          )}
          
          {message.metadata?.hasImage && message.metadata.imageUrl && (
            <img
              src={message.metadata.imageUrl}
              alt="Uploaded document"
              className="mt-2 rounded-md max-w-full h-auto max-h-64 object-contain"
            />
          )}
          
          {message.metadata?.extractedData && (
            <ProfileCard data={message.metadata.extractedData} language={language} />
          )}
        </Card>

        {message.metadata?.quickReplies && message.metadata.quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {message.metadata.quickReplies.map((reply) => (
              <Button
                key={reply.id}
                variant="outline"
                size="sm"
                onClick={() => onQuickReply?.(reply.action)}
                className="rounded-full"
              >
                {reply.text}
              </Button>
            ))}
          </div>
        )}

        {message.metadata?.schemeCards && message.metadata.schemeCards.length > 0 && (
          <div className="space-y-3 mt-2 w-full">
            {message.metadata.schemeCards.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                language={language}
                onApply={() => onSchemeSelect?.(scheme)}
              />
            ))}
          </div>
        )}

        <span className="text-xs text-muted-foreground px-1">
          {format(message.timestamp, 'HH:mm')}
        </span>
      </div>
    </div>
  );
}
