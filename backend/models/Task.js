
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: ["Pendiente", "Completada"],
    default: "Pendiente"
  },
  priority: {
    type: String,
    enum: ["Baja", "Media", "Alta"],
    default: "Media"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);
