import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";

const SYSTEM_PROMPT = `You are a precision learning roadmap architect. Given a goal, return ONLY a valid JSON object — no markdown, no backticks, no preamble.

Schema:
{
  "title": "string (5-8 word roadmap name)",
  "duration": "string (e.g. '8 weeks')",
  "totalWeeks": number,
  "weeks": [
    {
      "week": number,
      "theme": "string (3-5 word week theme)",
      "milestone": "string (1 sentence — what they'll have built/achieved by end of week)",
      "days": [
        {
          "day": "string (Mon/Tue/Wed/Thu/Fri)",
          "focus": "string (3-5 word focus)",
          "tasks": ["string", "string", "string"]
        }
      ]
    }
  ]
}

Rules:
- Only weekdays (Mon–Fri). No weekends.
- Each day: exactly 3 tasks. Tasks are specific and executable, not generic advice.
- Milestones are tangible deliverables or outcomes, not vague goals.
- Total weeks: infer from goal. Default 6 if not specified. Max 12.
- Output ONLY the JSON object. Nothing else.`;

export const Route = createFileRoute("/api/generate-roadmap")({
  methods: ["POST"],
  validateSearch: () => ({}),
  async handler({ request }) {
    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, { status: 405 });
    }

    try {
      const { goal } = (await request.json()) as { goal: string };

      if (!goal || typeof goal !== "string" || goal.trim().length === 0) {
        return json({ error: "Goal is required" }, { status: 400 });
      }

      // Mock roadmap response for demo
      // In production, you'd call Claude API here
      const mockRoadmap = {
        title: `Become ${goal.split(" ").slice(-2).join(" ")} in Weeks`,
        duration: "5 weeks",
        totalWeeks: 5,
        weeks: [
          {
            week: 1,
            theme: "Foundations & Setup",
            milestone: "Environment configured and first AI model deployed",
            days: [
              {
                day: "Mon",
                focus: "Install & Configure",
                tasks: [
                  "Set up Python environment with required ML libraries",
                  "Install GPU drivers and verify CUDA setup",
                  "Create first GitHub repo for the project"
                ]
              },
              {
                day: "Tue",
                focus: "Core Concepts",
                tasks: [
                  "Study transformer architecture basics",
                  "Understand attention mechanisms",
                  "Review PyTorch fundamentals"
                ]
              },
              {
                day: "Wed",
                focus: "First Model",
                tasks: [
                  "Load a pre-trained model from HuggingFace",
                  "Run inference on sample data",
                  "Understand model outputs and tokenization"
                ]
              },
              {
                day: "Thu",
                focus: "Hands-On Practice",
                tasks: [
                  "Fine-tune a model on custom dataset",
                  "Experiment with different parameters",
                  "Evaluate model performance metrics"
                ]
              },
              {
                day: "Fri",
                focus: "Build & Ship",
                tasks: [
                  "Create a simple API wrapper for your model",
                  "Deploy to a simple server (Replit/Heroku)",
                  "Test end-to-end with a sample request"
                ]
              }
            ]
          },
          {
            week: 2,
            theme: "Advanced Training",
            milestone: "Custom model trained and optimized for target task",
            days: [
              {
                day: "Mon",
                focus: "Data Prep",
                tasks: [
                  "Collect and label training data",
                  "Clean and preprocess dataset",
                  "Create train/validation/test splits"
                ]
              },
              {
                day: "Tue",
                focus: "Training Setup",
                tasks: [
                  "Write training loop from scratch",
                  "Implement loss functions and metrics",
                  "Set up experiment tracking (Weights & Biases)"
                ]
              },
              {
                day: "Wed",
                focus: "Train Iterations",
                tasks: [
                  "Run first training iteration",
                  "Monitor loss curves and adjust hyperparameters",
                  "Experiment with learning rates"
                ]
              },
              {
                day: "Thu",
                focus: "Optimization",
                tasks: [
                  "Implement gradient accumulation",
                  "Try mixed precision training",
                  "Profile code for bottlenecks"
                ]
              },
              {
                day: "Fri",
                focus: "Evaluation",
                tasks: [
                  "Evaluate on test set",
                  "Compare with baseline models",
                  "Document results and insights"
                ]
              }
            ]
          },
          {
            week: 3,
            theme: "Production Deployment",
            milestone: "Model deployed to production with monitoring",
            days: [
              {
                day: "Mon",
                focus: "API Design",
                tasks: [
                  "Design REST API endpoints",
                  "Create request/response schemas",
                  "Write API documentation"
                ]
              },
              {
                day: "Tue",
                focus: "Backend Build",
                tasks: [
                  "Build FastAPI or Flask backend",
                  "Implement model loading and inference",
                  "Add error handling and validation"
                ]
              },
              {
                day: "Wed",
                focus: "Containerization",
                tasks: [
                  "Create Dockerfile for the application",
                  "Set up Docker Compose for local testing",
                  "Test container builds and runs"
                ]
              },
              {
                day: "Thu",
                focus: "Cloud Deployment",
                tasks: [
                  "Choose cloud provider (AWS/GCP/Azure)",
                  "Set up deployment pipeline",
                  "Deploy container to cloud"
                ]
              },
              {
                day: "Fri",
                focus: "Monitoring",
                tasks: [
                  "Set up logging and monitoring",
                  "Create performance dashboards",
                  "Test API with load testing"
                ]
              }
            ]
          },
          {
            week: 4,
            theme: "Real-World Integration",
            milestone: "AI system integrated into production application",
            days: [
              {
                day: "Mon",
                focus: "Frontend Integration",
                tasks: [
                  "Build frontend UI to call your API",
                  "Handle async responses and loading states",
                  "Implement error handling on client"
                ]
              },
              {
                day: "Tue",
                focus: "Database Setup",
                tasks: [
                  "Design database schema",
                  "Set up database (PostgreSQL/MongoDB)",
                  "Implement ORM/query layer"
                ]
              },
              {
                day: "Wed",
                focus: "Authentication",
                tasks: [
                  "Implement user authentication",
                  "Add API key or JWT tokens",
                  "Secure sensitive endpoints"
                ]
              },
              {
                day: "Thu",
                focus: "Testing",
                tasks: [
                  "Write unit tests for API",
                  "Create integration tests",
                  "Perform end-to-end testing"
                ]
              },
              {
                day: "Fri",
                focus: "Documentation",
                tasks: [
                  "Write comprehensive README",
                  "Document API endpoints",
                  "Create deployment guide"
                ]
              }
            ]
          },
          {
            week: 5,
            theme: "Launch & Iterate",
            milestone: "Product launched and user feedback collected",
            days: [
              {
                day: "Mon",
                focus: "Beta Launch",
                tasks: [
                  "Soft launch to early users",
                  "Monitor system performance",
                  "Collect initial feedback"
                ]
              },
              {
                day: "Tue",
                focus: "Bug Fixes",
                tasks: [
                  "Fix reported bugs",
                  "Optimize slow endpoints",
                  "Improve user experience"
                ]
              },
              {
                day: "Wed",
                focus: "Analytics",
                tasks: [
                  "Set up analytics tracking",
                  "Analyze user behavior",
                  "Identify usage patterns"
                ]
              },
              {
                day: "Thu",
                focus: "Improvements",
                tasks: [
                  "Implement feature requests",
                  "Refine model based on real data",
                  "Improve accuracy/performance"
                ]
              },
              {
                day: "Fri",
                focus: "Public Launch",
                tasks: [
                  "Prepare marketing materials",
                  "Write blog post about your project",
                  "Launch publicly and celebrate! 🚀"
                ]
              }
            ]
          }
        ]
      };

      return json(mockRoadmap);
    } catch (error) {
      console.error("Error generating roadmap:", error);
      return json(
        { error: "Failed to generate roadmap" },
        { status: 500 }
      );
    }
  },
});
