#!/bin/bash

# Research Paper Aggregator - Quick Start Script
# This script helps you quickly start, build, or deploy the project

echo "🎓 Research Paper Aggregator - Quick Start"
echo "=========================================="
echo ""

show_menu() {
    echo "Choose an option:"
    echo "1) Start development server"
    echo "2) Build for production"
    echo "3) Start production server"
    echo "4) Run linter"
    echo "5) Install/Update dependencies"
    echo "6) Clean and rebuild"
    echo "7) Test API endpoint"
    echo "8) View project info"
    echo "9) Exit"
    echo ""
}

while true; do
    show_menu
    read -p "Enter your choice [1-9]: " choice
    
    case $choice in
        1)
            echo "🚀 Starting development server..."
            npm run dev
            ;;
        2)
            echo "🔨 Building for production..."
            npm run build
            ;;
        3)
            echo "▶️  Starting production server..."
            npm start
            ;;
        4)
            echo "🔍 Running linter..."
            npm run lint
            ;;
        5)
            echo "📦 Installing dependencies..."
            npm install
            ;;
        6)
            echo "🧹 Cleaning and rebuilding..."
            rm -rf .next node_modules
            npm install
            npm run build
            ;;
        7)
            echo "🧪 Testing API endpoint..."
            echo "Starting dev server in background..."
            npm run dev &
            DEV_PID=$!
            sleep 5
            echo "Testing API..."
            curl http://localhost:3000/api/fetch-papers | head -n 20
            kill $DEV_PID
            ;;
        8)
            echo ""
            echo "📊 Project Information"
            echo "======================"
            echo "Name: Research Paper Aggregator"
            echo "Framework: Next.js 14 (Pages Router)"
            echo "Language: TypeScript"
            echo "Styling: Tailwind CSS"
            echo "Deployment: Vercel"
            echo ""
            echo "📂 Key Files:"
            echo "- API Route: src/pages/api/fetch-papers.ts"
            echo "- Main Page: src/pages/index.tsx"
            echo "- Config: vercel.json (cron job)"
            echo ""
            echo "🌐 Local URLs:"
            echo "- App: http://localhost:3000"
            echo "- API: http://localhost:3000/api/fetch-papers"
            echo ""
            ;;
        9)
            echo "👋 Goodbye!"
            exit 0
            ;;
        *)
            echo "❌ Invalid option. Please try again."
            ;;
    esac
    
    echo ""
    read -p "Press Enter to continue..."
    clear
done
