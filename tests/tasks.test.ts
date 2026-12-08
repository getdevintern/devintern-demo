import { describe, expect, test } from "bun:test";
import { TaskStore } from "../src/tasks";

describe("TaskStore", () => {
  test("adds tasks with trimmed titles", () => {
    const store = new TaskStore();
    const task = store.add("  Write docs ");
    expect(task).toMatchObject({ id: 1, title: "Write docs", done: false });
    expect(store.list()).toHaveLength(1);
  });

  test("rejects empty titles", () => {
    expect(() => new TaskStore().add("   ")).toThrow("Title is required");
  });

  test("lists tasks by status", () => {
    const store = new TaskStore();
    store.add("Open");
    store.toggle(store.add("Finished").id);

    expect(store.list().map((t) => t.title)).toEqual(["Open", "Finished"]);
    expect(store.list("active").map((t) => t.title)).toEqual(["Open"]);
    expect(store.list("done").map((t) => t.title)).toEqual(["Finished"]);
  });

  test("toggles and removes tasks", () => {
    const store = new TaskStore();
    const { id } = store.add("Ship it");
    expect(store.toggle(id)?.done).toBe(true);
    expect(store.remove(id)).toBe(true);
    expect(store.remove(id)).toBe(false);
  });
});
