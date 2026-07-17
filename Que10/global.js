// Using global objects in Node.js

// 1. __dirname - gives current directory path
console.log("Current Directory:", __dirname);

// 2. __filename - gives current file path
console.log("Current File:", __filename);

// 3. console - global object
console.log("Hello from Node.js");

// 4. setTimeout - global function
setTimeout(() => {
    console.log("This message appears after 2 seconds");
}, 2000);


// Reading command line arguments
console.log("Command Line Arguments:");

console.log(process.argv);

// Printing user arguments
console.log("Your Name:", process.argv[2]);
console.log("Your Age:", process.argv[3]);