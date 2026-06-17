const express = require("express");
const router = express.Router();

router.use("/add-product",(req, res, next) => {
    console.log("Middleware 2");
    res.send(`<form action="/admin/add-product" method="POST"> <input type="text" name="title" /><button type="submit">Add Product</button></form>`);
    // next();
});

router.post("/add-product",(req, res, next) => {
    console.log(req.body, "req");
    console.log("Middleware 3");
    res.redirect("/");
    // next();
});

module.exports = router;