// mock/index.js
const express = require("express");
const bodyParser = require("body-parser");
const Mock = require("mockjs");
const articleAPI = require("./article.cjs");

const app = express();

// 1. 基础中间件：解析 JSON Body 与允许跨域
app.use(bodyParser.json());
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "PUT, GET, POST, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "X-Requested-With, Content-Type");
  next();
});

// 2. 注册多级 RESTful 路由
app.get("/api/v1/posts", (req, res) => {
  res.json(articleAPI.getList(req));
});

app.post("/api/v1/users/login", (req, res) => {
  res.json(articleAPI.login(req));
});

app.get("/api/v1/users/getUserInfo", (req, res) => {
  res.json(articleAPI.getUserInfo(req));
});

// 3. 监听端口启动服务
app.listen(3000, () => {
  console.log("Mock Server is listening on port 3000...");
});
