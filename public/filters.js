export const FILTERS = ["all", "active", "done"];

/** @param {string} hash e.g. "#active"; anything unrecognised means "all" */
export function filterFromHash(hash) {
  const name = hash.replace(/^#/, "");
  return FILTERS.includes(name) ? name : "all";
}

/**
 * @template {{ done: boolean }} T
 * @param {T[]} tasks
 * @param {string} filter one of FILTERS
 * @returns {T[]}
 */
export function filterTasks(tasks, filter) {
  if (filter === "all") return tasks;
  return tasks.filter((task) => task.done === (filter === "done"));
}
