import { describe, expect, test } from "bun:test";
import { createApp } from "../src/app";

const call = (handle: ReturnType<typeof createApp>, method: string, path: string, body?: unknown) =>
  handle(
    new Request(`http://test${path}`, {
      method,
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    }),
  );

describe("tasks API", () => {
  test("creates, lists, toggles and deletes", async () => {
    const handle = createApp();
    const created = await call(handle, "POST", "/api/tasks", { title: "Buy milk" });
    expect(created.status).toBe(201);

    const list = await (await call(handle, "GET", "/api/tasks")).json();
    expect(list).toHaveLength(1);

    const toggled = await (await call(handle, "PATCH", "/api/tasks/1")).json();
    expect(toggled.done).toBe(true);

    expect((await call(handle, "DELETE", "/api/tasks/1")).status).toBe(204);
  });

  test("filters the list by status", async () => {
    const handle = createApp();
    await call(handle, "POST", "/api/tasks", { title: "Open" });
    await call(handle, "POST", "/api/tasks", { title: "Finished" });
    await call(handle, "PATCH", "/api/tasks/2");

    const titles = async (query: string) => {
      const res = await call(handle, "GET", `/api/tasks${query}`);
      expect(res.status).toBe(200);
      return ((await res.json()) as { title: string }[]).map((t) => t.title);
    };
    expect(await titles("")).toEqual(["Open", "Finished"]);
    expect(await titles("?status=active")).toEqual(["Open"]);
    expect(await titles("?status=done")).toEqual(["Finished"]);
  });

  test("rejects unknown status values", async () => {
    const handle = createApp();
    for (const status of ["all", "Done", "nope", ""]) {
      const res = await call(handle, "GET", `/api/tasks?status=${status}`);
      expect(res.status).toBe(400);
    }
  });

  test("rejects a missing title", async () => {
    const res = await call(createApp(), "POST", "/api/tasks", {});
    expect(res.status).toBe(400);
  });
});
