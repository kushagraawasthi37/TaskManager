const express = require("express");
const Path = require("path");
const fs = require("fs");

const app = express();
const port = 4000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(Path.join(__dirname, "public")));

app.get("/", function (req, res) {
  fs.readdir(
    "./files",
    function (
      err,
      file // jitni bhi files hai unki array return karega
    ) {
      res.render("index.ejs", { files: file }); //Index.ejs mai humne files naam se file data ko bheja hai
    }
  );
});

// req.body//Un sab input ko read karega jinme name tag hoga

app.post("/create", function (req, res) {
  //Prevent to create unwanted file
  if (req.body.title === "") {
    return;
  }
  //Create a file for stroing; the data
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.task_details,
    function (err) {
      if (err) throw err.message;

      res.redirect("/"); // Jab file ban jaye aur callback function chal jaye tab redirect hoke bapas home page pa rhi aajao
    }
  );
});

//Create a route for Readmore

app.get("/file/:filename", function (req, res) {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf8",
    function (err, filedata) {
      res.render("show.ejs", {
        filename: req.params.filename,
        filedata: filedata,
      });
    }
  );
});

app.get("/edit/:filename", function (req, res) {
  res.render("edit", { prevname: req.params.filename });
});

app.post("/edit", function (req, res) {
  fs.rename(
    `./files/${req.body.prevName}`,
    `./files/${req.body.newName}`,
    function (err) {}
  );
  res.redirect("/");
});

//Delete file directly on clicking delete button-> not a good way but temperory
// app.get("/delete/:filename", function (req, res) {
//     fs.unlink(`./files/${req.params.filename}`, (err) => {
//         if (err) {
//             console.error(err);
//             return res.status(500).send("Error deleting file");
//         }
//         res.redirect("/");
//     });
// });

app.get("/delete/:filename", function (req, res) {
  res.render("delete", { filename: req.params.filename });
});

app.post("/delete", (req, res) => {
  const { filename } = req.body;
  fs.unlink(`./files/${filename}`, (err) => {
    if (err) return res.status(500).send("Error deleting file");
    res.redirect("/");
  });
});

app.listen(port, function () {
  console.log(`Server running at port ${port}`);
});
