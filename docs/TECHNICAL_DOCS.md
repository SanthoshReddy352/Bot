# AI-Powered Scheme Recommendation Chat System - Technical Documentation

## Architecture Overview

### Technology Stack

#### Frontend Framework
- **React 18**: Modern UI library with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server

#### UI Components & Styling
- **shadcn/ui**: High-quality, accessible component library
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible component primitives
- **Lucide React**: Beautiful icon library

#### State Management
- **React Hooks**: useState, useEffect, useRef
- **Context API**: For global state (if needed)

#### Routing
- **React Router v7**: Client-side routing

#### Utilities
- **date-fns**: Date formatting and manipulation
- **sonner**: Toast notifications
- **clsx & tailwind-merge**: Conditional class names

## Project Structure

```
src/
├── components/
│   ├── chat/
│   │   ├── ChatBubble.tsx          # Message display component
│   │   ├── LanguageSelector.tsx    # Language dropdown
│   │   ├── SchemeCard.tsx          # Scheme information card
│   │   ├── ProfileCard.tsx         # User profile display
│   │   └── ApplicationProgress.tsx # Progress indicator
│   └── ui/                          # shadcn/ui components
├── data/
│   ├── languages.ts                 # Language definitions & translations
│   └── schemes.ts                   # Government schemes database
├── pages/
│   └── ChatPage.tsx                 # Main chat interface
├── services/
│   └── ocrService.ts                # OCR and data extraction
├── types/
│   └── chat.ts                      # TypeScript type definitions
├── App.tsx                          # Root component
├── routes.tsx                       # Route configuration
└── index.css                        # Global styles & design tokens
```

## Core Components

### ChatPage Component

**Location**: `src/pages/ChatPage.tsx`

**Purpose**: Main container for the chat interface

**State Management**:
```typescript
- messages: ChatMessage[]              // Chat history
- inputValue: string                   // Current input text
- selectedLanguage: LanguageCode       // Active language
- conversationState: ConversationState // Current flow state
- isProcessing: boolean                // Loading indicator
- userProfile: AadhaarData | null      // Extracted user data
- recommendedSchemes: Scheme[]         // Eligible schemes
- selectedScheme: Scheme | null        // Chosen scheme
- applicationProgress: number          // Application progress %
```

**Key Functions**:
- `addBotMessage()`: Add system message to chat
- `addUserMessage()`: Add user message to chat
- `handleLanguageSelect()`: Switch interface language
- `handleFileUpload()`: Process Aadhaar image
- `handleSchemeSelect()`: Initiate application workflow
- `handleQuickReply()`: Process button clicks

### ChatBubble Component

**Location**: `src/components/chat/ChatBubble.tsx`

**Purpose**: Render individual chat messages

**Features**:
- User/bot message differentiation
- Image display support
- Quick reply buttons
- Scheme card embedding
- Profile data display
- Timestamp formatting

**Props**:
```typescript
interface ChatBubbleProps {
  message: ChatMessage;
  onQuickReply?: (action: string) => void;
  onSchemeSelect?: (scheme: Scheme) => void;
  language: LanguageCode;
}
```

### LanguageSelector Component

**Location**: `src/components/chat/LanguageSelector.tsx`

**Purpose**: Language switching dropdown

**Features**:
- 7 language options
- Native script display
- Persistent selection
- Header integration

### SchemeCard Component

**Location**: `src/components/chat/SchemeCard.tsx`

**Purpose**: Display government scheme information

**Features**:
- Multilingual content
- Category badges
- Department information
- Benefits summary
- Apply button

### ProfileCard Component

**Location**: `src/components/chat/ProfileCard.tsx`

**Purpose**: Display extracted Aadhaar data

**Features**:
- Formatted data display
- Icon indicators
- Masked Aadhaar number
- Location information
- Responsive layout

### ApplicationProgress Component

**Location**: `src/components/chat/ApplicationProgress.tsx`

**Purpose**: Show application submission progress

**Features**:
- 5-step progress indicator
- Animated progress bar
- Step status icons
- Multilingual labels

## Data Models

### Type Definitions

**Location**: `src/types/chat.ts`

#### LanguageCode
```typescript
type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'mr' | 'bn' | 'kn';
```

#### ChatMessage
```typescript
interface ChatMessage {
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
```

