import { describe, expect, test } from "bun:test";
import { filterFromHash, filterTasks } from "../public/filters.js";

describe("front-end filters", () => {
  test("reads the filter from the URL hash, defaulting to all", () => {
    expect(filterFromHash("#active")).toBe("active");
    expect(filterFromHash("#done")).toBe("done");
    expect(filterFromHash("#all")).toBe("all");
    expect(filterFromHash("")).toBe("all");
    expect(filterFromHash("#bogus")).toBe("all");
  });

  test("filters tasks by completion", () => {
    const tasks = [{ done: false }, { done: true }, { done: false }];
    expect(filterTasks(tasks, "all")).toHaveLength(3);
    expect(filterTasks(tasks, "active")).toHaveLength(2);
    expect(filterTasks(tasks, "done")).toHaveLength(1);
  });
});
