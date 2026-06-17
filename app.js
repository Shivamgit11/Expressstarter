const http = require("http");
const express = require("express");
const bodyParser = require("body-parser");
const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use("/admin", adminRoutes);
app.use("/shop", shopRoutes);

app.use((req, res, next) => {
    console.log("Middleware 4");
    res.status(404).send(`<h1>🫠Page Not Found</h1>`);
    // next();
});

const server = http.createServer(app);

server.listen(4000);
