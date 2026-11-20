import { Worker } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis(
  process.env.REDIS_URL ?? "redis://localhost:6379",
  {
    maxRetriesPerRequest: null, // BullMQ workers require this
  },
);

const worker = new Worker(
  "reminders",
  async (job) => {
    console.log(`[worker] ${job.name}`, job.data);
  },
  { connection },
);

worker.on("ready", () =>
  console.log('[worker] ready, listening on "reminders"'),
);
worker.on("failed", (job, err) =>
  console.error(`[worker] ${job?.id} failed`, err),
);
