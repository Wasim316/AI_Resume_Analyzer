const express = require('express');
const dotenv = require('dotenv');
const multer = require("multer");
const cors = require('cors');
const dns = require("node:dns");
const uploadRoute = require('./routes/uploads');


require("dotenv").config();
const app = express();

const port = process.env.PORT

dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);

app.use(express.json())

app.use(cors({
    origin: process.env.FRONT_URL,
    credentials: true,
  }))

app.use('/upload',uploadRoute)

app.listen(port,()=>{
    console.log("server started")
})

