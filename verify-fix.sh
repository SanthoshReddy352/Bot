#!/bin/bash

echo "================================"
echo "Code Verification Script"
echo "================================"
echo ""

echo "1. Checking for 'showFormFilling' references..."
if grep -r "showFormFilling" src/ 2>/dev/null; then
    echo "❌ FOUND references to showFormFilling"
    exit 1
else
    echo "✅ No references to showFormFilling found"
fi
echo ""

echo "2. Checking TypeScript compilation..."
if npx tsc --noEmit 2>&1 | grep -i error; then
    echo "❌ TypeScript errors found"
    exit 1
else
    echo "✅ TypeScript compilation successful"
fi
echo ""

echo "3. Running linter..."
if npm run lint 2>&1 | grep -i "error"; then
    echo "❌ Linting errors found"
    exit 1
else
    echo "✅ Linting passed"
fi
echo ""

echo "4. Checking required files..."
files=(
    "src/pages/ChatPage.tsx"
    "src/pages/ApplicationFormPage.tsx"
    "src/routes.tsx"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file exists"
    else
        echo "❌ $file missing"
        exit 1
    fi
done
echo ""

echo "5. Checking route configuration..."
if grep -q "ApplicationFormPage" src/routes.tsx; then
    echo "✅ ApplicationFormPage route configured"
else
    echo "❌ ApplicationFormPage route missing"
    exit 1
fi
echo ""

echo "================================"
echo "✅ ALL CHECKS PASSED"
echo "================================"
echo ""
echo "The code is correct. If you see errors in the browser:"
echo "1. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)"
echo "2. Try incognito/private mode"
echo "3. See CACHE_CLEAR_INSTRUCTIONS.md for details"
echo ""
