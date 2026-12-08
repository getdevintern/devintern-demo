export interface Task {
  id: number;
  title: string;
  done: boolean;
  createdAt: string;
}

export type TaskStatus = "active" | "done";

export class TaskStore {
  private tasks: Task[] = [];
  private nextId = 1;

  list(status?: TaskStatus): Task[] {
    if (!status) {
      return [...this.tasks];
    }
    return this.tasks.filter((t) => t.done === (status === "done"));
  }

  add(title: string): Task {
    const trimmed = title.trim();
    if (!trimmed) {
      throw new Error("Title is required");
    }
    const task: Task = {
      id: this.nextId++,
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };
    this.tasks.push(task);
    return task;
  }

  toggle(id: number): Task | undefined {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.done = !task.done;
    }
    return task;
  }

  remove(id: number): boolean {
    const before = this.tasks.length;
    this.tasks = this.tasks.filter((t) => t.id !== id);
    return this.tasks.length < before;
  }
}
