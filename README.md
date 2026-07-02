# 🤖 AI-Powered Word Frequency Analyzer

A modern web application that analyzes word frequency in sentences and provides AI-powered grammar checking and word suggestions.

## ✨ Features

- **Word Frequency Analysis**: Count how many times a specific word appears in your sentence
- **All Words Frequency**: View a visual breakdown of the top 10 most frequent words
- **AI Grammar Check**: Get AI-powered grammar suggestions and corrections
- **Word Suggestions**: Receive alternative word recommendations using AI
- **Beautiful UI**: Modern, responsive design with gradient themes
- **Free AI Integration**: Uses Google's Gemini AI free tier

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A Google AI API key (free) - Get it from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Enter your Google AI API key (it will be saved locally for future use)

### How to Get a Free Google AI API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Get API key"** or **"Create API key"**
4. Select **"Create API key in new project"** (or use an existing project)
5. Copy the generated API key
6. Paste it in the application's API key field
7. The key will be saved locally in your browser for future use

**Note**: Google's Gemini API offers a generous free tier with 60 requests per minute.

## 📖 Usage

### Basic Word Frequency Analysis

1. Enter your sentence in the text area
2. Type the word you want to analyze
3. Click "Analyze Frequency"
4. View the results showing:
   - Number of occurrences
   - Total word count
   - Percentage distribution
   - Top 10 words frequency chart

### AI Grammar Check

1. Enter your sentence
2. Enter your Google AI API key
3. Click "Check Grammar"
4. Review AI-powered grammar suggestions

### Word Suggestions

1. Enter a sentence (optional, for context)
2. Enter the word you want alternatives for
3. Enter your Google AI API key
4. Click "Get Word Suggestions"
5. Review AI-generated synonyms and alternatives

## 🛠️ Technologies Used

- **HTML5**: Structure and markup
- **CSS3**: Styling with modern gradients and animations
- **JavaScript (ES6+)**: Core functionality and API integration
- **Fetch API**: HTTP requests to Google AI
- **Google Gemini AI**: AI-powered text processing
  - Model: `gemini-1.5-flash` (optimized for speed and free tier)

## 📁 File Structure

```
word-freq-analyser/
│
├── index.html          # Main HTML file
├── styles.css          # Styling and design
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 🎨 Features Breakdown

### Frequency Analysis
- Case-insensitive word matching
- Removes punctuation for accurate counting
- Displays percentage and occurrence count
- Visual representation of top words

### AI Features
- Grammar mistake detection
- Sentence correction suggestions
- Context-aware word alternatives
- Synonym recommendations

## 🔒 Privacy & Security

- API keys are stored locally in your browser (localStorage)
- No data is sent to any server except Google AI API
- All processing happens client-side
- Your API key is never shared or exposed

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📝 Example Use Cases

1. **Content Writing**: Check grammar and find better word alternatives
2. **Academic Writing**: Analyze word repetition and improve vocabulary
3. **SEO Optimization**: Count keyword frequency in content
4. **Language Learning**: Explore synonyms and grammar corrections
5. **Copywriting**: Enhance text quality with AI suggestions

## ⚠️ Known Limitations

- Google AI free tier has rate limits (60 requests per minute)
- Requires internet connection for AI features
- AI suggestions depend on model availability
- Grammar checking works best with English sentences

## 🔧 Troubleshooting

**"Invalid API key" error:**
- Verify your API key is correct from Google AI Studio
- Make sure you copied the complete API key
- Try generating a new API key

**"Model not found" error:**
- The app uses `gemini-1.5-flash` (the latest free-tier model)
- If you see this error, check that your API key is active
- Ensure you're using an API key from Google AI Studio, not Google Cloud Console

**No AI results appearing:**
- Check browser console for errors
- Ensure you have an active internet connection
- Verify the API key is entered correctly
- Check if you've exceeded the rate limit (wait a minute and retry)

## 🚀 Future Enhancements

- [ ] Support for multiple languages
- [ ] Export results as PDF/Text
- [ ] Dark mode theme
- [ ] More AI models for comparison
- [ ] Sentiment analysis
- [ ] Reading difficulty score

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Happy Analyzing! 🎉**
