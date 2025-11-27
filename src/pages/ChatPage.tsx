import { useState, useRef, useEffect } from 'react';
import { Send, Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import type { ChatMessage, LanguageCode, ConversationState, AadhaarData, Scheme } from '@/types/chat';
import { SUPPORTED_LANGUAGES, getTranslation } from '@/data/languages';
import { GOVERNMENT_SCHEMES, filterSchemesByEligibility } from '@/data/schemes';
import { extractAadhaarData } from '@/services/ocrService';
import ChatBubble from '@/components/chat/ChatBubble';
import LanguageSelector from '@/components/chat/LanguageSelector';
import SchemeCard from '@/components/chat/SchemeCard';
import ProfileCard from '@/components/chat/ProfileCard';
import ApplicationProgress from '@/components/chat/ApplicationProgress';

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');
  const [conversationState, setConversationState] = useState<ConversationState>('welcome');
  const [isProcessing, setIsProcessing] = useState(false);
  const [userProfile, setUserProfile] = useState<AadhaarData | null>(null);
  const [recommendedSchemes, setRecommendedSchemes] = useState<Scheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [applicationProgress, setApplicationProgress] = useState(0);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    addBotMessage(getTranslation('welcome', selectedLanguage), {
      quickReplies: SUPPORTED_LANGUAGES.map((lang) => ({
        id: lang.code,
        text: lang.nativeName,
        action: `select_language_${lang.code}`,
      })),
    });
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addBotMessage = (content: string, metadata?: ChatMessage['metadata']) => {
    const newMessage: ChatMessage = {
      id: `bot-${Date.now()}`,
      type: 'bot',
      content,
      timestamp: new Date(),
      language: selectedLanguage,
      metadata,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const addUserMessage = (content: string, metadata?: ChatMessage['metadata']) => {
    const newMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content,
      timestamp: new Date(),
      language: selectedLanguage,
      metadata,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleLanguageSelect = (langCode: LanguageCode) => {
    setSelectedLanguage(langCode);
    const selectedLang = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
    addUserMessage(selectedLang?.nativeName || langCode);
    
    setTimeout(() => {
      addBotMessage(getTranslation('uploadPrompt', langCode));
      setConversationState('awaiting_document');
    }, 500);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file (JPG/PNG)');
      return;
    }

    setIsProcessing(true);
    setConversationState('processing_document');
    
    const imageUrl = URL.createObjectURL(file);
    addUserMessage('Aadhaar Card Uploaded', { hasImage: true, imageUrl });
    
    addBotMessage(getTranslation('processing', selectedLanguage), { isTyping: true });

    try {
      const extractedData = await extractAadhaarData(file);
      setUserProfile(extractedData);
      
      setMessages((prev) => prev.filter((msg) => !msg.metadata?.isTyping));
      
      addBotMessage(getTranslation('extractedData', selectedLanguage));
      
      setTimeout(() => {
        addBotMessage('', { extractedData });
        setConversationState('showing_profile');
        
        setTimeout(() => {
          const schemes = filterSchemesByEligibility(
            GOVERNMENT_SCHEMES,
            extractedData.age,
            extractedData.gender,
            extractedData.state
          );
          setRecommendedSchemes(schemes);
          
          addBotMessage(getTranslation('recommendedSchemes', selectedLanguage));
          
          setTimeout(() => {
            addBotMessage(getTranslation('selectScheme', selectedLanguage), {
              schemeCards: schemes.slice(0, 3),
            });
            setConversationState('showing_schemes');
          }, 500);
        }, 1000);
      }, 500);
      
      setTimeout(() => {
        URL.revokeObjectURL(imageUrl);
      }, 60000);
    } catch (error) {
      toast.error('Failed to process document. Please try again.');
      setConversationState('awaiting_document');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSchemeSelect = (scheme: Scheme) => {
    setSelectedScheme(scheme);
    addUserMessage(`Apply for ${scheme.nameTranslations[selectedLanguage]}`);
    setConversationState('processing_application');
    
    addBotMessage(getTranslation('applicationProcessing', selectedLanguage));
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setApplicationProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          const applicationId = `APP${Date.now().toString().slice(-8)}`;
          addBotMessage(getTranslation('applicationComplete', selectedLanguage));
          addBotMessage(`${getTranslation('applicationId', selectedLanguage)}: ${applicationId}`);
          setConversationState('application_complete');
          setApplicationProgress(0);
        }, 500);
      }
    }, 800);
  };

  const handleQuickReply = (action: string) => {
    if (action.startsWith('select_language_')) {
      const langCode = action.replace('select_language_', '') as LanguageCode;
      handleLanguageSelect(langCode);
    } else if (action.startsWith('apply_scheme_')) {
      const schemeId = action.replace('apply_scheme_', '');
      const scheme = recommendedSchemes.find((s) => s.id === schemeId);
      if (scheme) {
        handleSchemeSelect(scheme);
      }
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    setInputValue('');
    
    setTimeout(() => {
      addBotMessage('Thank you for your message. How can I assist you further?');
    }, 500);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="bg-primary text-primary-foreground p-4 shadow-md flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Government Scheme Assistant</h1>
          <p className="text-sm opacity-90">AI-Powered Recommendation System</p>
        </div>
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
        />
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              <ChatBubble
                message={message}
                onQuickReply={handleQuickReply}
                onSchemeSelect={handleSchemeSelect}
                language={selectedLanguage}
              />
            </div>
          ))}
          
          {applicationProgress > 0 && (
            <ApplicationProgress progress={applicationProgress} language={selectedLanguage} />
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-background p-4">
        <div className="max-w-4xl mx-auto flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
            disabled={isProcessing || conversationState !== 'awaiting_document'}
          />
          
          {conversationState === 'awaiting_document' && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
            </Button>
          )}
          
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message..."
            className="flex-1"
          />
          
          <Button onClick={handleSendMessage} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
