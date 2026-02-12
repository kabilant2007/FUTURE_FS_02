#!/bin/bash

# Mini CRM Quick Start Script
# This script helps you set up and start the entire Mini CRM system

echo "================================"
echo "Mini CRM - Quick Start Setup"
echo "================================"
echo ""

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please download it from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if Git is installed
if ! command -v git &> /dev/null; then
    echo "⚠️  Git not found (optional but recommended)"
else
    echo "✅ Git found: $(git --version | head -1)"
fi

echo ""
echo "Installing Backend..."
echo "====================="
cd backend
npm install

echo ""
echo "Creating .env file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ .env file created - Please update with your MongoDB URI"
else
    echo "⚠️  .env already exists"
fi

cd ..
echo ""
echo "Installing Frontend..."
echo "====================="
cd frontend
npm install
cd ..

echo ""
echo "================================"
echo "✅ Setup Complete!"
echo "================================"
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then open: http://localhost:3000"
echo ""
