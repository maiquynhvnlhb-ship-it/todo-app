require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

// CLIENT_URL: địa chỉ Frontend, nhiều địa chỉ cách nhau bởi dấu phẩy. Bỏ trống = cho phép tất cả.
const origins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(cors(origins.length ? { origin: origins } : {}));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Todo API", docs: "/api/todos" }));
app.get("/health", (req, res) =>
  res.json({ success: true, message: "Server đang hoạt động", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" })
);
app.use("/api/todos", require("./routes/todos"));

app.use((req, res) => res.status(404).json({ success: false, message: "Đường dẫn không tồn tại" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((e) => e.message).join(". ");
    return res.status(400).json({ success: false, message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: `Giá trị không hợp lệ ở trường ${err.path}` });
  }
  console.error(err);
  res.status(500).json({ success: false, message: "Lỗi máy chủ" });
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("Thiếu biến môi trường MONGODB_URI");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Đã kết nối MongoDB");
    app.listen(PORT, () => console.log(`Server đang chạy tại cổng ${PORT}`));
  } catch (err) {
    console.error("Không kết nối được MongoDB:", err.message);
    process.exit(1);
  }
}
start();
