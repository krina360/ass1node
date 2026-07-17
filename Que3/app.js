const readline = require("readline");
const chatbot = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Domain Specific Chatbot ===");
console.log("Type: hello, course, fees, bye");

function chat() {

    rl.question("You: ", (message) => {

        const reply = chatbot(message);
        console.log("Bot:", reply);

        if (message.toLowerCase() === "bye") {
            rl.close();
        } else {
            chat();
        }

    });

}

chat();