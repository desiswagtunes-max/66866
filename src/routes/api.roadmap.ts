import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";

interface RoadmapResponse {
  success: boolean;
  data?: any;
  error?: string;
  statusCode: number;
}

function generateRoadmap(goal: string) {
  // Extract weeks from goal if mentioned
  const weeksMatch = goal.match(/(\d+)\s*weeks?/i);
  const weeks = weeksMatch ? parseInt(weeksMatch[1]) : 5;

  return {
    title: `Master ${goal.split(" ").slice(-3).join(" ")}`,
    duration: `${weeks} weeks`,
    totalWeeks: weeks,
    goal: goal,
    generatedAt: new Date().toISOString(),
    weeks: Array.from({ length: Math.min(weeks, 5) }, (_, weekIdx) => ({
      week: weekIdx + 1,
      theme: [
        "Foundations & Setup",
        "Core Concepts",
        "Hands-On Building",
        "Advanced Techniques",
        "Launch & Polish"
      ][weekIdx] || "Week " + (weekIdx + 1),
      milestone: `Complete week ${weekIdx + 1} deliverables and milestones`,
      days: [
        { day: "Mon", focus: "Plan & Learn", tasks: ["Set weekly goals", "Study core concepts", "Review resources"] },
        { day: "Tue", focus: "Deep Dive", tasks: ["Practice exercises", "Build fundamentals", "Document learning"] },
        { day: "Wed", focus: "Project Work", tasks: ["Code implementation", "Debug issues", "Test features"] },
        { day: "Thu", focus: "Refinement", tasks: ["Optimize code", "Add features", "Improve quality"] },
        { day: "Fri", focus: "Review & Ship", tasks: ["Test thoroughly", "Deploy changes", "Celebrate wins"] }
      ]
    }))
  };
}

export const Route = createFileRoute("/api/roadmap")({
  methods: ["POST"],
  validateSearch: () => ({}),
  async handler({ request }) {
    try {
      if (request.method !== "POST") {
        return json({
          success: false,
          error: "Method not allowed",
          statusCode: 405
        } as RoadmapResponse, { status: 405 });
      }

      let body: any;
      try {
        body = await request.json();
      } catch {
        return json({
          success: false,
          error: "Invalid JSON",
          statusCode: 400
        } as RoadmapResponse, { status: 400 });
      }

      const { goal } = body;

      if (!goal || typeof goal !== "string" || goal.trim().length === 0) {
        return json({
          success: false,
          error: "Goal is required and must be a non-empty string",
          statusCode: 400
        } as RoadmapResponse, { status: 400 });
      }

      if (goal.length < 5) {
        return json({
          success: false,
          error: "Goal must be at least 5 characters",
          statusCode: 400
        } as RoadmapResponse, { status: 400 });
      }

      const roadmap = generateRoadmap(goal);

      return json({
        success: true,
        data: roadmap,
        statusCode: 200
      } as RoadmapResponse, { status: 200 });

    } catch (error) {
      console.error("Roadmap Error:", error);
      return json({
        success: false,
        error: "Failed to generate roadmap",
        statusCode: 500
      } as RoadmapResponse, { status: 500 });
    }
  }
});
