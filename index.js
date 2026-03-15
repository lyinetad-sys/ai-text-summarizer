#!/usr/bin/env node

/**
 * AI Text Summarizer
 * A simple CLI tool to summarize text using OpenAI API
 */

const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function summarizeText(text, maxLength = 150) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant that summarizes text. Provide a concise summary in ${maxLength} characters or less.`,
        },
        {
          role: 'user',
          content: `Please summarize the following text:\n\n${text}`,
        },
      ],
      max_tokens: 150,
      temperature: 0.5,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error summarizing text:', error.message);
    return null;
  }
}

// CLI interface
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
AI Text Summarizer

Usage:
  node index.js "Your text to summarize"
  
Environment:
  OPENAI_API_KEY - Your OpenAI API key

Example:
  OPENAI_API_KEY=sk-xxx node index.js "Long text here..."
`);
    return;
  }

  const text = args.join(' ');
  console.log('📝 Summarizing...\n');
  
  const summary = await summarizeText(text);
  
  if (summary) {
    console.log('✅ Summary:');
    console.log(summary);
  }
}

main();
