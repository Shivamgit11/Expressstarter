const express = require("express");
const router = express.Router();
const fs = require("fs");

router.get("/", (req, res, next) => {
  console.log("Middleware 2");
  fs.readFile("username.txt", "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      return res.status(500).send("Internal Server Error");
    } else {
      res.send(`${data}<form action="/message" method="POST" onSubmit="document.getElementById('username').value = localStorage.getItem('username')">
    <input type="text" name="message" id="message" />
    <input type="hidden" name="username" id="username" />
    <br />
    <button type="submit">Send Message</button>
    </form>`);
    }
  });

  // next();
});

router.post("/", (req, res, next) => {
  console.log(req.body, "req");
  console.log("Middleware 3");
  fs.writeFile(
    "username.txt",
    `${req.body.username}: ${req.body.message}`,
    { flag: "a" },
    (err) => {
      if (err) {
        console.error("Error writing to file:", err);
        return res.status(500).send("Internal Server Error");
      }
    },
  );
  res.redirect("/message");
  // next();
});

module.exports = router;
