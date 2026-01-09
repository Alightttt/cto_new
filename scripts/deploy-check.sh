#!/bin/bash

# Deployment Pre-flight Check Script
# This script validates that the application is ready for deployment

set -e

echo "🚀 FutureYou.chat Deployment Pre-flight Check"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check functions
check_pass() {
    echo -e "${GREEN}✓${NC} $1"
}

check_fail() {
    echo -e "${RED}✗${NC} $1"
    exit 1
}

check_warn() {
    echo -e "${YELLOW}⚠${NC} $1"
}

echo "Checking API..."
echo "---------------"

# Check if api directory exists
if [ -d "api" ]; then
    check_pass "API directory exists"
else
    check_fail "API directory not found"
fi

# Check if api/package.json exists
if [ -f "api/package.json" ]; then
    check_pass "API package.json exists"
else
    check_fail "API package.json not found"
fi

# Check if api can build
cd api
if npm run typecheck 2>/dev/null; then
    check_pass "API TypeScript type checking passed"
else
    check_warn "API TypeScript type checking failed (non-blocking)"
fi

if npm run build 2>/dev/null; then
    check_pass "API build successful"
else
    check_fail "API build failed"
fi
cd ..

echo ""
echo "Checking Frontend..."
echo "--------------------"

# Check if frontend directory exists
if [ -d "frontend" ]; then
    check_pass "Frontend directory exists"
else
    check_fail "Frontend directory not found"
fi

# Check if frontend/package.json exists
if [ -f "frontend/package.json" ]; then
    check_pass "Frontend package.json exists"
else
    check_fail "Frontend package.json not found"
fi

# Check if frontend can build
cd frontend
if npm run typecheck 2>/dev/null; then
    check_pass "Frontend TypeScript type checking passed"
else
    check_warn "Frontend TypeScript type checking failed (non-blocking)"
fi

if npm run build 2>/dev/null; then
    check_pass "Frontend build successful"
else
    check_fail "Frontend build failed"
fi
cd ..

echo ""
echo "Checking Configuration Files..."
echo "-------------------------------"

# Check for deployment config files
if [ -f "vercel.json" ]; then
    check_pass "vercel.json exists"
else
    check_warn "vercel.json not found (optional)"
fi

if [ -f "railway.json" ] || [ -f "nixpacks.toml" ]; then
    check_pass "Railway configuration exists"
else
    check_warn "Railway configuration not found (optional)"
fi

if [ -f "DEPLOYMENT.md" ]; then
    check_pass "DEPLOYMENT.md exists"
else
    check_warn "DEPLOYMENT.md not found"
fi

echo ""
echo "Checking Environment Templates..."
echo "---------------------------------"

if [ -f "api/.env.example" ]; then
    check_pass "API .env.example exists"
else
    check_warn "API .env.example not found"
fi

echo ""
echo "=============================================="
echo -e "${GREEN}✓ Pre-flight check complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Follow DEPLOYMENT.md for detailed deployment instructions"
echo "2. Set up Railway for backend API"
echo "3. Set up Vercel for frontend"
echo "4. Configure environment variables"
echo "5. Test end-to-end functionality"
echo ""
