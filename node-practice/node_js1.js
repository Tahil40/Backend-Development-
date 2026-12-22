/* 
Node.js is a JavaScript Runtime Environment used for server-side programming, and it is not a language, library, or framework. Unlike browsers (which have DOM and console JS), Node runs JS outside the browser and can interact with the file system. 
In a browser, document.getElementById(...) works, but reading local files directly isn't allowed like a server script. In Node.js, you can run a script that reads/writes files on your machine.
*/
const fs = require("fs"); 
const path = require("path"); 

const logPath = path.join(__dirname, "server.log");//combines the multiple path into single path, combines the current working directory __dirname with the server.log....
// first argument is path name and second argument is the data....
fs.writeFileSync(logPath, `server starts at ${new Date().toISOString()}`);

console.log("Wrote File at: ", logPath);
// first argument is path name and second argument is the format.... 
const data = fs.readFileSync(logPath, "utf-8"); 
console.log("Server logs: ", data);