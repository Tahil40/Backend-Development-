/*
GET is used to retrieve a response; any data is sent in query strings, which are limited in length, restricted to string data, and visible in the URL.
POST is used to submit data (for creating, writing, or updating); data is sent inside the request body, which supports any type of data and keeps sensitive values like passwords out of the URL.
Express does not parse POST request bodies by default — you must enable express.urlencoded() (for HTML forms) and express.json() (for JSON APIs).
<<<<<<< HEAD
*/

=======

express.urlencoded({extended : true}) 
extended: true	-> Supported (qs extended syntax)	{ user: { name: 'Aarav' } }	Forms with grouped fields or arrays.
extended: false -> Flat key-value pairs only	{ 'user[name]': 'Aarav' }	Simple login or contact forms. 

Every backend database app revolves around CRUD (Create, Read, Update, Delete), which maps directly to HTTP methods....
GET — retrieves resources.
POST — submits new data to the server.
PUT — updates existing data (replaces the entire resource object).
PATCH — updates existing data partially (e.g., changing only email inside { id, name, email, phone }).
DELETE — removes data.

res.redirect([status,] path) instructs the browser to navigate to a different URL by sending a Location header. If status is omitted, Express defaults to HTTP 302 ("Found"); we can also specify a status like 301 (Moved Permanently), a relative path ('/foo/bar', '../login'), or an external URL ('[http://google.com](http://google.com)').
After submitting a form via POST /posts, redirecting back to GET /posts prevents duplicate submissions if the user refreshes the page.
res.redirect("/posts"); //default status code is 302 means Found. 
res.redirect(301, "/posts"); //301 means moved permanently from old url to new url. 
res.redirect("https://expressjs.com"); //redirect to external url. 
res.redirect() used in the place of res.send(), we cannot use both in the same api route.
*/
const express = require("express"); 
const app = express(); 
const PORT = 5000; 

// Built-in middlewares to parse POST request bodies....
app.use(express.json()); //parse json payloads
app.use(express.urlencoded({extended: true})); //parse html forms data

// create dummy data for testing.... 
const user = {
    id: "A1", 
    name: "rahul", 
    email: "rahul@gmail.com", 
    phone: "9685745210", 
}; 

// GET: Data arrives in req.query (visible in URL: /register?user=rahul&password=123)....
app.get("/register", (req, res) => {
    const { user } = req.query; 
    res.send(`Get request response: Welcome ${user}`);
});

//POST: Data arrives securely inside req.body (not visible in URL).... 
app.post("/register-user", (req, res) => {
    const { email, password } = req.body; 
    res.send(`Post request response: Welcome User ${email} (password length: ${password.length})`);
});

// PUT: Expects the full replacement object.... 
app.put("/user-update", (req, res) => {
    const data = {...req.body};
    const updated_object = { id: user.id, data };
    user = updated_object;//overwrite all user fields.... 
    res.send(user);
});

// PATCH: Updates only the specific field sent (e.g., { "email": "new@example.com" })
app.patch("/specific-update", (req, res) => {
    if(req.body.email){
        user.email = req.body.email; 
    }; 
    res.send(user);
});

app.listen(PORT, () => {
    console.log(`The Server is Running on https://localhost:${PORT}`);
});
>>>>>>> origin/Backend-Express.js
