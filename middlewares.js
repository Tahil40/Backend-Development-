/*
Express middleware functions have access to req, res, and next. Instead of running a middleware for every route in the app, you can mount it on a specific path prefix or path pattern inside 
app.use(path, callback). 
Type                         Pattern          Paths It Matches (Starts With)
Path                        '/abcd'           /abcd (and sub-paths like /abcd/123)   
Optional character (?)      '/abc?d'          /abcd, /abd (c is optional)   
One or more (+)             '/ab+cd'          /abcd, /abbcd, /abbbbbcd   
Wildcard (*)                '/ab*cd'          /abcd, /abxcd, /abFOOcd, /abbArcd

String patterns like /abc?d, /ab+cd, and /ab*cd work in Express 4.x according to the docs. In Express 5.x, the path parser was tightened, so use regular expressions like /^\/abc?d/

One of the most common uses of middleware (just like the popular morgan library) is logging incoming requests—attaching a timestamp (req.time = Date.now()) and printing req.method, req.hostname, req.path, and req.time before calling next()

Express executes middlewares and routes strictly from top to bottom. the logger is placed below app.get("/test") so when a user visits /test, res.send() ends the request immediately and the logger never runs. When a user visits /test/something or /abcd, it misses /test and falls through into the logger.

Middleware can act as a security gatekeeper before sensitive routes. Mounting a middleware on "/api" checks req.query.token before allowing the request to reach app.get("/api") only requests with ?token=giveaccess call next() and receive "data", while all other requests get "ACCESS DENIED!".

Instead of mounting authentication globally with app.use("/api", ...), we can store the middleware in a variable (const checkToken = (req, res, next) => { ... }) and pass it directly as an argument into specific routes: app.get("/api", checkToken, (req, res) => { ... }). Public routes like app.get("/") remain completely unaffected.
*/ 
const express = require("express"); 
const app = express();
const PORT = 8080; 

// Utility Logger Middleware — placed at the TOP to log ALL requests....
app.use((req, res, next) => {
    req.time = new Date(Date.now()).toString();//timestamp attached to request. 
    console.log(`Path: ${req.path} Hostname: ${req.hostname} Method: ${req.method} Time: ${req.time}`);
    next();
});

/*
Notice the return before next() below without return (or an else block), JavaScript keeps executing line 35 after next() finishes, attempting to send "ACCESS DENIED!" after "data" was already sent (which triggers the ERR_HTTP_HEADERS_SENT stack trace visible in the terminal.
GET http://localhost:8080/api → ACCESS DENIED!
GET http://localhost:8080/api?token=wrong → ACCESS DENIED!
GET http://localhost:8080/api?token=giveaccess → data
*/
app.use("/api", (req, res, next) => {
    const { token } = req.query;
    if(token==="give access"){
        return next(); //`return` prevents falling through to res.send below
    }; 
    res.status(401).send("Access Denied!");
});

// reusable middleware route....
const checkAccess = (req, res, next) => {
    const {token} = req.query; 
    if(token==="give acess"){
        return next(); 
    }; 
    res.status(401).send("Unauthorized"); 
};

// Path pattern: matches /abcd and /abd....
app.use("/abc?d", (req, res, next) => {
    console.log(`Route /abc?d Path: ${req.path}`);
    // res.send(req.path); 
    next(); //Hands control to the next matching middleware or route....
});

// Protected route: checkAccess runs first, then the final handler
app.use("/ab+cd", checkAccess, (req, res, next) => {
    console.log(`Route /ab+cd Path: ${req.path}`);
    next(); 
});

// Protected route: checkAccess runs first, then the final handler
app.use("/ab*cd", checkAccess,(req, res, next) => {
    console.log(`Route /ab*cd Path: ${req.path}`); 
    next();
});

// Runs for any path starting with /test (e.g., /test, /test/something)
app.use("/test", (req, res, next) => {
    console.log(`Route /test Path: ${req.path}`);
    next();
});

app.get("/test", (req,  res) => {
    res.send("The Server is Working....");
});

/*
A catch-all app.use((req, res) => { ... }) placed at the very bottom (after all valid routes) catches any request that didn't match a route.
Calling res.send("Page not found!") alone still sends HTTP status 200 OK, which misleads browsers and API clients. 
Chaining res.status(404).send("Page not found!") sends the proper 404 Not Found HTTP status code along with the message. 
*/
// 404 Fallback Middleware — MUST stay below all routes
app.use((req, res, next) => {
    res.status(404).send("Page Not Found");
});

app.listen(PORT, () => {
    console.log(`The Server is Running on PORT: ${PORT}`);
});