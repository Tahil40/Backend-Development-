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

// Path pattern: matches /abcd and /abd....
app.use("/abc?d", (req, res, next) => {
    console.log(`Route /abc?d Path: ${req.path}`);
    // res.send(req.path); 
    next(); //Hands control to the next matching middleware or route....
});

app.use("/ab+cd", (req, res, next) => {
    console.log(`Route /ab+cd Path: ${req.path}`);
    next(); 
});

app.use("/ab*cd", (req, res, next) => {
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

app.listen(PORT, () => {
    console.log(`The Server is Running on PORT: ${PORT}`);
});