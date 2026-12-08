import { TaskStore } from "./tasks";

function json(body: unknown, status = 200): Response {
  return Response.json(body, { status });
}

export function createApp(store = new TaskStore()) {
  return async function handle(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const match = url.pathname.match(/^\/api\/tasks(?:\/(\d+))?$/);

    if (!match) {
      const path = url.pathname === "/" ? "/index.html" : url.pathname;
      const file = Bun.file(`${import.meta.dir}/../public${path}`);
      return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
    }

    const id = match[1] ? Number(match[1]) : undefined;

    if (req.method === "GET" && id === undefined) {
      const status = url.searchParams.get("status");
      if (status !== null && status !== "active" && status !== "done") {
        return json({ error: "status must be active or done" }, 400);
      }
      return json(store.list(status ?? undefined));
    }
    if (req.method === "POST" && id === undefined) {
      const body = (await req.json().catch(() => ({}))) as { title?: unknown };
      if (typeof body.title !== "string" || !body.title.trim()) {
        return json({ error: "title is required" }, 400);
      }
      return json(store.add(body.title), 201);
    }
    if (req.method === "PATCH" && id !== undefined) {
      const task = store.toggle(id);
      return task ? json(task) : json({ error: "not found" }, 404);
    }
    if (req.method === "DELETE" && id !== undefined) {
      return store.remove(id) ? new Response(null, { status: 204 }) : json({ error: "not found" }, 404);
    }
    return json({ error: "method not allowed" }, 405);
  };
}