#### AadhaarData
```typescript
interface AadhaarData {
  name: string;
  dob: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  maskedAadhaar: string;
  address: string;
  state: string;
  district: string;
  pincode: string;
}
```

#### Scheme
```typescript
interface Scheme {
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
  category: string;
  department: string;
}
```

#### ConversationState
```typescript
type ConversationState = 
  | 'welcome'
  | 'language_selection'
  | 'awaiting_document'
  | 'processing_document'
  | 'showing_profile'
  | 'showing_schemes'
  | 'scheme_selected'
  | 'processing_application'
  | 'application_complete';
```

## Services

### OCR Service

**Location**: `src/services/ocrService.ts`

**Functions**:

#### extractAadhaarData()
```typescript
async function extractAadhaarData(imageFile: File): Promise<AadhaarData>
```
- Simulates OCR processing with 2-second delay
- Returns mock Aadhaar data
- In production, would integrate with actual OCR API

#### maskAadhaarNumber()
```typescript
function maskAadhaarNumber(aadhaarNumber: string): string
```
- Masks first 8 digits of Aadhaar number
- Returns format: XXXX-XXXX-1234
- Ensures data privacy

#### deleteImageAfterDelay()
```typescript
async function deleteImageAfterDelay(imageUrl: string, delayMs: number): Promise<void>
```
- Schedules image deletion after specified delay
- Default: 60 seconds
- Implements security requirement

## Data Management

### Language Data

**Location**: `src/data/languages.ts`

**Structure**:
- `SUPPORTED_LANGUAGES`: Array of language objects
- `TRANSLATIONS`: Nested object with translation keys
- `getTranslation()`: Helper function for retrieving translations

**Translation Keys**:
- welcome
- uploadPrompt
- processing
- extractedData
- recommendedSchemes
- selectScheme
- applicationProcessing
- applicationComplete
- applicationId
- name, age, gender, state, district
- uploadDocument, apply, viewMore

### Schemes Database

**Location**: `src/data/schemes.ts`

**Schemes Included**:
1. PM-JAY (Health Insurance)
2. PM-KISAN (Farmer Support)
3. PMUY (LPG Connection)
4. PMAY (Housing)
5. Atal Pension Yojana
6. Sukanya Samriddhi Yojana

**Filtering Function**:
```typescript
function filterSchemesByEligibility(
  schemes: Scheme[],
  age: number,
  gender: 'Male' | 'Female' | 'Other',
  state?: string
): Scheme[]
```

## Conversation Flow

### State Machine

```
welcome
  ↓
language_selection (user selects language)
  ↓
awaiting_document (prompt for upload)
  ↓
processing_document (OCR extraction)
  ↓
showing_profile (display extracted data)
  ↓
showing_schemes (recommend eligible schemes)
  ↓
scheme_selected (user chooses scheme)
  ↓
processing_application (auto-fill & submit)
  ↓
application_complete (show application ID)
```

### Workflow Steps

1. **Welcome & Language Selection**
   - Display welcome message
   - Show language quick reply buttons
   - User selects preferred language

2. **Document Upload**
   - Prompt for Aadhaar card upload
   - Validate file (type, size)
   - Display upload button

3. **OCR Processing**
   - Show processing indicator
   - Extract data from image
   - Mask sensitive information

4. **Profile Display**
   - Show extracted data in ProfileCard
   - Translate field labels
   - Display in user's language

5. **Scheme Recommendation**
   - Filter schemes by eligibility
   - Display top 3 matches
   - Show scheme details in cards

6. **Application Submission**
   - User selects scheme
   - Show progress indicator
   - Simulate form auto-fill
   - Generate application ID

## Design System

### Color Palette

**Primary Colors**:
- Primary: `hsl(217, 91%, 35%)` - Professional blue
- Primary Foreground: `hsl(0, 0%, 100%)` - White text
- Accent: `hsl(142, 76%, 36%)` - Success green

**Semantic Colors**:
- Background: White
- Foreground: Dark gray
- Card: White with subtle shadow
- Muted: Light gray
- Border: Light gray

### Typography

**Font Stack**: System fonts for optimal performance
- `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`

**Text Sizes**:
- Headers: `text-xl` (20px)
- Body: `text-sm` (14px)
- Small: `text-xs` (12px)

