import { createFileRoute } from "@tanstack/react-router";
import { json } from "@tanstack/react-start";

// Types
interface User {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  roadmaps: any[];
  createdAt: string;
}

interface AuthResponse {
  success: boolean;
  data?: {
    user?: Partial<User>;
    token?: string;
  };
  error?: string;
  statusCode: number;
}

// In-memory user store (replace with database in production)
const users: Map<string, User> = new Map();
const tokens: Map<string, { userId: string; expiresAt: number }> = new Map();

// Simple password hashing (use bcrypt in production)
function hashPassword(password: string): string {
  return Buffer.from(password).toString("base64");
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Generate JWT-like token
function generateToken(userId: string): string {
  const token = Buffer.from(`${userId}:${Date.now()}`).toString("base64");
  tokens.set(token, {
    userId,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  });
  return token;
}

function verifyToken(token: string): { userId: string } | null {
  const tokenData = tokens.get(token);
  if (!tokenData || tokenData.expiresAt < Date.now()) {
    return null;
  }
  return { userId: tokenData.userId };
}

// Generate user ID
function generateUserId(): string {
  return "user_" + Math.random().toString(36).substr(2, 9);
}

export const Route = createFileRoute("/api/auth")({
  methods: ["POST", "OPTIONS"],
  validateSearch: () => ({}),
  async handler({ request }) {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    try {
      let body: any;
      try {
        body = await request.json();
      } catch {
        return json(
          {
            success: false,
            error: "Invalid JSON in request body",
            statusCode: 400,
          } as AuthResponse,
          { status: 400 }
        );
      }

      const { action, email, password, name, token } = body;

      // SIGNUP
      if (action === "signup") {
        // Validate inputs
        if (!email || !password || !name) {
          return json(
            {
              success: false,
              error: "Email, password, and name are required",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        if (password.length < 6) {
          return json(
            {
              success: false,
              error: "Password must be at least 6 characters",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        if (!email.includes("@")) {
          return json(
            {
              success: false,
              error: "Invalid email address",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        // Check if user already exists
        const existingUser = Array.from(users.values()).find(
          (u) => u.email === email
        );
        if (existingUser) {
          return json(
            {
              success: false,
              error: "Email already registered",
              statusCode: 409,
            } as AuthResponse,
            { status: 409 }
          );
        }

        // Create new user
        const userId = generateUserId();
        const newUser: User = {
          id: userId,
          email,
          passwordHash: hashPassword(password),
          name,
          roadmaps: [],
          createdAt: new Date().toISOString(),
        };

        users.set(userId, newUser);
        const authToken = generateToken(userId);

        return json(
          {
            success: true,
            data: {
              user: {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name,
                createdAt: newUser.createdAt,
              },
              token: authToken,
            },
            statusCode: 201,
          } as AuthResponse,
          { status: 201 }
        );
      }

      // LOGIN
      if (action === "login") {
        if (!email || !password) {
          return json(
            {
              success: false,
              error: "Email and password are required",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        const user = Array.from(users.values()).find((u) => u.email === email);
        if (!user || !verifyPassword(password, user.passwordHash)) {
          return json(
            {
              success: false,
              error: "Invalid email or password",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const authToken = generateToken(user.id);

        return json(
          {
            success: true,
            data: {
              user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
              },
              token: authToken,
            },
            statusCode: 200,
          } as AuthResponse,
          { status: 200 }
        );
      }

      // VERIFY TOKEN
      if (action === "verify") {
        if (!token) {
          return json(
            {
              success: false,
              error: "Token is required",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        const tokenData = verifyToken(token);
        if (!tokenData) {
          return json(
            {
              success: false,
              error: "Invalid or expired token",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const user = users.get(tokenData.userId);
        if (!user) {
          return json(
            {
              success: false,
              error: "User not found",
              statusCode: 404,
            } as AuthResponse,
            { status: 404 }
          );
        }

        return json(
          {
            success: true,
            data: {
              user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
              },
            },
            statusCode: 200,
          } as AuthResponse,
          { status: 200 }
        );
      }

      // SAVE ROADMAP
      if (action === "save-roadmap") {
        if (!token) {
          return json(
            {
              success: false,
              error: "Authentication required",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const tokenData = verifyToken(token);
        if (!tokenData) {
          return json(
            {
              success: false,
              error: "Invalid or expired token",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const user = users.get(tokenData.userId);
        if (!user) {
          return json(
            {
              success: false,
              error: "User not found",
              statusCode: 404,
            } as AuthResponse,
            { status: 404 }
          );
        }

        const { roadmap } = body;
        if (!roadmap) {
          return json(
            {
              success: false,
              error: "Roadmap data is required",
              statusCode: 400,
            } as AuthResponse,
            { status: 400 }
          );
        }

        const roadmapId = "roadmap_" + Math.random().toString(36).substr(2, 9);
        const savedRoadmap = {
          id: roadmapId,
          ...roadmap,
          savedAt: new Date().toISOString(),
        };

        user.roadmaps.push(savedRoadmap);

        return json(
          {
            success: true,
            data: { roadmap: savedRoadmap },
            statusCode: 201,
          } as AuthResponse,
          { status: 201 }
        );
      }

      // GET USER ROADMAPS
      if (action === "get-roadmaps") {
        if (!token) {
          return json(
            {
              success: false,
              error: "Authentication required",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const tokenData = verifyToken(token);
        if (!tokenData) {
          return json(
            {
              success: false,
              error: "Invalid or expired token",
              statusCode: 401,
            } as AuthResponse,
            { status: 401 }
          );
        }

        const user = users.get(tokenData.userId);
        if (!user) {
          return json(
            {
              success: false,
              error: "User not found",
              statusCode: 404,
            } as AuthResponse,
            { status: 404 }
          );
        }

        return json(
          {
            success: true,
            data: { roadmaps: user.roadmaps },
            statusCode: 200,
          } as AuthResponse,
          { status: 200 }
        );
      }

      return json(
        {
          success: false,
          error: `Unknown action: ${action}`,
          statusCode: 400,
        } as AuthResponse,
        { status: 400 }
      );
    } catch (error) {
      console.error("Auth Error:", error);
      return json(
        {
          success: false,
          error: "Internal server error",
          statusCode: 500,
        } as AuthResponse,
        { status: 500 }
      );
    }
  },
});
