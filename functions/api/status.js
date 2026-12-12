export async function onRequest(context) {
  return Response.json({
    status: "ok",
    version: "1.1.0",
    time: new Date().toISOString(),
    repository: "cloud-cicd-2226",
  });
}
