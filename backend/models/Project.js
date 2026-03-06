const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  teamName: String,
  projectTitle: String,
  description: String,
  githubLink: String,
  score: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Project", ProjectSchema);