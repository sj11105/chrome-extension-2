const express = require("express");
const bodyParser = require("body-parser");
const router = require("./router");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));

app.post(
  "/scrape-profile",
  (req, res, next) => {
    console.log(" REQUEST RECEIVED");
    next();
  },
  router
);

app.listen(5000, () => console.log("Backend running on 5000"));
