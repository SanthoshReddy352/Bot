# Language Selection Flow Test

## Test Instructions

### Test 1: User Types Before Language Selection
**Steps:**
1. Open the application
2. Wait for welcome message to appear
3. Type "hi" or any message in the input box
4. Press Enter or click Send

**Expected Result:**
- User message "hi" appears on the right (green bubble)
- Bot responds with welcome message on the left (white bubble)
- Language selection buttons appear below the message:
  - English
  - हिंदी
  - తెలుగు
  - தమிழ்
  - मराठी
  - বাংলা
  - ಕನ್ನಡ

**Status:** ✅ Should work now

---

### Test 2: Multiple Messages Before Language Selection
**Steps:**
1. Open the application
2. Type "hello"
3. Type "hi"
4. Type "test"

**Expected Result:**
- Each user message appears on the right
- Each bot response shows welcome message with language buttons
- User is consistently prompted to select language

**Status:** ✅ Should work now

---

### Test 3: Language Selection Flow
**Steps:**
1. Open the application
2. Click "English" button

**Expected Result:**
- "English" appears as user message on the right
- Bot responds: "Please upload your Aadhaar card image to extract your details."
- No language buttons appear anymore

**Status:** ✅ Should work

---

### Test 4: Message After Language Selection
**Steps:**
1. Open the application
2. Click "English" button
3. Type "how do I upload?"

**Expected Result:**
- User message appears on the right
- Bot responds with upload prompt (not welcome message)
- No language buttons appear

**Status:** ✅ Should work now

---

### Test 5: Different Languages
**Steps:**
1. Open the application
2. Type "test"
3. Click "हिंदी" button

**Expected Result:**
- Welcome message appears in English (default)
- After clicking हिंदी, upload prompt appears in Hindi
- All subsequent messages are in Hindi

**Status:** ✅ Should work

---

## Quick Verification Checklist

- [ ] Welcome message appears only once on initial load
- [ ] Typing before language selection shows welcome + buttons
- [ ] Language buttons work correctly
- [ ] After language selection, no more language prompts
- [ ] Upload prompt appears after language selection
- [ ] Messages are in selected language
- [ ] No console errors

## Browser Cache Note

If you see old behavior:
1. Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
2. Or open in incognito/private mode
3. Or clear browser cache completely

## Success Criteria

 All tests pass  
 No console errors  
 Smooth user experience  
 Clear language selection flow  
 Multilingual support works correctly
