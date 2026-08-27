export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const phase = process.env.NEXT_PHASE ?? "";
  if (
    process.env.npm_lifecycle_event === "build" ||
    phase.includes("phase-production-build") ||
    phase.includes("phase-development-build")
  ) {
    return;
  }
  try {
    const { getDb } = await import("./db");
    await getDb();
  } catch (error) {
    console.error("[instrumentation] db init failed; site continues", error);
  }
}
