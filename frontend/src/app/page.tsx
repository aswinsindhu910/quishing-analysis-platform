import { getBackendHealth } from "../services/backend";

export const instant = false;

export default async function Home() {
  let backendConnected = false;
  let backendVersion = "";

  try {
    const health = await getBackendHealth();

    if (health.status === "healthy") {
      backendConnected = true;
      backendVersion = health.version;
    }
  } catch (error) {
    console.error("Backend connection failed:", error);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080d18] px-6 text-white">
      <div className="w-full max-w-2xl text-center">

        <div className="mb-6 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          Cybersecurity Analysis Platform
        </div>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Quishing
          <span className="text-cyan-400"> Analysis</span>
        </h1>

        <p className="mt-6 text-lg text-slate-400">
          Advanced QR Code and Email Phishing
          Investigation Platform
        </p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-left">

          <h2 className="text-lg font-semibold">
            Development Status
          </h2>

          <div className="mt-4 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <p className="text-slate-300">
              Frontend running successfully
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span
              className={`h-3 w-3 rounded-full ${
                backendConnected
                  ? "bg-emerald-400"
                  : "bg-red-500"
              }`}
            />

            <p className="text-slate-300">
              {backendConnected
                ? "Backend connected successfully"
                : "Backend connection unavailable"}
            </p>
          </div>

          {backendConnected && (
            <p className="ml-6 mt-2 text-sm text-slate-500">
              FastAPI version: {backendVersion}
            </p>
          )}

        </div>

        <p className="mt-8 text-sm text-slate-500">
          Built with Next.js, TypeScript,
          Tailwind CSS and FastAPI
        </p>

      </div>
    </main>
  );
}
