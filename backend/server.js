const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const Project = require("./models/Project");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/* MongoDB connection */

mongoose.connect("mongodb+srv://tanishkais_db_user:Jhansi%40123@cluster0.khbm47v.mongodb.net/hackathonDB?retryWrites=true&w=majority")
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

/* Serve frontend files */

app.use(express.static(path.join(__dirname, "../frontend")));

/* Test route */

app.get("/api", (req, res) => {
  res.send("Hackathon Project Portal Backend Running");
});

/* Submit project */

app.post("/submitProject", async (req, res) => {
  try {

    const project = new Project(req.body);
    await project.save();

    res.json({
      message: "Project submitted successfully",
      project
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
});

/* Get all projects */

app.get("/projects", async (req, res) => {
  try {

    const projects = await Project.find();
    res.json(projects);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
});

/* Judge scoring API */

app.patch("/projects/:id/score", async (req, res) => {
  try {

    const { score } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { score },
      { new: true }
    );

    res.json({
      message: "Score updated successfully",
      project
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
});

/* Start server */
app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});