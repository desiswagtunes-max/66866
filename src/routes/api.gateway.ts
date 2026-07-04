import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  statusCode: number;
}

interface RateLimitStore {
  [key: string]: { count: number; timestamp: number };
}

const rateLimitStore: RateLimitStore = {};
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW = 60000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const key = ip;

  if (!rateLimitStore[key]) {
    rateLimitStore[key] = { count: 1, timestamp: now };
    return true;
  }

  const record = rateLimitStore[key];
  if (now - record.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitStore[key] = { count: 1, timestamp: now };
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count++;
  return true;
}

function validateGoal(goal: string): { valid: boolean; error?: string } {
  if (!goal || typeof goal !== "string") {
    return { valid: false, error: "Goal must be a string" };
  }

  const trimmed = goal.trim();
  if (trimmed.length < 5) {
    return { valid: false, error: "Goal must be at least 5 characters" };
  }

  if (trimmed.length > 500) {
    return { valid: false, error: "Goal must be less than 500 characters" };
  }

  return { valid: true };
}

function generateMockRoadmap(goal: string) {
  return {
    title: `Master ${goal.split(" ").slice(-2).join(" ")} in 5 Weeks`,
    duration: "5 weeks",
    totalWeeks: 5,
    goal: goal,
    generatedAt: new Date().toISOString(),
    weeks: [
      {
        week: 1,
        theme: "Foundations & Setup",
        milestone: "Environment configured and first model deployed",
        days: [
          { day: "Mon", focus: "Install & Configure", tasks: ["Set up development environment", "Install required libraries", "Create project repository"] },
          { day: "Tue", focus: "Core Concepts", tasks: ["Study foundational concepts", "Review best practices", "Set up version control"] },
          { day: "Wed", focus: "First Project", tasks: ["Create initial project structure", "Write basic code", "Test functionality"] },
          { day: "Thu", focus: "Learning", tasks: ["Deep dive into concepts", "Work on exercises", "Review documentation"] },
          { day: "Fri", focus: "Build & Deploy", tasks: ["Build working prototype", "Deploy to server", "Write documentation"] }
        ]
      },
      {
        week: 2,
        theme: "Advanced Skills",
        milestone: "Intermediate projects completed",
        days: [
          { day: "Mon", focus: "Advanced Topics", tasks: ["Learn advanced techniques", "Study algorithms", "Optimize code"] },
          { day: "Tue", focus: "Project Planning", tasks: ["Design architecture", "Plan implementation", "Create timeline"] },
          { day: "Wed", focus: "Implementation", tasks: ["Build project modules", "Integrate components", "Test thoroughly"] },
          { day: "Thu", focus: "Debugging", tasks: ["Identify issues", "Fix bugs", "Optimize performance"] },
          { day: "Fri", focus: "Review", tasks: ["Code review", "Refactor code", "Document changes"] }
        ]
      }
    ]
  };
}

export const Route = createFileRoute("/api/gateway")({
  methods: ["POST"],
  validateSearch: () => ({}),
  async handler({ request }) {
    try {
      const ip = (request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown") as string;

      if (!checkRateLimit(ip)) {
        return json({ success: false, error: "Rate limit exceeded. Max 10 requests/minute.", statusCode: 429 }, { status: 429 });
      }

      let body: any;
      try {
        body = await request.json();
      } catch {
        return json({ success: false, error: "Invalid JSON in request body", statusCode: 400 }, { status: 400 });
      }

      const { action, goal } = body;

      if (action === "generate-roadmap") {
        const validation = validateGoal(goal);
        if (!validation.valid) {
          return json({ success: false, error: validation.error, statusCode: 400 }, { status: 400 });
        }

        const roadmap = generateMockRoadmap(goal);
        return json({ success: true, data: roadmap, statusCode: 200 }, { status: 200 });
      }

      if (action === "health") {
        return json({ success: true, data: { status: "healthy", timestamp: new Date().toISOString(), version: "1.0.0" }, statusCode: 200 }, { status: 200 });
      }

      return json({ success: false, error: `Unknown action: ${action}`, statusCode: 400 }, { status: 400 });
    } catch (error) {
      console.error("API Error:", error);
      return json({ success: false, error: "Internal server error", statusCode: 500 }, { status: 500 });
    }
  }
});
