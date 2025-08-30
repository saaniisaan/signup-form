
const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// برای اینکه فایل index.html رو نشون بده
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// وقتی فرم ارسال میشه
app.post("/register", (req, res) => {
  const { fullname, email, phone, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.send("❌ رمز عبور و تایید آن مطابقت ندارند.");
  }

  const data = `${fullname}, ${email}, ${phone}, ${password}\n`;
  fs.appendFileSync("users.txt", data);

  res.send("✅ ثبت‌نام با موفقیت انجام شد!");
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});