const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Tên công việc không được để trống"],
      trim: true,
      maxlength: [150, "Tên công việc tối đa 150 ký tự"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "Mô tả tối đa 1000 ký tự"],
    },
    deadline: {
      type: Date,
      required: [true, "Vui lòng chọn hạn hoàn thành"],
      cast: "Hạn hoàn thành không hợp lệ",
    },
    priority: {
      type: String,
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Mức độ ưu tiên phải là Low, Medium hoặc High",
      },
      default: "Medium",
    },
    isCompleted: { type: Boolean, default: false },
  },
  // createdAt do Mongoose tự sinh khi tạo công việc
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

module.exports = mongoose.model("Todo", todoSchema);
