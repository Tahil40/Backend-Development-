/*
Express is a Node.js web application framework used for server-side programming. When a client (frontend) sends a request to a server (backend).
Express handles 4 core jobs:   
    Listen for incoming requests 
    Parse incoming request data 
    Match the request with the right route 
    Send back a suitable response
*/
const express = require("express"); 
const app = express(); 

const PORT = 8080; 

// Parse the incoming request. 
app.use(express.json()); 

// Match the request with the right route.
app.get("/test", (req, res) => {
    res.send("Response from the express server!");
}); 

// Listen for incoming requests. 
app.listen(PORT, () => {
    console.log(`The Server is Running on http://localhost:${PORT}`);
});