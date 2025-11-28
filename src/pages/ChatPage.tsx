import { useState, useRef, useEffect } from 'react';
import { Send, Upload, Loader2, Paperclip, Smile, BarChart3, History, GitCompare, Calculator, RotateCcw, Search, Star, Bell, MoreVertical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import type { ChatMessage, LanguageCode, ConversationState, AadhaarData, Scheme } from '@/types/chat';
import { SUPPORTED_LANGUAGES, getTranslation } from '@/data/languages';
import { GOVERNMENT_SCHEMES, filterSchemesByEligibility } from '@/data/schemes';
import { extractAadhaarData } from '@/services/ocrService';
import { generateChatResponse } from '@/services/gemini';
import ChatBubble from '@/components/chat/ChatBubble';
import LanguageSelector from '@/components/chat/LanguageSelector';
import SchemeCard from '@/components/chat/SchemeCard';
import ProfileCard from '@/components/chat/ProfileCard';
import ApplicationProgress from '@/components/chat/ApplicationProgress';
import VoiceInput from '@/components/chat/VoiceInput';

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
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Prevent duplicate welcome message in React StrictMode
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    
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
    setHasSelectedLanguage(true);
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
    
    setTimeout(() => {
      if (userProfile) {
        // Build URL with query parameters
        const params = new URLSearchParams({
          schemeId: scheme.id,
          scheme: scheme.nameTranslations[selectedLanguage],
          category: scheme.category,
          name: userProfile.name,
          dob: userProfile.dob,
          age: userProfile.age.toString(),
          gender: userProfile.gender,
          aadhaar: userProfile.maskedAadhaar,
          address: userProfile.address,
          state: userProfile.state,
          district: userProfile.district,
          pincode: userProfile.pincode,
          income: userProfile.income?.toString() || '',
        });
        
        // Open application form in new tab
        const formUrl = `/application-form?${params.toString()}`;
        window.open(formUrl, '_blank');
        
        addBotMessage('Opening application form in new tab...');
        
        // Start listening for completion
        const checkInterval = setInterval(() => {
          const isComplete = localStorage.getItem('applicationComplete');
          const appId = localStorage.getItem('lastApplicationId');
          
          if (isComplete === 'true' && appId) {
            clearInterval(checkInterval);
            
            // Clear the flags
            localStorage.removeItem('applicationComplete');
            localStorage.removeItem('lastApplicationId');
            
            // Show completion message
            setTimeout(() => {
              addBotMessage(getTranslation('applicationComplete', selectedLanguage));
              addBotMessage(`${getTranslation('applicationId', selectedLanguage)}: ${appId}`);
              setConversationState('application_complete');
              toast.success('Application submitted successfully!');
            }, 500);
          }
        }, 1000);
        
        // Stop checking after 5 minutes
        setTimeout(() => {
          clearInterval(checkInterval);
        }, 300000);
      }
    }, 1000);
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

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    const userText = inputValue.trim();
    setInputValue('');
    
    // Show typing indicator
    setIsProcessing(true);
    
    // Process user input with Gemini AI
    setTimeout(async () => {
      await processUserInputWithGemini(userText);
      setIsProcessing(false);
    }, 500);
  };

  const processUserInputWithGemini = async (userText: string) => {
    // Check for restart keywords first
    if (userText.toLowerCase().includes('restart') || userText.toLowerCase().includes('start over') || userText.toLowerCase().includes('reset')) {
      restartConversation();
      return;
    }

    // Special handling for scheme-related actions
    const lowerText = userText.toLowerCase();
    
    // If user says "yes" or "show schemes" after profile extraction
    if (conversationState === 'showing_profile' && 
        (lowerText.includes('yes') || lowerText.includes('show') || lowerText.includes('find') || lowerText.includes('scheme'))) {
      
      addBotMessage(
        getTranslation('searchingSchemes', selectedLanguage) || 
        'Let me find government schemes that match your profile...'
      );
      
      if (userProfile) {
        setTimeout(() => {
          const schemes = filterSchemesByEligibility(
            GOVERNMENT_SCHEMES,
            userProfile.age,
            userProfile.gender,
            userProfile.state
          );
          setRecommendedSchemes(schemes);
          setConversationState('showing_schemes');
          
          addBotMessage(
            getTranslation('schemesFound', selectedLanguage) || 
            `Great! I found ${schemes.length} schemes you're eligible for. Take a look below and click "Apply Now" on any scheme you're interested in.`
          );
        }, 1000);
      }
      return;
    }

    // Generate AI response using Gemini
    try {
      const context = {
        conversationState,
        userProfile,
        recommendedSchemes,
        selectedScheme,
        language: selectedLanguage,
        recentMessages: messages.slice(-5), // Last 5 messages for context
      };

      const aiResponse = await generateChatResponse(userText, context);
      addBotMessage(aiResponse);
    } catch (error) {
      console.error('Error generating response:', error);
      addBotMessage(
        "I'm here to help you with government schemes. Could you please rephrase your question or tell me what you'd like to do?"
      );
    }
  };

  const restartConversation = () => {
    setHasSelectedLanguage(false);
    setConversationState('welcome');
    setUserProfile(null);
    setRecommendedSchemes([]);
    setSelectedScheme(null);
    setApplicationProgress(0);
    setIsProcessing(false);
    setMessages([]);
    
    setTimeout(() => {
      addBotMessage(getTranslation('welcome', selectedLanguage), {
        quickReplies: SUPPORTED_LANGUAGES.map((lang) => ({
          id: lang.code,
          text: lang.nativeName,
          action: `select_language_${lang.code}`,
        })),
      });
    }, 300);
  };

  const handleVoiceTranscript = (transcript: string) => {
    setInputValue(transcript);
  };

  // Get language code for speech recognition
  const getSpeechLanguageCode = (langCode: LanguageCode): string => {
    const languageMap: Record<LanguageCode, string> = {
      en: 'en-US',
      hi: 'hi-IN',
      te: 'te-IN',
      ta: 'ta-IN',
      mr: 'mr-IN',
      bn: 'bn-IN',
      kn: 'kn-IN',
    };
    return languageMap[langCode] || 'en-US';
  };

  return (
    <div className="flex flex-col h-screen bg-[#efeae2]">
      {/* Header */}
      <div className="bg-[#008069] text-white p-3 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 flex items-center justify-center text-lg sm:text-xl flex-shrink-0">
            🤖
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-semibold truncate">Government Scheme Assistant</h1>
            <p className="text-xs opacity-90">Online</p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* Always visible buttons */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-white/20 h-8 w-8 sm:h-10 sm:w-10"
            title="Restart Conversation"
            onClick={restartConversation}
          >
            <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          
          {/* Desktop buttons - hidden on mobile */}
          <div className="hidden lg:flex items-center gap-2">
            <Link to="/calculator">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Eligibility Calculator"
              >
                <Calculator className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/search">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Search Schemes"
              >
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/favorites">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Favorite Schemes"
              >
                <Star className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/notifications">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Notifications"
              >
                <Bell className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Statistics Dashboard"
              >
                <BarChart3 className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/history">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Application History"
              >
                <History className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/compare">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                title="Compare Schemes"
              >
                <GitCompare className="h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          {/* Mobile dropdown menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="lg:hidden">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20 h-8 w-8 sm:h-10 sm:w-10"
              >
                <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link to="/calculator" className="flex items-center gap-2 cursor-pointer">
                  <Calculator className="h-4 w-4" />
                  Eligibility Calculator
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/search" className="flex items-center gap-2 cursor-pointer">
                  <Search className="h-4 w-4" />
                  Search Schemes
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/favorites" className="flex items-center gap-2 cursor-pointer">
                  <Star className="h-4 w-4" />
                  Favorite Schemes
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/notifications" className="flex items-center gap-2 cursor-pointer">
                  <Bell className="h-4 w-4" />
                  Notifications
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/dashboard" className="flex items-center gap-2 cursor-pointer">
                  <BarChart3 className="h-4 w-4" />
                  Dashboard
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/history" className="flex items-center gap-2 cursor-pointer">
                  <History className="h-4 w-4" />
                  Application History
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/compare" className="flex items-center gap-2 cursor-pointer">
                  <GitCompare className="h-4 w-4" />
                  Compare Schemes
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        </div>
      </div>

      {/* Chat Messages Area */}
      <div 
        className="flex-1 overflow-y-auto p-2 sm:p-4 space-y-1"
        ref={scrollRef}
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h100v100H0z\' fill=\'%23e5ddd5\'/%3E%3Cpath d=\'M20 10h60v2H20zm0 20h40v2H20zm0 20h50v2H20z\' fill=\'%23d1c7ba\' opacity=\'.1\'/%3E%3C/svg%3E")',
          backgroundSize: '300px 300px',
        }}
      >
        <div className="max-w-4xl mx-auto">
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
            <div className="flex justify-start mb-2">
              <div className="max-w-[90%] sm:max-w-[85%] xl:max-w-[70%]">
                <ApplicationProgress progress={applicationProgress} language={selectedLanguage} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-[#f0f2f5] p-2 sm:p-3 border-t border-gray-300">
        <div className="max-w-4xl mx-auto flex items-center gap-1 sm:gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
            disabled={isProcessing}
          />
          
          {hasSelectedLanguage && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="rounded-full hover:bg-gray-200 h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0"
              title="Upload Aadhaar Card"
            >
              {isProcessing ? (
                <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin text-gray-600" />
              ) : (
                <Paperclip className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
              )}
            </Button>
          )}
          
          <div className="flex-1 bg-white rounded-full flex items-center px-3 sm:px-4 py-1.5 sm:py-2 shadow-sm">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message"
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0 text-sm sm:text-base"
            />
            <VoiceInput
              onTranscript={handleVoiceTranscript}
              language={getSpeechLanguageCode(selectedLanguage)}
              disabled={isProcessing}
            />
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-transparent h-8 w-8 sm:h-10 sm:w-10 hidden sm:flex"
            >
              <Smile className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
            </Button>
          </div>
          
          <Button 
            onClick={handleSendMessage} 
            size="icon"
            className="rounded-full bg-[#008069] hover:bg-[#017561] h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0"
          >
            <Send className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
