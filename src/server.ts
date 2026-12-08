import { createApp } from "./app";

const port = Number(process.env.PORT ?? 3000);
Bun.serve({ port, fetch: createApp() });
console.log(`Tasklet running at http://localhost:${port}`);
