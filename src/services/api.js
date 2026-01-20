// Mock API Service - Simulates backend API calls
// In a real application, these would be actual HTTP requests to a server

// Simulate a small database using localStorage
const STORAGE_KEY = 'tasks';

// Initialize with sample data if localStorage is empty
const initializeTasks = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const sampleTasks = [
      {
        id: 1,
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the new feature',
        completed: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        title: 'Review code changes',
        description: 'Review pull request from the team',
        completed: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        title: 'Deploy to production',
        description: 'Deploy the latest version to production server',
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleTasks));
  }
};

// Get all tasks
export const fetchTasks = async () => {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        initializeTasks();
        const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        resolve(tasks);
      }, 500); // Simulate network delay
    } catch (error) {
      reject(new Error('Failed to fetch tasks'));
    }
  });
};

// Create a new task
export const createTask = async (taskData) => {
  return new Promise((resolve, reject) => {
    try {
      if (!taskData.title || taskData.title.trim() === '') {
        reject(new Error('Task title is required'));
        return;
      }

      setTimeout(() => {
        const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        const newTask = {
          id: Date.now(), // Simple ID generation
          title: taskData.title,
          description: taskData.description || '',
          completed: false,
          createdAt: new Date().toISOString(),
        };
        tasks.push(newTask);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        resolve(newTask);
      }, 300);
    } catch (error) {
      reject(new Error('Failed to create task'));
    }
  });
};

// Update an existing task
export const updateTask = async (taskId, taskData) => {
  return new Promise((resolve, reject) => {
    try {
      if (!taskData.title || taskData.title.trim() === '') {
        reject(new Error('Task title is required'));
        return;
      }

      setTimeout(() => {
        const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        const taskIndex = tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
          reject(new Error('Task not found'));
          return;
        }

        tasks[taskIndex] = {
          ...tasks[taskIndex],
          title: taskData.title,
          description: taskData.description || '',
          completed: taskData.completed !== undefined ? taskData.completed : tasks[taskIndex].completed,
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        resolve(tasks[taskIndex]);
      }, 300);
    } catch (error) {
      reject(new Error('Failed to update task'));
    }
  });
};

// Delete a task
export const deleteTask = async (taskId) => {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        const filteredTasks = tasks.filter((task) => task.id !== taskId);

        if (filteredTasks.length === tasks.length) {
          reject(new Error('Task not found'));
          return;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTasks));
        resolve({ message: 'Task deleted successfully' });
      }, 300);
    } catch (error) {
      reject(new Error('Failed to delete task'));
    }
  });
};

// Toggle task completion status
export const toggleTaskStatus = async (taskId) => {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        const task = tasks.find((t) => t.id === taskId);

        if (!task) {
          reject(new Error('Task not found'));
          return;
        }

        task.completed = !task.completed;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        resolve(task);
      }, 300);
    } catch (error) {
      reject(new Error('Failed to toggle task status'));
    }
  });
};
