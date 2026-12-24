/*
In a full-stack server-rendered app, the request flows in a loop: Client -> sends req to Express Server -> queries DB (e.g., SELECT count(*) FROM user) -> receives result (e.g., 103) -> renders an EJS template (home.ejs) with that data and sends HTML back to the Client.

In Node.js, throwing an error inside an asynchronous callback like connection.query(q, (err, result) => { if (err) throw err; }) is not caught by an outer synchronous try/catch block. Handling if (err) directly inside the callback—or using mysql2/promise with async/await—keeps the server from crashing.

GET /user/:id/edit — Extracts id from req.params, fetches that user from the user table, and renders edit.ejs with a form asking for the new username and password.
PATCH /user/:id — Checks whether the submitted password matches the user's stored password; if it matches, updates the username or password or both in the database.

HTML <form> tags only support GET and POST, Express apps commonly use method-override (npm install method-override) to send PATCH requests from a form.
*/
const express = require("express"); 
const app = express(); 
const mysql = require("mysql2"); 
const path = require("path"); 
const PORT = 5000; 
const method_override = require("method-override"); 

app.use(method_override("_method"));
app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs"); 
app.set("views", path.join(__dirname, "views"));

const connection = mysql.createConnection({
    host: "", 
    user: "", 
    database: "", 
    password: ""
});

app.get("/get-users-count", (req, res) => {
    const query = "SELECT count(*) FROM user";

    connection.query(query, (error, result) => {
        if(error){
            console.log("Error: ", error);
            res.status(500).send("Internal Server Error"); 
        };
        console.log("Result: ", result); 
        const count = result[0]["count(*)"]; 
        res.render("home.ejs", {count});
    });
});

app.get("/get-users", (req, res) => {
    const query = "SELECT * FROM user"; 

    connection.query(query, (error, result) => {
        if(error){
            res.status(500).send("Internal server error"); 
        }; 
        const users = result;
        console.log("Users: ", users);
        res.render("home.ejs", {users});
    });
});

app.get("/user/:id/edit", (req, res) => {
    const {id} = req.params; 
    const query = "SELECT * FROM user WHERE id = ?";

    connection.query(query, [id], (error, result) => {
        if(error){
            console.log("Edit Error: ", error);
            res.status(500).send("Internal Server Error"); 
        }; 
        const user = result[0];
        res.render("edit.ejs", {user});
    });
});

app.patch("/user/:id", (req, res) => {
    const {id} = req.params; 
    const {username: NewUserName, password: UserPassword} = req.body;
    const search_query = "SELECT * FROM user WHERE id = ?";

    connection.query(search_query, [id], (error, result) => {
        if(error){
            console.log("Search Error: ", error);
            res.status(500).send("Internal Server Error");
        }; 
        const user = result[0]; 

        if(UserPassword == user.password){
            const update_query = "UPDATE user SET username = ? WHERE id = ?";
            connection.query(update_query, [NewUserName, id], (error, result) => {
                if(error){
                    console.log("Update Error: ", error); 
                    res.status(500).send("Internal Server Error"); 
                }; 
                res.redirect("/user");
            });
        }
    });
});

app.listen(PORT, () => {
    console.log(`The Server is Running on: https://localhost:${PORT}`);
});