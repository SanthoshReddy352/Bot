import { format } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
    <div className={`flex gap-1 ${isUser ? 'justify-end' : 'justify-start'} mb-2 ${isUser ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}>
      <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'} max-w-[85%] xl:max-w-[70%]`}>
        {message.content && (
          <div
            className={`relative px-3 py-2 rounded-lg shadow-sm ${
              isUser
                ? 'bg-[#d9fdd3] text-gray-900 rounded-br-none'
                : 'bg-white text-gray-900 rounded-bl-none'
            }`}
            style={{
              wordBreak: 'break-word',
            }}
          >
            <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
            
            <div className={`flex items-center gap-1 mt-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
              <span className="text-[11px] text-gray-500">
                {format(message.timestamp, 'HH:mm')}
              </span>
              {isUser && (
                <CheckCheck className="h-3.5 w-3.5 text-blue-500" />
              )}
            </div>
          </div>
        )}
        
        {message.metadata?.hasImage && message.metadata.imageUrl && (
          <div
            className={`relative rounded-lg overflow-hidden shadow-md ${
              isUser ? 'rounded-br-none' : 'rounded-bl-none'
            }`}
          >
            <img
              src={message.metadata.imageUrl}
              alt="Uploaded document"
              className="max-w-full h-auto max-h-64 object-contain bg-white"
            />
            <div className={`absolute bottom-2 ${isUser ? 'right-2' : 'left-2'} bg-black/50 px-2 py-1 rounded flex items-center gap-1`}>
              <span className="text-[11px] text-white">
                {format(message.timestamp, 'HH:mm')}
              </span>
              {isUser && (
                <CheckCheck className="h-3.5 w-3.5 text-white" />
              )}
            </div>
          </div>
        )}
        
        {message.metadata?.extractedData && (
          <div className="w-full">
            <ProfileCard data={message.metadata.extractedData} language={language} />
          </div>
        )}

        {message.metadata?.quickReplies && message.metadata.quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {message.metadata.quickReplies.map((reply) => (
              <Button
                key={reply.id}
                variant="outline"
                size="sm"
                onClick={() => onQuickReply?.(reply.action)}
                className="rounded-full bg-white hover:bg-gray-50 border-gray-300 text-primary font-medium shadow-sm"
              >
                {reply.text}
              </Button>
            ))}
          </div>
        )}

        {message.metadata?.schemeCards && message.metadata.schemeCards.length > 0 && (
          <div className="space-y-3 mt-1 w-full">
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
      </div>
    </div>
  );
}
