
export interface BackendHealth {
  status: string;
  service: string;
  version: string;
}

export async function getBackendHealth(): Promise<BackendHealth> {
  const backendUrl = process.env.BACKEND_API_URL;

  if (!backendUrl) {
    throw new Error("Backend API URL is not configured");
  }

  const response = await fetch(
    `${backendUrl}/api/v1/health`,
    {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Backend returned HTTP ${response.status}`
    );
  }

  const data: BackendHealth = await response.json();

  return data;
}
