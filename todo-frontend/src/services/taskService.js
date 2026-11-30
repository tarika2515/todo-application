
const API_URL = "http://localhost:8080/api/tasks";

// Get all tasks
export async function getTasks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return response.json();
}

// Add a new task
export async function addTask(title) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: title,
      completed: false,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to add task");
  }

  return response.json();
}

// Update task
export async function updateTask(id, completed) {
  const response = await fetch(
    `${API_URL}/${id}?completed=${completed}`,
    {
      method: "PUT",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  return response.json();
}

// Delete task
export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
}
