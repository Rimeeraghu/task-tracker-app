import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
} from './services/api';

/**
 * Main App Component
 * Manages the overall state and logic for the Task Tracker application
 * Handles CRUD operations and communicates with the mock API
 */
function App() {
  // State management
  const [tasks, setTasks] = useState([]); // Array of tasks
  const [isLoading, setIsLoading] = useState(false); // Loading state for API calls
  const [error, setError] = useState(null); // Error message
  const [editingTask, setEditingTask] = useState(null); // Task being edited
  const [filter, setFilter] = useState('all'); // Current filter ('all', 'completed', 'pending')

  // Fetch tasks on component mount
  useEffect(() => {
    loadTasks();
  }, []);

  // Load tasks from API
  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
      console.error('Error loading tasks:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle form submission for creating or updating tasks
  const handleTaskSubmit = async (taskData) => {
    try {
      setIsLoading(true);
      setError(null);

      if (editingTask) {
        // Update existing task
        const updatedTask = await updateTask(editingTask.id, taskData);
        setTasks(
          tasks.map((task) => (task.id === editingTask.id ? updatedTask : task))
        );
        setEditingTask(null);
      } else {
        // Create new task
        const newTask = await createTask(taskData);
        setTasks([...tasks, newTask]);
      }
    } catch (err) {
      setError(err.message || 'Failed to save task. Please try again.');
      console.error('Error saving task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle task deletion
  const handleDeleteTask = async (taskId) => {
    // Confirm deletion with user
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await deleteTask(taskId);
      setTasks(tasks.filter((task) => task.id !== taskId));
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle task completion toggle
  const handleToggleTask = async (taskId) => {
    try {
      setIsLoading(true);
      setError(null);
      const updatedTask = await toggleTaskStatus(taskId);
      setTasks(
        tasks.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch (err) {
      setError('Failed to update task status. Please try again.');
      console.error('Error toggling task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle task editing
  const handleEditTask = (task) => {
    setEditingTask(task);
    // Scroll to form for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-light">
      {/* Header */}
      <header className="bg-dark text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">Task Tracker</h1>
          <p className="text-gray-300 mt-2">
            Keep track of your tasks and boost your productivity
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-danger text-white p-4 rounded-lg mb-6 fade-in">
            <p className="font-medium">{error}</p>
            <button
              onClick={() => setError(null)}
              className="text-sm mt-2 underline hover:no-underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Task Form */}
        <div className="mb-8">
          {editingTask ? (
            <div>
              <TaskForm
                onSubmit={handleTaskSubmit}
                initialData={editingTask}
                isLoading={isLoading}
              />
              <button
                onClick={handleCancelEdit}
                className="w-full mb-4 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition"
              >
                Cancel Edit
              </button>
            </div>
          ) : (
            <TaskForm onSubmit={handleTaskSubmit} isLoading={isLoading} />
          )}
        </div>

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
          isLoading={isLoading}
          filter={filter}
          onFilterChange={setFilter}
        />
      </main>

      {/* Footer */}
      <footer className="bg-dark text-gray-400 text-center py-6 mt-12">
        <p>
          &copy; 2024 Task Tracker | Built with React.js and Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

export default App;
