import { useState, useRef, useEffect } from 'react';
import { Send, Upload, Loader2, Paperclip, Smile, BarChart3, History, GitCompare, Calculator, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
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
          name: userProfile.name,
          dob: userProfile.dob,
          age: userProfile.age.toString(),
          gender: userProfile.gender,
          aadhaar: userProfile.maskedAadhaar,
          address: userProfile.address,
          state: userProfile.state,
          district: userProfile.district,
          pincode: userProfile.pincode,
          scheme: scheme.nameTranslations[selectedLanguage],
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

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    const userText = inputValue.toLowerCase().trim();
    setInputValue('');
    
    // Process user input based on conversation state
    setTimeout(() => {
      processUserInput(userText);
    }, 500);
  };

  const processUserInput = (userText: string) => {
    // Check for restart keywords
    if (userText.includes('restart') || userText.includes('start over') || userText.includes('reset')) {
      restartConversation();
      return;
    }

    // Check for help keywords
    if (userText.includes('help') || userText === '?') {
      addBotMessage(
        getTranslation('help', selectedLanguage) || 
        'I can help you find government schemes! You can:\n• Upload your Aadhaar card\n• Ask about schemes\n• Check eligibility\n• Apply for schemes\n\nType "restart" to start over.'
      );
      return;
    }

    // Process based on conversation state
    switch (conversationState) {
      case 'welcome':
      case 'language_selection':
        // User is greeting or asking questions
        if (userText.includes('hello') || userText.includes('hi') || userText.includes('hey')) {
          addBotMessage(
            getTranslation('greeting', selectedLanguage) || 
            'Hello! I\'m here to help you find government schemes you\'re eligible for. To get started, please upload your Aadhaar card or tell me about yourself (age, gender, state).'
          );
        } else {
          addBotMessage(
            getTranslation('uploadPrompt', selectedLanguage) || 
            'To find the best schemes for you, please upload your Aadhaar card using the attachment button, or tell me your age, gender, and state.'
          );
        }
        break;

      case 'awaiting_document':
        // User is asking about the process
        addBotMessage(
          getTranslation('uploadInstructions', selectedLanguage) || 
          'Please click the attachment button (📎) below and upload a photo of your Aadhaar card. I\'ll extract your information automatically to find matching schemes.'
        );
        break;

      case 'showing_profile':
        // User might be asking about schemes or wanting to proceed
        if (userText.includes('scheme') || userText.includes('benefit') || userText.includes('show') || userText.includes('find') || userText.includes('yes')) {
          addBotMessage(
            getTranslation('searchingSchemes', selectedLanguage) || 
            'Let me find government schemes that match your profile...'
          );
          // Trigger scheme search if we have profile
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
        } else {
          addBotMessage(
            getTranslation('profileConfirm', selectedLanguage) || 
            'I have your profile information. Would you like me to find matching government schemes for you? Just say "yes" or "show schemes".'
          );
        }
        break;

      case 'showing_schemes':
        // User is asking about schemes or wants to apply
        if (userText.includes('apply') || userText.includes('interested') || userText.includes('want')) {
          addBotMessage(
            getTranslation('selectScheme', selectedLanguage) || 
            'Great! Please click the "Apply Now" button on the scheme card you\'re interested in, and I\'ll guide you through the application process.'
          );
        } else if (userText.includes('more') || userText.includes('other') || userText.includes('different')) {
          addBotMessage(
            getTranslation('moreSchemes', selectedLanguage) || 
            'These are all the schemes you\'re currently eligible for based on your profile. You can also use the Calculator in the header to check eligibility for specific schemes.'
          );
        } else if (userText.includes('compare')) {
          addBotMessage(
            getTranslation('compareSchemes', selectedLanguage) || 
            'You can compare schemes by clicking the "Compare" button in the header. This lets you see schemes side-by-side to make the best choice!'
          );
        } else {
          addBotMessage(
            getTranslation('schemeHelp', selectedLanguage) || 
            'I\'m showing you all eligible schemes. You can:\n• Click "Apply Now" to start an application\n• Use the Compare tool to compare schemes\n• Ask me questions about any scheme\n\nWhat would you like to do?'
          );
        }
        break;

      case 'processing_application':
        // User is in application process
        addBotMessage(
          getTranslation('applicationInProgress', selectedLanguage) || 
          'Your application is being processed. Please wait while I fill out the form with your information...'
        );
        break;

      case 'application_complete':
        // Application is done
        if (userText.includes('another') || userText.includes('more') || userText.includes('other')) {
          addBotMessage(
            getTranslation('applyAnother', selectedLanguage) || 
            'Would you like to apply for another scheme? I can show you the other schemes you\'re eligible for.'
          );
          setConversationState('showing_schemes');
        } else if (userText.includes('history') || userText.includes('status') || userText.includes('track')) {
          addBotMessage(
            getTranslation('checkHistory', selectedLanguage) || 
            'You can check your application history by clicking the History button (📋) in the header. It shows all your applications and their status.'
          );
        } else {
          addBotMessage(
            getTranslation('applicationSuccess', selectedLanguage) || 
            'Your application has been submitted successfully! You can:\n• Apply for another scheme\n• Check application history\n• Use the Calculator to find more schemes\n\nWhat would you like to do?'
          );
        }
        break;

      default:
        // General response
        addBotMessage(
          getTranslation('generalHelp', selectedLanguage) || 
          'I\'m here to help you with government schemes. You can:\n• Upload your Aadhaar card to get started\n• Ask about schemes\n• Check your eligibility\n• Track your applications\n\nHow can I assist you?'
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
      <div className="bg-[#008069] text-white p-3 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-semibold">
            🤖
          </div>
          <div>
            <h1 className="text-base font-semibold">Government Scheme Assistant</h1>
            <p className="text-xs opacity-90">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-white/20"
            title="Restart Conversation"
            onClick={restartConversation}
          >
            <RotateCcw className="h-5 w-5" />
          </Button>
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
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
        </div>
      </div>

      <div 
        className="flex-1 overflow-y-auto p-4 space-y-1"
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
              <div className="max-w-[85%] xl:max-w-[70%]">
                <ApplicationProgress progress={applicationProgress} language={selectedLanguage} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#f0f2f5] p-2 border-t border-gray-300">
        <div className="max-w-4xl mx-auto flex items-center gap-2">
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
              variant="ghost"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="rounded-full hover:bg-gray-200"
            >
              {isProcessing ? (
                <Loader2 className="h-5 w-5 animate-spin text-gray-600" />
              ) : (
                <Paperclip className="h-5 w-5 text-gray-600" />
              )}
            </Button>
          )}
          
          <div className="flex-1 bg-white rounded-full flex items-center px-4 py-2 shadow-sm">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message"
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
            />
            <VoiceInput
              onTranscript={handleVoiceTranscript}
              language={getSpeechLanguageCode(selectedLanguage)}
              disabled={isProcessing}
            />
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-transparent"
            >
              <Smile className="h-5 w-5 text-gray-600" />
            </Button>
          </div>
          
          <Button 
            onClick={handleSendMessage} 
            size="icon"
            className="rounded-full bg-[#008069] hover:bg-[#017561] h-12 w-12"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
