import { TodoList } from "./todo-list";

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 px-4 py-16 dark:bg-zinc-950">
      <div className="w-full max-w-lg">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Joe's Cool Tasks
        </h1>
        <TodoList />
      </div>
    </div>
  );
}
