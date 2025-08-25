import express from "express";
import { callClaudeAPI } from "./modules/claude/module";
import { callOllamaModel } from "./modules/ollama/module";
const app = express();

app.get("/", (req, res, next) => {
  res.send("Hello World");
});

app.get("/callOllamaModel", async (req, res, next) => {
  const response = await callOllamaModel({});
  res.send(response);
});

export default app;
