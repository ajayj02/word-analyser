# 🔑 How to Get Your Google AI API Key

This guide will walk you through getting a **free Google AI API key** to use with the Word Frequency Analyzer.

## 📋 Step-by-Step Instructions

### Step 1: Visit Google AI Studio

1. Open your web browser
2. Go to **[https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)**
3. You'll be directed to Google AI Studio's API key page

### Step 2: Sign In

1. Click **"Sign in"** in the top-right corner (if not already signed in)
2. Use your Google account credentials
3. If you don't have a Google account, click **"Create account"** and follow the prompts

### Step 3: Create API Key

1. Once signed in, you'll see the API key management page
2. Click the **"Get API key"** or **"Create API key"** button
3. You'll see two options:
   - **Create API key in new project** (recommended for beginners)
   - **Create API key in existing project** (if you already have a Google Cloud project)

4. Select **"Create API key in new project"**

### Step 4: Copy Your API Key

1. Google will generate your API key instantly
2. You'll see a dialog box with your new API key (it looks like: `AIzaSyXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxX`)
3. Click the **"Copy"** button to copy the key to your clipboard
4. ⚠️ **Important**: Keep this key secure and don't share it publicly

### Step 5: Use the API Key in the Application

1. Open the Word Frequency Analyzer application in your browser
2. Find the **"Google AI API Key"** input field
3. Paste your API key (Ctrl+V or Cmd+V)
4. The key will be automatically saved in your browser for future use

## ✅ You're Done!

You can now use all the AI-powered features:
- ✓ Grammar checking
- ✓ Word suggestions and synonyms
- ✓ Context-aware recommendations

## 📊 Free Tier Limits

Google's Gemini API free tier includes:
- **60 requests per minute**
- **1,500 requests per day**
- **1 million tokens per month**

This is more than enough for personal use and learning!

## 🔒 Security Tips

1. **Never commit your API key to GitHub** or other public repositories
2. **Don't share your API key** in screenshots or videos
3. **Regenerate your key** if you accidentally expose it
4. The application stores your key **locally in your browser only**

## 🔄 How to Regenerate or Delete Your API Key

If you need to regenerate or delete your key:

1. Go back to [Google AI Studio API Keys](https://aistudio.google.com/app/apikey)
2. Find your key in the list
3. Click the **three dots (⋮)** menu
4. Select:
   - **"Regenerate key"** to create a new key (old one will stop working)
   - **"Delete"** to remove the key completely

## ❓ Troubleshooting

### "Invalid API key" error
- Make sure you copied the entire key
- Check for extra spaces at the beginning or end
- Try generating a new key

### "Rate limit exceeded" error
- You've made too many requests in a short time
- Wait for 1 minute and try again
- Free tier allows 60 requests per minute

### API key not working
- Verify you're using the correct Google account
- Ensure the API key is from Google AI Studio (not Google Cloud Console)
- Try creating a new API key

### "Model not found" error
- The application uses the `gemini-1.5-flash` model
- This is the latest free-tier model from Google
- If you see this error, the model name may have been updated
- Check [Google AI documentation](https://ai.google.dev/models/gemini) for current model names

## 📚 Additional Resources

- [Google AI Studio Documentation](https://ai.google.dev/tutorials/get_started_web)
- [Gemini API Pricing](https://ai.google.dev/pricing)
- [Gemini API Quickstart](https://ai.google.dev/tutorials/quickstart)

## 💡 Tips

- You can create multiple API keys for different projects
- Each API key can be given a descriptive name
- Monitor your usage in Google AI Studio dashboard
- The free tier is perfect for learning and personal projects
- The app uses `gemini-1.5-flash` model (fast and efficient for free tier)

## 🤖 Available Models (Advanced)

The application currently uses **`gemini-1.5-flash`** which is:
- ✅ Free to use
- ✅ Fast response times
- ✅ Great for text analysis

Other available models (if you want to modify the code):
- **`gemini-1.5-flash`** - Fastest, free tier (currently used)
- **`gemini-1.5-pro`** - More capable, also free tier
- **`gemini-1.0-pro`** - Legacy model (deprecated, avoid using)

To change the model, edit line 2 in `script.js`:
```javascript
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
```

---

**Need Help?** If you encounter any issues, check the troubleshooting section above or refer to [Google's official documentation](https://ai.google.dev/).
