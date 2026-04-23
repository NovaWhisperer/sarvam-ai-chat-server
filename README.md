# Sarvam AI Chat Server

This project is a Node.js backend that enables real-time AI-powered chat using [Socket.IO](https://socket.io/) and [Sarvam AI](https://sarvam.ai/). It is designed to be used with Postman as the frontend for sending and receiving messages.

## Features
- Real-time chat communication using Socket.IO
- AI responses powered by Sarvam AI (via the `sarvamai` SDK)
- Simple Express server setup
- Environment variable support with `dotenv`

## Project Structure
```
├── server.js                # Main server entry point
├── src/
│   ├── app.js              # Express app setup
│   └── services/
│       └── ai.service.js   # Sarvam AI integration
├── package.json            # Project metadata and dependencies
├── .gitignore
├── sheet.md                # Socket.IO usage notes
```

## How It Works
1. The server runs an Express app and attaches a Socket.IO server.
2. Clients (such as Postman) connect via Socket.IO and send messages using the `ai-message` event.
3. Each message is added to a chat history and sent to Sarvam AI for a response.
4. The AI's response is sent back to the client in real-time via the `ai-message-response` event.

## Setup & Usage

### Prerequisites
- Node.js (v16 or later recommended)
- A Sarvam AI API key

### Installation
1. Clone the repository and navigate to the project folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your Sarvam AI API key:
   ```env
   SARVAM_API_KEY=your_sarvam_api_key_here
   ```
4. Start the server:
   ```bash
   node server.js
   ```

### Using Postman as Frontend
- Use Postman to connect to your server via Socket.IO (WebSocket).
- Emit an `ai-message` event with your message payload.
- Listen for the `ai-message-response` event for the AI's reply.

## Dependencies
- express
- socket.io
- dotenv
- sarvamai

## License

This project is licensed under the [ISC License](LICENSE). See the LICENSE file for details.
