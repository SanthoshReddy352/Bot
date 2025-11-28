export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'mr' | 'bn' | 'kn';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  language?: LanguageCode;
  metadata?: {
    isTyping?: boolean;
    hasImage?: boolean;
    imageUrl?: string;
    quickReplies?: QuickReply[];
    schemeCards?: Scheme[];
    extractedData?: AadhaarData;
  };
}

export interface QuickReply {
  id: string;
  text: string;
  action: string;
}

export interface AadhaarData {
  name: string;
  dob: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  maskedAadhaar: string;
  address: string;
  state: string;
  district: string;
  pincode: string;
  income?: number;
}

export type SchemeCategory = 
  | 'Health'
  | 'Education'
  | 'Agriculture'
  | 'Women & Child'
  | 'Employment'
  | 'Housing'
  | 'Social Welfare'
  | 'Financial'
  | 'Energy'
  | 'Pension'
  | 'Savings';

export interface Scheme {
  id: string;
  name: string;
  nameTranslations: Record<LanguageCode, string>;
  description: string;
  descriptionTranslations: Record<LanguageCode, string>;
  eligibility: {
    minAge?: number;
    maxAge?: number;
    gender?: ('Male' | 'Female' | 'Other')[];
    states?: string[];
    incomeLimit?: number;
  };
  benefits: string;
  benefitsTranslations: Record<LanguageCode, string>;
  category: SchemeCategory;
  department: string;
  applicationUrl?: string;
  requiredDocuments?: string[];
  isFavorite?: boolean;
}

export interface UserProfile {
  id: string;
  aadhaarData?: AadhaarData;
  language: LanguageCode;
  incomeLevel?: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export interface ApplicationStatus {
  id: string;
  schemeId: string;
  schemeName: string;
  status: 'processing' | 'submitted' | 'completed';
  progress: number;
  applicationId?: string;
  submittedAt?: Date;
}

export type ConversationState = 
  | 'welcome'
  | 'language_selection'
  | 'awaiting_document'
  | 'processing_document'
  | 'showing_profile'
  | 'showing_schemes'
  | 'scheme_selected'
  | 'processing_application'
  | 'application_complete';
