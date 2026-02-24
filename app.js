// app.js (CommonJS)
const express = require("express");


const bodyParser = require("body-parser");
const cors = require("cors");


const { API_VERSION } = require("./constante");
const app = express();


// Configure Body Parser
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Configure static folder
app.use(express.static("uploads"));

// Configure Header HTTP - CORS
app.use(cors());

// Exportar la configuración para usarla en index.js
const authRoutes=require("./router/auth");
const userRoutes=require("./router/user");

app.use(`/api/${API_VERSION}`,authRoutes);
app.use(`/api/${API_VERSION}`,userRoutes);

module.exports = app;