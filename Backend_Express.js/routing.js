/*
Routing is the process of selecting a path for traffic in a network, or between or across multiple networks. In Express, instead of using app.use() to send the exact same response to every URL, we use app.get(path, callback), which routes HTTP GET requests to a specific path and executes your callback function (note that the Express API docs also list app.get(name) for reading app settings like app.set('title', 'My Site'), which is separate from routing).

An Express server can define separate routes for different paths (/test, /practice), a catch-all wildcard route (*) for paths that do not exist, and routes for different HTTP methods like app.post("/"), app.get("/get"), app.put("/put"), app.patch("/patch") etc.

Hardcoding a separate route for millions of Instagram or GitHub accounts is impossible. Path parameters use a colon (:) inside the route path (like /ig/:username or /:username/:id) to act as variables, and Express stores the matched values inside the req.params object.

Multiple Path Parameters -> /:username/:id

/:username/:id has two segments, while /search has one segment, so they don't collide. However, if you ever define a single-segment dynamic route like /:username, always place static routes like /search above /:username so /search doesn't get treated as a username.

Query strings pass extra key–value data at the end of a URL starting with ? and separated by & (commonly used for search and filtering), express automatically parses them into the req.query object.
GET http://localhost:8080/search?q=apple   { q: 'apple' }  
GET http://localhost:8080/search?q="apple"   { q: '"apple"' } (quotes become part of the string value!)  
GET http://localhost:8080/search?q=apple&color=green   { q: 'apple', color: 'green' }   

Rather than printing search results for query: undefined when someone visits /search without a ?q=... parameter, destructure { q } from req.query and check if (!q) first to return an early response.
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

// query route.... 
app.get("/search", (req, res) => {
    console.log(req.query); // Inspect incoming key-value pairs in terminal
    const {name, id} = req.query; 

    if(!name){
        res.send("<h1>Nothing Found</h1>");
    }

    const html_code = `<h1>The user's name: ${name}</h1> `; 
    if(id){
        html_code += `<p>with the ID: ${id}</p>`; 
    }

    res.send(html_code);

    res.send("Search completed");
});

app.get("*", (req, res) => {
    const code = "<h1>The Page Not Found</h1>\b<h2>404</h2>";
    res.send(code);
});

app.listen(port, () => {
    console.log(`The Server is Listening on http://localhost:${port}`); 
});