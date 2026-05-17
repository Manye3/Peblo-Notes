import { clearAuthCookie } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";

export async function POST() {
  try {
    await clearAuthCookie();
    return apiResponse(null, null, "Logged out successfully");
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
