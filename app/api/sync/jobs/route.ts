import { syncRemotiveJobs } from "@/lib/jobs/sync-remotive";

export async function GET() {
  const count = await syncRemotiveJobs();

  return Response.json({
    message: "synced",
    count,
  });
}