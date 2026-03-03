const express = require("express");
const path = require("path");
const app = express();


app.use(express.urlencoded({ extended: false }));
app.use(express.json());



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));




// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Serve the HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});



//All thinsg related to circle
app.get("/circle", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "circle.html"));
});


app.post("/circle-result", (req, res) => {
  const radius = req.body.radius;
  const area = Math.PI * radius * radius;
  res.redirect(`/circle-res?area=${area}`);

  /* 
  1.Redirects browser to a new URL
2.Sends area value in URL as query parameter

Example final URL:
http://localhost:3000/circle-res?area=78.53981633974483
So now browser goes to /circle-res
  */

});

app.get("/circle-res", (req, res) => {
  const area = Number(req.query.area);

  res.send(`
    <!DOCTYPE html>
    <html lang="en">

      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Circle Result</title>
    
      </head>

      <body >
        <div >
          <div >
            <h2 >Area of Circle</h2>

            <div >
              <p >${Number.isFinite(area) ? area.toFixed(2) : "Invalid ffffff Input"}</p>
            </div>

            <div >
              <a href="/circle">
                Calculate Again
              </a>
              <br />
              <a href="/" >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </body>
    </html>
  `);
});


//All thinsg related to triangle
app.get("/triangle", (req, res) => {
  res.render("triangle");
});

app.post("/triangle-result", (req, res) => {
  const height = Number(req.body.height);
  const base = Number(req.body.base);
  const area = 0.5 * base * height;

  res.render("triangle-result", { area });  // "/triangle-result" e "triangle-result.ejs" file ta show krbe
});





app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});