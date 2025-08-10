# 🤖 TinyLlama Frontend Debugger

An AI-powered frontend debugging tool that uses local Ollama models to provide real-time code suggestions and fixes.

## ✨ Features

- **Multiple AI Models**: Switch between TinyLlama and DeepSeek R1 models
- **Real-time Streaming**: See AI responses as they generate
- **Local AI Processing**: No internet required, runs on your machine
- **Dynamic Model Detection**: Automatically finds available Ollama models
- **Error Handling**: Clear error messages and validation
- **Responsive Design**: Works on desktop and mobile

## 🚀 Live Demo

[View Live Demo](https://your-username.github.io/tinyllama-frontend-debugger)

## 🛠️ Tech Stack

- **Frontend**: React.js with Hooks
- **AI Backend**: Ollama with local models
- **API**: Server-Sent Events (SSE) for streaming
- **Styling**: Inline CSS
- **Deployment**: GitHub Pages

## 📋 Prerequisites

Before running this application, you need:

1. **Node.js** (v14 or higher)
2. **Ollama** installed on your system
3. **AI Models** loaded in Ollama:
   - `tinyllama`
   - `deepseek-r1:1.5b`

## 🏃‍♂️ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/tinyllama-frontend-debugger.git
cd tinyllama-frontend-debugger
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Ollama (in a separate terminal)
```bash
ollama serve
```

### 4. Load AI Models
```bash
ollama pull tinyllama
ollama pull deepseek-r1:1.5b
```

### 5. Start the Development Server
```bash
npm start
```

### 6. Open in Browser
Navigate to `http://localhost:3000`

## 🎯 How to Use

1. **Select AI Model**: Choose between TinyLlama (fast) or DeepSeek R1 (detailed)
2. **Enter Code/Error**: Paste your frontend code or error message
3. **Get Suggestions**: Click "Get Fix Suggestion" for AI-powered help
4. **Compare Models**: Try the same problem with different models

## 📝 Example Usage

### CSS Centering Problem
```css
.container {
  /* How to center this div both horizontally and vertically? */
  width: 300px;
  height: 200px;
  background: blue;
}
```

### JavaScript Error
```javascript
// TypeError: Cannot read property 'map' of undefined
const items = data.items.map(item => item.name);
```

## 🔧 Troubleshooting

### Ollama Connection Issues
- Ensure Ollama is running: `ollama serve`
- Check available models: `ollama list`
- Verify port 11434 is accessible

### React Development Issues
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Ollama](https://ollama.ai/) for local AI model hosting
- [TinyLlama](https://github.com/jzhang38/TinyLlama) for the lightweight model
- [DeepSeek](https://github.com/deepseek-ai) for the advanced model
- [React](https://reactjs.org/) for the frontend framework

## 📞 Support

If you encounter any issues or have questions:
- Open an issue on GitHub
- Check the troubleshooting section above
- Ensure all prerequisites are met

---

**Made with ❤️ for the developer community**
