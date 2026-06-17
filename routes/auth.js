const express = require("express");
const router = express.Router();
router.use("/login", (req, res, next) => {
  console.log("Middleware 2");
  res.send(`<form
  onsubmit="localStorage.setItem('username', document.getElementById('username').value); return true;"
  action="/message"
  method="POST"
>
  <input
    id="username"
    type="text"
    name="title"
    placeholder="Enter Username"
  />


  <button type="submit">Add</button>
</form>`);
  // next();
});

module.exports = router;
