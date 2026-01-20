// Load local .env for dev (serverless-offline doesn't load .env into lambdas)
try { require('dotenv').config(); } catch (e) { /* ignore if not present */ }

const serverless = require("serverless-http");
const express = require("express");
const app = express();

app.use(express.json());

const subscriptionController = require("./src/controllers/subscriptionController");

app.get("/", (req, res, next) => {
  return res.status(200).json({
    message: "Hello from root!",
  });
});

app.post("/subscribe", subscriptionController.subscribe);

app.use((req, res, next) => {
  return res.status(404).json({
    error: "Not Found",
  });
});

exports.handler = serverless(app);