### Spacing

**Consistent Scale**:
- Gap between messages: `space-y-4` (16px)
- Card padding: `p-4` (16px)
- Button padding: `px-4 py-2` (16px 8px)

### Responsive Design

**Breakpoints**:
- Mobile: Default (< 640px)
- Desktop: `xl:` (≥ 1280px)

**Layout Strategy**:
- Mobile-first approach
- Full-width on mobile
- Max-width container on desktop
- Flexible message bubbles (max 70% width)

## Security Considerations

### Data Privacy

1. **Aadhaar Masking**
   - Only last 4 digits visible
   - Implemented in `maskAadhaarNumber()`

2. **Image Deletion**
   - Automatic deletion after 60 seconds
   - Uses `URL.revokeObjectURL()`

3. **No Persistent Storage**
   - All data in component state
   - Cleared on page refresh

4. **Client-Side Processing**
   - No server-side data storage
   - Mock OCR for demonstration

### Input Validation

1. **File Upload**
   - Type check: JPG/PNG only
   - Size limit: 5MB maximum
   - Error messages for invalid files

2. **Form Validation**
   - Type-safe with TypeScript
   - Runtime checks for data integrity

## Performance Optimization

### Code Splitting
- React.lazy() for route-based splitting
- Dynamic imports for heavy components

### Image Optimization
- Object URLs for uploaded images
- Cleanup with revokeObjectURL
- Max dimensions for display

### Rendering Optimization
- React.memo for expensive components
- useCallback for event handlers
- Efficient state updates

## Accessibility

### ARIA Labels
- Semantic HTML elements
- Proper button labels
- Screen reader support

### Keyboard Navigation
- Tab navigation support
- Enter key for message send
- Focus management

### Color Contrast
- WCAG AA compliance
- Sufficient contrast ratios
- Clear visual hierarchy

## Browser Compatibility

### Supported Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Polyfills
- None required for modern browsers
- Vite handles transpilation

## Testing Strategy

### Manual Testing Checklist
- [ ] Language selection works
- [ ] File upload validates correctly
- [ ] OCR extraction displays data
- [ ] Schemes filter by eligibility
- [ ] Application workflow completes
- [ ] Progress indicator animates
- [ ] Toast notifications appear
- [ ] Responsive on mobile
- [ ] Keyboard navigation works

### Test Scenarios

1. **Happy Path**
   - Select language → Upload document → View schemes → Apply

2. **Error Handling**
   - Invalid file type
   - File too large
   - Network error simulation

3. **Edge Cases**
   - No eligible schemes
   - Multiple scheme applications
   - Language switching mid-flow

## Future Enhancements

### Potential Features
1. **Real OCR Integration**
   - Google Vision API
   - Tesseract.js fallback

2. **Backend Integration**
   - User authentication
   - Application tracking
   - Database storage

3. **Enhanced Recommendations**
   - ML-based matching
   - Income-based filtering
   - Location-specific schemes

4. **Additional Features**
   - Voice input
   - Document scanning
   - Application status tracking
   - Notification system

### Scalability Considerations
- API rate limiting
- Caching strategies
- CDN for static assets
- Database indexing
- Load balancing

## Deployment

### Build Process
```bash
npm run build
```

### Environment Variables
```
VITE_APP_ID=app-7uj4l0yu58g1
VITE_LOGIN_TYPE=gmail
```

### Production Checklist
- [ ] Environment variables set
- [ ] Build optimization enabled
- [ ] Error tracking configured
- [ ] Analytics integrated
- [ ] Security headers configured
- [ ] HTTPS enabled

## Maintenance

### Code Quality
- TypeScript for type safety
- Biome for linting
- Consistent code style
- Component documentation

### Monitoring
- Error logging
- Performance metrics
- User analytics
- Conversion tracking

## Contributing Guidelines

### Code Style
- Use TypeScript
- Follow existing patterns
- Add proper types
- Write clear comments

### Component Guidelines
- Single responsibility
- Reusable components
- Props interface documentation
- Accessibility considerations

### Git Workflow
- Feature branches
- Descriptive commits
- Pull request reviews
- Semantic versioning

---

**Last Updated**: 2025-11-27
**Version**: 1.0.0
**Maintainer**: Development Team
