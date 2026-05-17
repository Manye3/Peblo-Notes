import { getCurrentUser } from "@/lib/auth";
import { apiResponse } from "@/lib/utils";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return apiResponse(null, "Not authenticated", "", 401);
    }
    return apiResponse(user);
  } catch {
    return apiResponse(null, "Internal server error", "", 500);
  }
}
