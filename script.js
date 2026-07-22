// DOM Elements
const sentenceInput = document.getElementById('sentence');
const targetWordInput = document.getElementById('targetWord');
const apiKeyInput = document.getElementById('apiKey');
const analyzeBtn = document.getElementById('analyzeBtn');
const grammarBtn = document.getElementById('grammarBtn');
const suggestBtn = document.getElementById('suggestBtn');

const frequencyContent = document.getElementById('frequencyContent');
const grammarContent = document.getElementById('grammarContent');
const suggestionsContent = document.getElementById('suggestionsContent');
const wordCloudContent = document.getElementById('wordCloudContent');

// Google Gemini API Configuration
// Using gemini-1.5-flash (free tier, fast responses)
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent';

// Utility function to get API key
function getApiKey() {
    const key = apiKeyInput.value.trim();
    if (!key) {
        showError(grammarContent, 'Please enter your Google AI API key to use AI features.');
        return null;
    }
    return key;
}

// Utility function to show loading state
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div> <span style="margin-left: 10px;">Processing...</span>';
}

// Utility function to show error
function showError(element, message) {
    element.innerHTML = `<div class="error-message">${message}</div>`;
}

// Utility function to show success
function showSuccess(element, message) {
    element.innerHTML = `<div class="success-message">${message}</div>`;
}

// Word Frequency Analysis (No API needed)
function analyzeWordFrequency() {
    const sentence = sentenceInput.value.trim();
    const targetWord = targetWordInput.value.trim().toLowerCase();
    
    if (!sentence) {
        showError(frequencyContent, 'Please enter a sentence to analyze.');
        return;
    }

    if (!targetWord) {
        showError(frequencyContent, 'Please enter a word to analyze.');
        return;
    }

    // Clean and split the sentence
    const words = sentence.toLowerCase()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
        .split(/\s+/);

    // Count the target word
    const frequency = words.filter(word => word === targetWord).length;
    const totalWords = words.length;
    const percentage = ((frequency / totalWords) * 100).toFixed(2);

    // Display results
    frequencyContent.innerHTML = `
        <div class="frequency-display">
            <div style="font-size: 0.6em; color: #666;">Frequency Count</div>
            <div>${frequency} ${frequency === 1 ? 'occurrence' : 'occurrences'}</div>
        </div>
        <div style="text-align: center; margin-top: 10px;">
            <strong>Word:</strong> "${targetWord}"<br>
            <strong>Total Words:</strong> ${totalWords}<br>
            <strong>Percentage:</strong> ${percentage}%
        </div>
    `;

    // Also update the word cloud with all words
    displayWordCloud(words);
}

// Display frequency of all words
function displayWordCloud(words) {
    const wordCount = {};
    
    words.forEach((word) => {
        if (word.length > 0) {
            wordCount[word] = (wordCount[word] || 0) + 1;
        }
    });
// {
//     "I": 0,
//     "you": 0,
//     "he": 0,
//     "she": 0,
// }
    // Sort by frequency
    const sortedWords = Object.entries(wordCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10); // Top 10 words

    if (sortedWords.length === 0) {
        wordCloudContent.innerHTML = '<p class="placeholder">No words found.</p>';
        return;
    }

    const maxCount = sortedWords[0][1];
    
    const html = '<div class="word-list">' + 
        sortedWords.map(([word, count]) => {
            const width = (count / maxCount) * 100;
            return `
                <div class="word-item">
                    <div style="flex: 1;">
                        <strong>${word}</strong>
                        <div class="word-bar" style="width: ${width}%; margin-top: 5px;"></div>
                    </div>
                    <div style="margin-left: 15px; font-weight: bold; color: #667eea;">
                        ${count}
                    </div>
                </div>
            `;
        }).join('') +
        '</div>';

    wordCloudContent.innerHTML = html;
}

// Grammar Check using Google Gemini API
async function checkGrammar() {
    const sentence = sentenceInput.value.trim();
    const apiKey = getApiKey();

    if (!sentence) {
        showError(grammarContent, 'Please enter a sentence to check.');
        return;
    }

    if (!apiKey) {
        return;
    }

    showLoading(grammarContent);
    grammarBtn.disabled = true;

    try {
        const prompt = `Analyze this sentence for grammar mistakes and provide corrections. If there are mistakes, explain them clearly. If the sentence is correct, say so. Sentence: "${sentence}"`;
        console.log(prompt);
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            if (response.status === 400) {
                throw new Error('Invalid API key. Please check your Google AI API key.');
            }
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            const result = data.candidates[0].content.parts[0].text;
            grammarContent.innerHTML = `
                <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                    <strong>Original:</strong><br>
                    <p style="margin-top: 8px;">${sentence}</p>
                </div>
                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                    <strong>AI Analysis:</strong><br>
                    <p style="margin-top: 8px; white-space: pre-wrap;">${result}</p>
                </div>
            `;
        } else {
            showError(grammarContent, 'No grammar suggestions available. Please try again.');
        }
    } catch (error) {
        showError(grammarContent, `Error: ${error.message}`);
    } finally {
        grammarBtn.disabled = false;
    }
}

// Get Word Suggestions using Google Gemini API
async function getSuggestions() {
    const targetWord = targetWordInput.value.trim();
    const sentence = sentenceInput.value.trim();
    const apiKey = getApiKey();

    if (!targetWord) {
        showError(suggestionsContent, 'Please enter a word to get suggestions for.');
        return;
    }

    if (!apiKey) {
        return;
    }

    showLoading(suggestionsContent);
    suggestBtn.disabled = true;

    try {
        const context = sentence ? `in the context: "${sentence}"` : 'for general usage';
        const prompt = `Provide 5-7 alternative words or synonyms for "${targetWord}" ${context}. List them clearly with brief explanations of when to use each one.`;
        
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            if (response.status === 400) {
                throw new Error('Invalid API key. Please check your Google AI API key.');
            }
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            const suggestions = data.candidates[0].content.parts[0].text;
            suggestionsContent.innerHTML = `
                <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                    <strong>Word:</strong> "${targetWord}"
                    ${sentence ? `<br><strong>Context:</strong> "${sentence}"` : ''}
                </div>
                <div class="suggestion-item">
                    <strong>💡 AI Suggestions:</strong><br>
                    <p style="margin-top: 8px; white-space: pre-wrap;">${suggestions}</p>
                </div>
                <div style="margin-top: 15px; padding: 10px; background: #fff3cd; border-radius: 6px; font-size: 0.9em;">
                    <strong>Tip:</strong> Consider the context and tone when choosing alternatives.
                </div>
            `;
        } else {
            showError(suggestionsContent, 'Could not generate suggestions. Please try again.');
        }
    } catch (error) {
        showError(suggestionsContent, `Error: ${error.message}`);
    } finally {
        suggestBtn.disabled = false;
    }
}

// Event Listeners
analyzeBtn.addEventListener('click', analyzeWordFrequency);
grammarBtn.addEventListener('click', checkGrammar);
suggestBtn.addEventListener('click', getSuggestions);

// Allow Enter key to trigger analysis
targetWordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        analyzeWordFrequency();
    }
});

// Auto-save API key to localStorage
apiKeyInput.addEventListener('change', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('google_ai_api_key', key);
    }
});

// Load saved API key on page load
window.addEventListener('load', () => {
    const savedKey = localStorage.getItem('google_ai_api_key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
    }
});
