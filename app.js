const express = require('express');
const app = express();
const ExpressError = require("./ExpressError");

app.use((req,res,next)=>{
    console.log("hi,i am 1st middleware");
    // res.send("Hello, middleware is finished");
    next();
});

app.use((req,res,next)=>{
    console.log("hi,i am 2nd middleware");
    // res.send("Hello, middleware is finished");
    next();
})

app.use((req,res,next)=>{
    req.time =new Date(Date.now()).toString();
    console.log(req.method + " " + req.path, req.time);
    next();
});

app.use("/api", (req,res,next)=>{
    let {token} = req.query;
    if(token === "abc123"){
        next();
    }
    else{
        res.status(401).send("Unauthorized, invalid token");
    }
    
});

app.get("/err", (req, res) => {
    abc=cdf;
});

app.get("/admin", (req, res) => {
    throw new ExpressError(403,"Something went wrong");
});

app.use((err, req,res, next)=>{
    let {status=500, message="Something went wrong"} = err;
    res.status(status).send(message);
})

app.get("/api",(req, res) => {
    res.send("Data");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});