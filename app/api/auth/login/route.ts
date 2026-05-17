import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { signToken, setAuthCookie } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";
import bcrypt from "bcryptjs";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return apiResponse(null, parsed.error.issues[0].message, "", 400);
    }

    const { email, password } = parsed.data;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return apiResponse(null, "Invalid email or password", "", 401);
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return apiResponse(null, "Invalid email or password", "", 401);
    }

    // Generate JWT
    const token = await signToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });

    // Set cookie
    await setAuthCookie(token);

    return apiResponse(
      { id: user.id, name: user.name, email: user.email },
      null,
      "Login successful"
    );
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
