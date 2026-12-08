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

  test("toggles and removes tasks", () => {
    const store = new TaskStore();
    const { id } = store.add("Ship it");
    expect(store.toggle(id)?.done).toBe(true);
    expect(store.remove(id)).toBe(true);
    expect(store.remove(id)).toBe(false);
  });
});
