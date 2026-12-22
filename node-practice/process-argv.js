/*
Process provides information about and control over the current Node.js process. process.argv returns an array containing the command-line arguments passed when the Node.js process was launched.
*/
console.log("All Process Arguments: ", process.argv);

userName = process.argv[2] || "Guest";
port = process.argv[3] || 3000; 

console.log(`UserName: ${userName} is running on Port: ${port}`);