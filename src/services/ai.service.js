const { SarvamAIClient } = require("sarvamai");

const client = new SarvamAIClient({
    apiSubscriptionKey: process.env.SARVAM_API_KEY
});

async function generateResponse(messages) {
    const response = await client.chat.completions({
        model: "sarvam-m", 
        messages: messages
    });

    return response.choices[0].message.content;
}

module.exports = { generateResponse };