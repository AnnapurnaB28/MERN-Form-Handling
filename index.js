const express = require("express");
const app = express();

const url = require("url");

// EJS Setup
app.set("view engine", "ejs");

// Middleware get
app.use(express.static("public"));

// Middleware post
app.use(express.urlencoded({ extended: true }));

// Form Submit Route
// app.get("/saveform", (req, res) => {

//     const result = url.parse(req.url, true);

//     console.log(result.query);

//     res.render("userdata", {
//         data: result.query
//     });

// });

app.post("/saveform", (req, res) => {

    console.log(req.body);

    res.render("userdata", {
        data: req.body
    });

});

// Home Route
app.get("/", (req, res) => {
    res.render("saveform");
});

// About Route
app.get("/about", (req, res) => {
    res.render("about");
});

const PORT = 3000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
    console.log(`Server is up on http://${HOST}:${PORT}`);
});