/*
synchronous throw new ExpressError(...) is automatically caught by your error-handling middleware—but inside an async route handler, an uncaught throw causes an unhandled promise rejection and crashes the server. To pass an error from an async route to your error-handling middleware safely, you must explicitly call return next(new ExpressError(...)).
While Express 5 automatically catches rejected promises from async route handlers, calling next(err) or wrapping async routes remains essential for Express 4 apps and gives full control over custom errors.

CastError: Triggered when the id in /chats/:id is not a valid MongoDB ObjectId format, causing Chat.findById(id) to fail while casting _id.   
ValidationError: Triggered when creating or updating a document breaks schema rules (such as missing a required field or exceeding maxLength when runValidators: true is enabled). Wrapping async database calls in try { ... } catch (err) { next(err); } catches both CastError and ValidationError and forwards them straight to the error-handling middleware without crashing the server.
make sure next is listed in the route signature async (req, res, next) => otherwise next(err) inside catch will throw ReferenceError: next is not defined.

Repeating try { ... } catch (err) { next(err); } in every single route makes your codebase repetitive and bulky. The cleaner pattern is a higher-order helper function asyncWrap(fn) (also called wrapAsync) that Accepts an async route handler fn as an argument and Returns a new Express route function (req, res, next). Runs fn(req, res, next) and chains .catch((err) => next(err)) so any rejected promise is automatically forwarded to Express error middleware. 

Every error object carries an err.name property (for example, "ValidationError" or "CastError" in Mongoose). so we place a dedicated error-inspection middleware above the final error-response middleware to  Log err.name to identify what failed Intercept specific error types like if (err.name === "ValidationError") and delegate them to a helper function handleValidationErr(err) Pass the processed err forward with next(err) to your final error handler, which sends res.status(status).send(message).

Normal synchronous errors (e.g. abcd = abcd) jump straight to Error Middleware #1 → #2 and return status 500. Custom ExpressError (e.g. next(new ExpressError(404, "Chat not found"))) returns status 404 with "Chat not found". Async DB failures (CastError or ValidationError) are caught cleanly by asyncWrap, identified by err.name, handled by handleValidationErr (or converted to a clean 400 response), and sent back without crashing the server.
*/
const express = require("express"); 
const app = express(); 
const userSchema = require("./models/UserSchema"); 
const ExpressError = require("./ExpressError"); 
const PORT = 8080; 

function asyncWrap(fn){
    return function(req, res, next){
        fn(req, res, next).catch((error) => next(error));
    };
};

const handleValidation = (err) => {
    console.log("Validation Error Occured Follow Below Rules");
    console.dir(err.message);

    err.status = 400; 
    return err; 
};

app.get("/user/:id", async (req, res, next) => {
    const {id} = req.params; 
    const search_users = await userSchema.findById(id);

    if(!search_users){
        // Always use `return next(...)` so res.render() does NOT run afterward....
        return next(new ExpressError(404, "User Not Found"));
    };

    res.render("edit.ejs", {search_users});
});

// wrap inside asyncWrap higher order utility function.... 
app.get("/user/:id", asyncWrap(async (req, res, next) => {
    const {id} = req.params; 
    const search_users = await userSchema.findById(id);

    if(!search_users){
        // Always use `return next(...)` so res.render() does NOT run afterward....
        return next(new ExpressError(404, "User Not Found"));
    };

    res.render("edit.ejs", {search_users});
}));

// Show Route — catches CastError if `id` has an invalid MongoDB ObjectId format....
app.get("/user/:id", async (req, res, next) => {
    try{
        const {id} = req.params;
        const search_user = await userSchema.findById(id);

        if(!search_user){
            return next(new ExpressError(404, "User Not Found")); 
        };
        res.render("edit.ejs", {search_user});
    } catch (error) {
        next(error); // Forwards CastError (or DB error) to error middleware....
    }
});

// Update Route — catches ValidationError because `runValidators: true` is set.... 
app.put("/update-user/:id", async (req, res, next) => {
    try{
        const {id} = req.params; 
        const {username} = req.body; 

        const update_user = await userSchema.findByIdAndUpdate(id, 
            {username: username}, 
            {runValidators: true, new: true} 
        );

        console.log("Updated User: ", update_user);
        res.redirect("/Home");
    } catch(error){
        next(error); // Forwards CastError (or DB error) to error middleware.... 
    }
});

// Error Middleware #1: Identify & transform Mongoose errors
app.use((err, req, res, next) => {
    console.log("Error Type: ", err.name); 

    if(err.name==="ValidationError"){
        err = handleValidation(err);
    } else if(err.name==="CastError"){
        err = new ExpressError(400, "Invalid Object ID Format");
    }

    next(err); // Pass modified error to the final response middleware
});

// Error Middleware #2: Final centralized response handler
app.use((err, req, res, next) => {
    const {status=500, message="Internal Server Error"} = err;
    res.status(status).send(message); 
});

app.listen(PORT, () => {
    console.log(`The Server is Running on: http://localhost:${PORT}`);
});