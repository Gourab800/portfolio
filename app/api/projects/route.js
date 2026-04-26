import { portfolioData } from "@/lib/portfolioData";

export async function GET() {
  try {
    // Try MongoDB if MONGODB_URI is set
    if (process.env.MONGODB_URI) {
      const connectDB = (await import("@/lib/mongodb")).default;
      const Project = (await import("@/models/Project")).default;
      await connectDB();
      const projects = await Project.find({}).lean();
      if (projects.length > 0) {
        return Response.json({ projects, source: "mongodb" });
      }
    }
  } catch (err) {
    console.error("MongoDB error, falling back to static data:", err.message);
  }

  // Fallback to static data
  return Response.json({ projects: portfolioData.projects, source: "static" });
}
