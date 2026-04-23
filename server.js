const app = require("./src/app")
const { createServer } = require("http");
const { Server } = require("socket.io");
const { generateResponse } = require("./src/services/ai.service") 
const httpServer = createServer(app)
const io = new Server(httpServer);

const chatHistory = []

io.on("connection", (socket) => {
    console.log("User connected")

    socket.on("disconnect", () => {
        console.log("User Disconnected")
    })

    socket.on('ai-message', async (data) => {
        console.log("Ai message received:", data);

        try {
            chatHistory.push({
                role: "user",
                content: data          
            });

            const aiResponse = await generateResponse(chatHistory); 

            chatHistory.push({
                role: "assistant",     
                content: aiResponse
            });

            socket.emit("ai-message-response", aiResponse);
        } catch (err) {
            console.error("AI error:", err);
            socket.emit("ai-error", { message: "AI response failed" });
        }
    });
});

httpServer.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})