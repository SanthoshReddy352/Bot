# Cache Clear Instructions

## Issue
If you see the error: `Uncaught ReferenceError: showFormFilling is not defined`

This is a **browser cache issue**. The code has been updated but your browser is using an old cached version.

## Solution

### Method 1: Hard Refresh (Recommended)
**Windows/Linux:**
- Chrome/Edge: `Ctrl + Shift + R` or `Ctrl + F5`
- Firefox: `Ctrl + Shift + R` or `Ctrl + F5`

**Mac:**
- Chrome/Edge: `Cmd + Shift + R`
- Firefox: `Cmd + Shift + R`
- Safari: `Cmd + Option + R`

### Method 2: Clear Browser Cache
1. Open browser DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

### Method 3: Incognito/Private Mode
Open the application in an incognito/private window:
- Chrome: `Ctrl + Shift + N` (Windows) or `Cmd + Shift + N` (Mac)
- Firefox: `Ctrl + Shift + P` (Windows) or `Cmd + Shift + P` (Mac)
- Safari: `Cmd + Shift + N` (Mac)

### Method 4: Clear All Site Data
1. Open DevTools (F12)
2. Go to "Application" tab (Chrome) or "Storage" tab (Firefox)
3. Click "Clear site data" or "Clear All"
4. Refresh the page

## Verification

After clearing cache, you should see:
- ✅ No console errors
- ✅ Chat interface loads properly
- ✅ Language selection works
- ✅ File upload works
- ✅ Application form opens in new tab

## Technical Details

### What Changed
The `showFormFilling` state variable was removed because:
- Form filling now happens in a separate tab
- The inline animation component is no longer used
- Communication happens via localStorage

### Files Updated
- `src/pages/ChatPage.tsx` - Removed `showFormFilling` state
- `src/pages/ApplicationFormPage.tsx` - New file for form in separate tab
- `src/routes.tsx` - Added new route

### Code Verification
```bash
# Verify no references to showFormFilling
grep -r "showFormFilling" src/

# Should return: (no results)
```

## Still Having Issues?

If the error persists after clearing cache:

1. **Check browser console** for other errors
2. **Verify file changes** were saved correctly
3. **Restart development server** (if running locally)
4. **Check network tab** to ensure latest files are loading

## For Developers

If you're running a local development server:

```bash
# Stop the server (Ctrl+C)

# Clear Vite cache
rm -rf node_modules/.vite

# Restart
npm run dev
```

---

**Note**: This is a common issue when making structural changes to React components. The browser caches the old JavaScript bundle, causing references to removed variables.
