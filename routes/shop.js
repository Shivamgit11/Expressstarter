const express = require("express");
const router = express.Router();

router.use("/",(req, res, next) => {
    console.log("Middleware 2");
    res.send(`<h1>Hello From Express</h1>`);
    // next();
});

module.exports = router;