import "dotenv/config";
import { analyzeJob } from "@/lib/ai/analyze-job";

async function run() {
  const result = await analyzeJob(
    "React developer remote 3 years experience"
  );

  console.log(result);
}

run();