/*
Express is a Node.js web application framework used for server-side programming. When a client (frontend) sends a request to a server (backend).
Express handles 4 core jobs:   
    Listen for incoming requests 
    Parse incoming request data 
    Match the request with the right route 
    Send back a suitable response

import Express with require("express"), create an app instance by calling express(), choose a port (such as 8080), and start the server with app. listen(port, callback). Ports are the logical endpoints of a network connection used to exchange information between a web server and a web client. 
Think of the computer (localhost) as an apartment building and the port (8080, 3000, 5000) as the specific apartment door where the Express app receives traffic.

app.use((req, res) => { ... }) runs for every incoming request—regardless of whether it is GET, POST, /, or /anything.

Raw HTTP requests are text-based, Express automatically parses that text into a JavaScript request object (req) and provides a response object (res). res.send() can send different formats—including plain text, a JavaScript object (which Express automatically converts to JSON, such as { name: "apple", color: "red" }), or an HTML string (which the browser renders as a webpage, such as <h1>Fruits</h1><ul>...). 
*/
const express = require("express"); 
const app = express(); 

const PORT = 8080; 

// Parse the incoming request. 
app.use(express.json()); 

// Match the request with the right route.
app.get("/test", (req, res) => {
    // send back a suitable response. 
    res.send("Response from the express server!");
}); 

app.use((req, res) => {
    console.log(`New Incoming Request Method: ${req.method}, URL: ${req.url}`);
    // Note: Without res.send(), the browser will keep waiting until it time out because no response was sent back. 
    
    // Express automatically sets Content-Type: application/json
    // res.send({
    //     status: 200, 
    //     message: "OK"
    // });

    // Express automatically sets Content-Type: text/html
    let code = "<h1>Fruits</h1> <ul><li>apple</li><li>orange</li></ul>";
    res.send(code);
});

// Listen for incoming requests. 
app.listen(PORT, () => {
    console.log(`The Server is Running on http://localhost:${PORT}`);
});