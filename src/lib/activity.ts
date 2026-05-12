import connectDB from "./mongodb";
import Activity from "@/models/Activity";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";

export async function logActivity(action: string, target: string, details?: string) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    if (!session?.user) return;

    await Activity.create({
      userId: (session.user as any).id,
      userName: session.user.name,
      action,
      target,
      details
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
  }
}
