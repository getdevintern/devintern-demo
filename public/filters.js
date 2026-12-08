const filters = {
  all: { label: "All", matches: () => true },
  active: { label: "Active", matches: (task) => !task.done },
  done: { label: "Done", matches: (task) => task.done },
};

export function filterFromHash(hash) {
  const name = hash.slice(1);
  return Object.hasOwn(filters, name) ? name : "all";
}

/**
 * @template {{ done: boolean }} T
 * @param {T[]} tasks
 * @param {string} name "all", "active" or "done"
 * @returns {T[]}
 */
export function filterTasks(tasks, name) {
  return tasks.filter(filters[name].matches);
}

export function filterLabel(tasks, name) {
  return `${filters[name].label} (${filterTasks(tasks, name).length})`;
}
