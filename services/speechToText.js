const path = require("path");

// Temporary Speech-to-Text Service
// Later replace this with OpenAI Whisper API

async function convertVoiceToText(filename) {

    if (!filename) {
        return "";
    }

    console.log("Voice File :", filename);

    // Dummy response
    return "Voice complaint received.";

}

module.exports = {
    convertVoiceToText
};