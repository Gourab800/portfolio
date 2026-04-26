import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    id: String,
    title: { type: String, required: true },
    description: String,
    image: String,
    techStack: [String],
    liveLink: String,
    githubLink: String,
    features: [String],
    category: String,
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
