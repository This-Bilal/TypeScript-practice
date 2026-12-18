// Types flow from your fetch function, so you rarely annotate the hook itself:
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type Task = {
  id: number,
  toDo: string,
  title?: string
}

type NewTask = Task

async function getJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new HttpError(res.status, res.statusText);
  return (await res.json()) as T;
} // Check L11 for explanation.

const fetchTasks = (): Promise<Task[]> => getJson<Task[]>("/api/tasks");

const createTask = (input: NewTask): Promise<Task> =>
  getJson<Task>("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

function Tasks() {
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasks,           // data: Task[] | undefined
  });
  const addTask = useMutation({
    mutationFn: createTask,        // variables are typed as NewTask
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
  if (isPending) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;
  return <ul>{data.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}

// **1. useQuery**
// `useQuery` is used to fetch and retrieve data from an API. It automatically manages caching, loading states, errors, and refetching.

// **2. useMutation**
// `useMutation` is used to perform operations that change server data, such as creating, updating, or deleting records. It also provides callbacks like `onSuccess` and `onError` to handle the operation's outcome.

// **3. useQueryClient**
// `useQueryClient` provides access to the Query Client, which manages cached data and queries. It allows us to invalidate or update cached data and trigger refetching when necessary.

// **In summary:**
// - `useQuery` – Fetches and retrieves data.
// - `useMutation` – Creates, updates, or deletes data.
// - `useQueryClient` – Manages cached data and queries.