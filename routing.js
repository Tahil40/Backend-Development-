/*
Routing is the process of selecting a path for traffic in a network, or between or across multiple networks. In Express, instead of using app.use() to send the exact same response to every URL, we use app.get(path, callback), which routes HTTP GET requests to a specific path and executes your callback function (note that the Express API docs also list app.get(name) for reading app settings like app.set('title', 'My Site'), which is separate from routing).

An Express server can define separate routes for different paths (/test, /practice), a catch-all wildcard route (*) for paths that do not exist, and routes for different HTTP methods like app.post("/"), app.get("/get"), app.put("/put"), app.patch("/patch") etc.

Hardcoding a separate route for millions of Instagram or GitHub accounts is impossible. Path parameters use a colon (:) inside the route path (like /ig/:username or /:username/:id) to act as variables, and Express stores the matched values inside the req.params object.

Multiple Path Parameters -> /:username/:id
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

// path parameters.... 
app.get("/get-usersname/:username", (req, res) => {
    const {username} = req.params; 
    res.send(`The username is: ${username}`);
});

// multiple path parameters.... 
app.get("/get/:id/:username", (req, res) => {
    const {username, id} = req.params;
    console.log(req.params);
    const html_code  = `<h1>The UserName: ${username} with ID: ${id}</h1>`; 
    res.send(html_code);
});

app.get("*", (req, res) => {
    const code = "<h1>The Page Not Found</h1>\b<h2>404</h2>";
    res.send(code);
});

app.listen(port, () => {
    console.log(`The Server is Listening on http://localhost:${port}`); 
});