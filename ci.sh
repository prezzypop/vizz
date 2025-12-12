#!/bin/bash
set -e

echo "🔍 Running CI checks..."
echo ""

echo "📝 Linting code..."
npm run lint
echo "✅ Linting passed"
echo ""

echo "🔍 Type checking..."
npm run type-check
echo "✅ Type checking passed"
echo ""

echo "🧪 Running tests..."
npm run test
echo "✅ Tests passed"
echo ""

echo "✨ All CI checks passed!"
