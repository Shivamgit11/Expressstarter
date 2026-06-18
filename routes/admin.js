const express = require("express");
const router = express.Router();
const path = require("path")
const rootDir = require("../util/path")

router.use("/add-product",(req, res, next) => {
    console.log("Middleware 2");
    res.sendFile(path.join(rootDir, "views", "add-product.html"))
    // next();
});

router.post("/add-product",(req, res, next) => {
    console.log(req.body, "req");
    console.log("Middleware 3");
    res.redirect("/");
    // next();
});

module.exports = router;