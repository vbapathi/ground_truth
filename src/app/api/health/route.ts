import { healthCheck } from "@/lib/db";

interface HealthResponse {
  status: "ok";
  db: boolean;
  timestamp: string;
}

/**
 * GET /api/health
 *
 * Returns service health status including database connectivity.
 */
export async function GET(): Promise<Response> {
  const dbHealthy = await healthCheck();

  const body: HealthResponse = {
    status: "ok",
    db: dbHealthy,
    timestamp: new Date().toISOString(),
  };

  return Response.json(body);
}
