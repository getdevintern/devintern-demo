import { describe, expect, test } from "bun:test";
import { filterFromHash, filterLabel, filterTasks } from "../public/filters.js";

const tasks = [
  { title: "a", done: false },
  { title: "b", done: true },
  { title: "c", done: false },
];

describe("front-end filters", () => {
  test("reads the filter from the URL hash, falling back to all", () => {
    expect(filterFromHash("#active")).toBe("active");
    expect(filterFromHash("#done")).toBe("done");
    expect(filterFromHash("#all")).toBe("all");
    expect(filterFromHash("")).toBe("all");
    expect(filterFromHash("#nope")).toBe("all");
    expect(filterFromHash("#toString")).toBe("all");
  });

  test("filters tasks and labels each filter with its count", () => {
    expect(filterTasks(tasks, "all")).toEqual(tasks);
    expect(filterTasks(tasks, "active").map((t) => t.title)).toEqual(["a", "c"]);
    expect(filterTasks(tasks, "done").map((t) => t.title)).toEqual(["b"]);
    expect(filterLabel(tasks, "all")).toBe("All (3)");
    expect(filterLabel(tasks, "active")).toBe("Active (2)");
    expect(filterLabel(tasks, "done")).toBe("Done (1)");
  });
});
