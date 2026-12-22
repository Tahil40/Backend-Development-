/*
RESTful APIs combine clean noun-based URLs (like /posts) with standard HTTP methods: 
Method       Route           Purpose 
GET         /posts          Get data for all posts
POST        /posts          Add a new post 
GET         /posts/:id      Get one specific post using id 
PATCH       /posts/:id      Update a specific post
DELETE      /posts/:id      Delete a specific post
*/
const express = require("express"); 
const app = express();
const PORT = 8080; 

app.use(express.urlencoded({extended: true})); 
app.use(express.json()); 

const posts = [
    {id: "a1", username: "rahul", content: "i used Node.js for backend development" }, 
    {id: "a2", username: "adarsh", content: "i like spring boot framework for backend development" }
];

// 1. GET /posts — Index Route (all posts)
app.get("/posts/get-posts", (req, res) => {
    res.json(posts);
});

// 2. GET /posts/:id — fetch post by id 
app.get("/posts/:id", (req, res) => {
    const {id} = req.params;//req.params.id
    if(!id){
        res.status(401).json({message: "Unauthorized"});
    }; 
    const fetch_post = posts.find((post) => post.id === id);
    res.status(201).json(fetch_post); 
});

// 3. POST /posts/register-post — Create Route (add a new post)
app.post("/posts/register-post", (req, res) => {
    const {username, content} = req.body;
    const new_post_data = {id: Date.now().toString(), username, content}; 
    posts.push(new_post_data);
    res.status(200).json(new_post_data);
}); 

// 4. PUT /posts/:id — Update Route (edit whole posts object)
app.put("/posts/:id", (req, res) => {
    const id = req.params.id; 
    const {username, content} = req.body; 
    if(!id) res.status(401).json({message: "Unauthorized"}); 
    const search_post = posts.find((post) => post.id === id);
    if(!search_post) res.status(404).json({message: "Post Not Found"}); 
    if(content && username){
        search_post.username = username;
        search_post.content = content;
    };
    res.status(200).json(search_post); 
});

// 5. PATCH /posts/:id — Update Route (edit content of one post)
app.patch("/posts/:id", (req, res) => {
    const id = req.params.id; 
    const {content} = req.body;
    if(!id) res.status(401).json({message: "Unauthorized"}); 
    const search_post = posts.find((post) => post.id === id); 
    if(!search_post) res.status(404).json({message: "Post Not Found"}); 
    if(content) search_post.content = content; 
    res.status(200).json(search_post);
}); 

// 6. DELETE /posts/:id — Destroy Route (remove one post)
app.delete("/posts/:id", (req, res) => {
    const user_id = req.params.id; 
    if(!user_id) res.status(401).json({message: "Unauthorized"}); 
    const delete_post = posts.filter((post) => post.id !== user_id); 
    posts.push(delete_post); 
    res.status(200).json(delete_post);
});

app.listen(PORT, () => {
    console.log(`The Server is Running on: https://localhost:${PORT}`);
});