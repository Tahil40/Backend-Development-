/*
Routing is the process of selecting a path for traffic in a network, or between or across multiple networks. In Express, instead of using app.use() to send the exact same response to every URL, we use app.get(path, callback), which routes HTTP GET requests to a specific path and executes your callback function (note that the Express API docs also list app.get(name) for reading app settings like app.set('title', 'My Site'), which is separate from routing).

An Express server can define separate routes for different paths (/test, /practice), a catch-all wildcard route (*) for paths that do not exist, and routes for different HTTP methods like app.post("/"), app.get("/get"), app.put("/put"), app.patch("/patch") etc.
*/
const express = require("express"); 
const app = express();
const port = 5000; 

// parses every incoming request.... 
app.use(express.json()); 

app.get("/", (req, res) => {
    res.send("Hello Client");
});

app.get("/test", (req, res) => {
    res.send("The Server is Working....");
});

app.get("/get-users-credentials", (req, res) => {
    res.send({
        email: "tahil@gmail.com",
        password: "tahil" 
    });
});

app.get("*", (req, res) => {
    const code = "<h1>The Page Not Found</h1>\b<h2>404</h2>";
    res.send(code);
});

app.listen(port, () => {
    console.log(`The Server is Listening on http://localhost:${port}`); 
});