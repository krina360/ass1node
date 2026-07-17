function getResponse(message) {

    message = message.toLowerCase();

    if (message === "hello") {
        return "Hi! How can I help you?";
    }
    else if (message === "bye") {
        return "Goodbye!";
    }
    else if (message === "course") {
        return "This course is Node.js.";
    }
    else if (message === "fees") {
        return "The course fee is Rs. 5000.";
    }
    else {
        return "Sorry, I don't understand.";
    }
}

module.exports = getResponse;