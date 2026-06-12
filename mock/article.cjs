// mock/article.js
const Mock = require("mockjs");

module.exports = {
  // 获取帖子列表
  getList: (req) => {
    return Mock.mock({
      code: 200,
      msg: "success",
      "data|5-10": [
        {
          "id|+1": 1,
          title: "@ctitle(5, 10)", // 随机中文标题
          content: "@cparagraph(1, 3)", // 随机段落
          author: "@cname", // 随机作者名
          createdAt: "@datetime", // 随机时间
        },
      ],
    });
  },

  // 登录接口（处理账号密码错误）
  login: (req) => {
    const { userName, userPwd } = req.body;
    if (userName === "admin" && userPwd === "123456") {
      return Mock.mock({ code: 0, data: { token: "admin-token" } });
    }
    if (userName === "test" && userPwd === "123456") {
      return Mock.mock({ code: 0, data: { token: "test-token" } });
    }
    return Mock.mock({ code: 401, msg: "账号或密码错误" });
  },

  getUserInfo: (req) => {
    const token = req.headers.authorization?.replace("Bearer ", "");
    // console.log("headers", req.headers);
    // console.log("token", token);
    if (token === "test-token") {
      return Mock.mock({
        code: 0,
        data: {
          _id: "63bc321b300732c27697f203",
          userId: 1000017,
          userName: "Test",
          userEmail: "lucy@mars.com",
          createId: 0,
          deptId: "63bc31ae300732c27697f1f4",
          deptName: "测试",
          role: 1,
          roleList: "63bc3187300732c27697f1e6",
          state: 1,
          userImg:
            "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
        },
      });
    }
    return Mock.mock({ code: 500001, msg: "无效的token" });
  },
};
