/*
Express middleware functions have access to req, res, and next. Instead of running a middleware for every route in the app, you can mount it on a specific path prefix or path pattern inside 
app.use(path, callback). 
Type                         Pattern          Paths It Matches (Starts With)
Path                        '/abcd'           /abcd (and sub-paths like /abcd/123)   
Optional character (?)      '/abc?d'          /abcd, /abd (c is optional)   
One or more (+)             '/ab+cd'          /abcd, /abbcd, /abbbbbcd   
Wildcard (*)                '/ab*cd'          /abcd, /abxcd, /abFOOcd, /abbArcd

String patterns like /abc?d, /ab+cd, and /ab*cd work in Express 4.x according to the docs. In Express 5.x, the path parser was tightened, so use regular expressions like /^\/abc?d/
*/ 
const express = require("express"); 
const app = express();
const PORT = 8080; 

// define middleware route.... 
app.use("/abc?d", (req, res, next) => {
    console.log(`Route /abc?d Path: ${req.path}`);
    // res.send(req.path); 
    next(); //move to next middleware route.... 
});

app.use("/ab+cd", (req, res, next) => {
    console.log(`Route /ab+cd Path: ${req.path}`);
    next(); 
});

app.use("/ab*cd", (req, res, next) => {
    console.log(`Route /ab*cd Path: ${req.path}`); 
    next();
});

app.get("/test", (req,  res) => {
    res.send("The Server is Working....");
});

app.listen(PORT, () => {
    console.log(`The Server is Running on PORT: ${PORT}`);
});