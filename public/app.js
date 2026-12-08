import { filterFromHash, filterTasks } from "./filters.js";

const list = document.querySelector("#tasks");
const form = document.querySelector("#new-task");
const input = document.querySelector("#title");
const filterLinks = document.querySelectorAll("#filters a");

let tasks = [];

async function load() {
  tasks = await (await fetch("/api/tasks")).json();
  render();
}

function render() {
  const selected = filterFromHash(location.hash);
  for (const link of filterLinks) {
    const { filter } = link.dataset;
    const name = filter[0].toUpperCase() + filter.slice(1);
    link.textContent = `${name} (${filterTasks(tasks, filter).length})`;
    if (filter === selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  list.replaceChildren(
    ...filterTasks(tasks, selected).map((task) => {
      const li = document.createElement("li");
      li.className = task.done ? "done" : "";

      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = task.done;
      box.addEventListener("change", async () => {
        await fetch(`/api/tasks/${task.id}`, { method: "PATCH" });
        load();
      });

      const label = document.createElement("span");
      label.textContent = task.title;

      const remove = document.createElement("button");
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Delete ${task.title}`);
      remove.addEventListener("click", async () => {
        await fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
        load();
      });

      li.append(box, label, remove);
      return li;
    }),
  );
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!input.value.trim()) return;
  await fetch("/api/tasks", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: input.value }),
  });
  input.value = "";
  load();
});

window.addEventListener("hashchange", render);

load();
