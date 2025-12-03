🏋️ AI Fitness Coach

An intelligent fitness companion that generates personalized workout and diet plans powered by AI. Get customized fitness routines, nutrition guidance, and visual demonstrations - all tailored to your specific goals and preferences.

✨ Features

🤖 AI-Powered Plan Generation
- Personalized Fitness Plans**: Generate custom workout routines based on your age, gender, fitness level, goals, and available equipment
- Smart Diet Planning**: Get nutrition plans tailored to your dietary preferences (vegetarian, non-vegetarian, vegan, keto)
- AI Coach Tips**: Receive intelligent coaching advice and motivation

🎯 Interactive Experience
- Visual Exercise Library**: Click any exercise or meal to see high-quality professional photos
- Voice Narration**: Listen to your entire fitness plan read aloud with AI-powered text-to-speech
- Browser Fallback**: Automatic fallback to browser speech synthesis when offline
- Tabbed Interface**: Easily navigate between Workout, Diet, and Tips sections

📄 Export & Sharing
- PDF Generation**: Download your complete fitness plan as a professionally formatted PDF
- Image Downloads**: Save exercise and meal images for reference
- Persistent Plans**: Review and reference your plan anytime

🎨 Modern UI/UX
- Dark Mode Support**: Easy on the eyes with automatic theme detection
- Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- Smooth Animations**: Polished interactions powered by Framer Motion
- Clean Interface**: Built with shadcn/ui components for a premium feel

🛠️ Tech Stack

Frontend
- [Next.js 16.0.6](https://nextjs.org/)** - React framework with App Router
- [React 19.2.0](https://react.dev/)** - UI library
- [TypeScript 5](https://www.typescriptlang.org/)** - Type safety
- [Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first styling
- [Framer Motion](https://www.framer.com/motion/)** - Smooth animations
- [shadcn/ui](https://ui.shadcn.com/)** - Beautiful component library

Backend & APIs
- [Hugging Face Inference API](https://huggingface.co/)** - AI plan generation (Zephyr-7b-beta)
- [Eleven Labs API](https://elevenlabs.io/)** - Premium text-to-speech
- [Unsplash API](https://unsplash.com/developers)** - High-quality exercise/food photos
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)** - Browser fallback for TTS

Utilities
- [React Hook Form](https://react-hook-form.com/)** - Form management
- [Zod](https://zod.dev/)** - Schema validation
- [html2canvas](https://html2canvas.hertzen.com/)** - Canvas rendering for PDF
- [jsPDF](https://github.com/parallax/jsPDF)** - PDF generation
- [Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

🚀 Getting Started

1. Clone the Repository

git clone https://github.com/yourusername/ai-fitness-coach.git
cd ai-fitness-coach


2. Install Dependencies

npm install

### 3. Set Up Environment Variables

Create a '.env.local' file in the root directory:

.env
# Required
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxxxxxxx

# Optional (for premium features)
ELEVEN_LABS_API_KEY=your_eleven_labs_key_here
UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
\`\`\`

Get Your API Keys:
1. Hugging Face (Required):
   - Go to https://huggingface.co/settings/tokens
   - Create a new token with "Read" access
   - Copy and paste into \`.env.local\`

2. Eleven Labs (Optional):
   - Sign up at https://elevenlabs.io/
   - Get your API key from settings
   - Without this, the app uses browser speech synthesis

3. Unsplash (Optional):
   - Create a developer account at https://unsplash.com/developers
   - Create a new application
   - Copy the Access Key
   - Without this, the app uses a demo key (rate-limited)

### 4. Run the Development Server

npm run dev

Open [http://localhost:3000](http://localhost:3000) in your browser.

5. Build for Production

npm run build
npm start

📖 Usage

Creating Your Fitness Plan

1. Fill Out Your Profile
   - Enter your name, age, gender, height, and weight
   - Select your fitness goal (weight loss, muscle gain, maintenance, flexibility)
   - Choose your fitness level (beginner, intermediate, advanced)
   - Select workout location (home, gym, outdoor)
   - Specify dietary preferences
   - Add any medical conditions (optional)

2. Generate Plan
   - Click "Generate Plan" and wait 10-30 seconds
   - The AI will create a customized plan just for you

3. Explore Your Plan
   - Workout Tab: View your weekly exercise schedule
   - Diet Tab: See meal plans for breakfast, lunch, dinner, and snacks
   - Tips Tab: Read personalized coaching advice

4. Interactive Features
   - 🔊 Voice: Click the speaker icon to hear your plan
   - 📥 PDF: Click download to export as PDF
   - 🖼️ Images: Click any exercise or meal to see professional photos
   - 🔄 New Plan: Generate a new plan anytime

📁 Project Structure

ai-fitness-coach/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate-plan/    # AI plan generation endpoint
│   │   │   ├── generate-image/   # Image fetching endpoint
│   │   │   └── tts/              # Text-to-speech endpoint
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Home page
│   ├── components/
│   │   ├── ui/                   # shadcn/ui components
│   │   ├── onboarding-form.tsx   # User input form
│   │   ├── plan-display.tsx      # Plan viewer with features
│   │   ├── image-modal.tsx       # Image display modal
│   │   └── mode-toggle.tsx       # Dark mode toggle
│   └── lib/
│       ├── generate-speech.ts    # TTS utility
│       └── utils.ts              # Helper functions
├── .env.local                    # Environment variables (create this)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md

🎯 Key Features Explained

AI Plan Generation
Uses Hugging Face's Zephyr-7b-beta model to generate:
- Structured workout schedules with specific exercises
- Balanced meal plans with food items
- Personalized coaching tips
- All based on your unique profile and goals

Voice Narration
- Primary: Eleven Labs API for natural, high-quality voice
- Fallback: Browser Web Speech API (works offline)
- Reads complete plan including workouts, diet, and tips

PDF Export
- Generates clean, professional PDFs
- Includes all workout days, meals, and tips
- Optimized layout for printing
- No external dependencies required

Image Fetching
- Searches Unsplash for exercise/food photos
- Falls back to generic fitness/food images
- Instant loading from CDN
- Download images for offline reference

🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments

- Hugging Face for AI model inference
- Eleven Labs for premium text-to-speech
- Unsplash for beautiful stock photography
- shadcn for the amazing UI components
- Vercel for Next.js framework

📧 Contact

For questions or feedback, please open an issue on GitHub.

Built with ❤️ using Next.js, AI, and modern web technologies
