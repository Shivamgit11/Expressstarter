const http = require("http");
const express = require("express");
const bodyParser = require("body-parser");


const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.use("/", (req, res, next) => {
    console.log("This always runs");
    next();
});

app.use("/add-product",(req, res, next) => {
    console.log("Middleware 2");
    res.send(`<form action="/product" method="POST"> <input type="text" name="title" /><button type="submit">Add Product</button></form>`);
    // next();
});

app.post("/product",(req, res, next) => {
    console.log(req.body, "req");
    console.log("Middleware 3");
    res.redirect("/");
    // next();
});

app.use("/",(req, res, next) => {
    console.log("Middleware 2");
    res.send(`<h1>Hello From Express</h1>`);
    // next();
});

const server = http.createServer(app);

server.listen(4000);