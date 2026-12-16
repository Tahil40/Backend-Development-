/*
Routing is the process of selecting a path for traffic in a network, or between or across multiple networks. In Express, instead of using app.use() to send the exact same response to every URL, we use app.get(path, callback), which routes HTTP GET requests to a specific path and executes your callback function (note that the Express API docs also list app.get(name) for reading app settings like app.set('title', 'My Site'), which is separate from routing).

An Express server can define separate routes for different paths (/test, /practice), a catch-all wildcard route (*) for paths that do not exist, and routes for different HTTP methods like app.post("/"), app.get("/get"), app.put("/put"), app.patch("/patch") etc.
*/
