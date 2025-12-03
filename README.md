# OTP Verification System

A React-based OTP verification landing page with PIN generation and verification functionality.

## Features
- Mobile number input and validation
- OTP generation and verification
- Real-time API integration
- Responsive design with Tailwind CSS
- Toast notifications for user feedback

## Tech Stack
- React 18
- Vite
- React Router DOM
- Axios
- Tailwind CSS

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd otp-verification-app
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure
```
src/
├── components/     # React components
├── api/           # API service files
├── App.jsx        # Main App component
├── App.css        # App styles
├── index.css      # Global styles with Tailwind
└── main.jsx       # Entry point
```

## API Documentation
The app integrates with the following APIs:
- PIN Generation API
- PIN Verification API

## Development Timeline
- Day 1: Project setup and UI development
- Day 2: API integration and deployment

## Author
Ashish Gautam

## License
MIT

# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

## API Integration Notes

This project uses mock API responses for demonstration purposes due to API access restrictions. The actual API integration structure is implemented and can be activated by:

1. Uncommenting the real API calls in `src/api/otpService.js`
2. Commenting out the mock response logic

**Mock Behavior:**
- Generates a random 6-digit OTP (shown in browser console)
- Simulates 1.5s API delay for realistic UX
- Validates OTP correctly
- Follows the exact API structure from documentation
