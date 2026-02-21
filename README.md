# 🚀 AI Resume Architect

An advanced, AI-powered resume builder designed to help you create professional, ATS-optimized resumes in minutes. Built with **React**, **TypeScript**, and **Google Gemini AI**.

## ✨ Key Features

### 📝 Interactive Resume Builder
*   **Real-time Editing**: Seamlessly edit your Personal Info, Summary, Experience, Education, Skills, Projects, and Certifications.
*   **Live Preview**: Instantly see your changes reflected in a beautifully rendered resume.
*   **Data Management**: Save your progress as a JSON file and reload it anytime.

### 🎨 Premium Templates
Choose from 8 professionally designed templates to match your style and industry:
*   **Classic**: Timeless and professional.
*   **Modern**: Clean lines and contemporary fonts.
*   **Onyx**: Bold and impactful.
*   **Technical**: Optimized for developers and engineers.
*   **Executive**: Sophisticated layout for senior roles.
*   **Coral**: Vibrant and creative.
*   **Chronological**: Traditional timeline focus.
*   **Compact**: Information-dense for experienced professionals.

### 🤖 AI-Powered ATS Analysis
Leverage the power of **Google Gemini** (1.5 Pro, 1.5 Flash, 2.0 Flash) to beat the bots:
*   **Smart Scoring**: Get an ATS compatibility score (0-100).
*   **Critical Issues**: Identify red flags that might get your resume rejected.
*   **Smart Suggestions**: Receive actionable advice to improve impact and readability.
*   **Missing Keywords**: Discover high-value industry keywords missing from your resume.
*   **Robust Fallback System**: Our intelligent AI service automatically tries multiple models to ensure you always get a response, even if one model is busy or unavailable.

### 📤 Export & Sharing
*   **PDF Download**: Generate high-quality, print-ready PDFs with a single click.
*   **JSON Export**: Backup your resume data locally.

## 🛠️ Tech Stack

*   **Frontend Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **AI Engine**: [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai)
*   **PDF Generation**: [react-to-print](https://www.npmjs.com/package/react-to-print)
*   **Icons**: [Heroicons](https://heroicons.com/)

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm or yarn

### Installation

1.  **Clone the repository** (or unzip the project):
    ```bash
    git clone <repository-url>
    cd resume-architect
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    *   Create a `.env` file in the root directory.
    *   Add your Google Gemini API key:
        ```env
        VITE_GEMINI_API_KEY=your_actual_api_key_here
        ```
    *   *Note: You can get a free API key from [Google AI Studio](https://aistudio.google.com/).*

4.  **Run the Development Server**:
    ```bash
    npm run dev
    ```

5.  **Open in Browser**:
    Visit `http://localhost:5173` (or the URL shown in your terminal).

## 💡 How to Use

1.  **Fill in your details**: Use the editor panel on the left to input your information.
2.  **Choose a Template**: Use the dropdown menu in the preview panel to switch between templates.
3.  **Check ATS Score**: Click the "Check ATS Score" button. The AI will analyze your resume and provide a detailed report.
4.  **Save**: Click "Save JSON" to backup your data.
5.  **Download**: Click "Download PDF" when you are ready to apply!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
