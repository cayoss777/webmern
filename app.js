const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { API_VERSION } = require("./constante");
const app=express();

// Configure Body Parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Configure static folder
app.use(express.static("uploads"));

// Configure Header HTTP - CORS
app.use(cors());

// Import routings
const authRoutes = require("./router/auth");

// Configure routings
app.use(`/api/${API_VERSION}`, authRoutes);

module.exports=app;
