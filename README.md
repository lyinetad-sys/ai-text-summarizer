# AI Text Summarizer

A simple CLI tool to summarize text using OpenAI's GPT model.

## Features

- 🚀 Fast text summarization
- 📝 Customizable summary length
- 🔑 Easy to use CLI interface
- 💰 Free tier available

## Installation

```bash
# Clone the repository
git clone https://github.com/lyinetad-sys/ai-text-summarizer.git

# Install dependencies
npm install

# Set your OpenAI API key
export OPENAI_API_KEY="your-api-key"
```

## Usage

```bash
# Summarize text
node index.js "Your long text here that needs to be summarized..."

# Example
node index.js "Artificial intelligence (AI) is intelligence demonstrated by machines, in contrast to the natural intelligence displayed by humans and animals. Leading AI textbooks define the field as the study of intelligent agents: any device that perceives its environment and takes actions that maximize its chance of successfully achieving its goals."
```

## Output

```
📝 Summarizing...

✅ Summary:
AI is machine intelligence that perceives environments and acts to achieve goals, contrasting with human/animal natural intelligence.
```

## Pricing

This tool is **free to use** with your own OpenAI API key.

- OpenAI GPT-3.5: ~$0.002 per 1K tokens
- Average cost per summary: $0.001-0.005

## License

MIT
