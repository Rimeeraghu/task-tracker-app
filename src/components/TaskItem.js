import React from 'react';

/**
 * TaskItem Component
 * Displays individual task with actions (edit, delete, toggle completion)
 * 
 * Props:
 * - task: task object containing id, title, description, completed status
 * - onEdit: callback function when edit button is clicked
 * - onDelete: callback function when delete button is clicked
 * - onToggle: callback function when task completion is toggled
 * - isLoading: boolean to show loading state
 */
const TaskItem = ({ task, onEdit, onDelete, onToggle, isLoading = false }) => {
  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 border-l-4 transition fade-in ${
        task.completed ? 'border-secondary' : 'border-primary'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox for toggling completion */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          disabled={isLoading}
          className="w-6 h-6 mt-1 cursor-pointer accent-secondary disabled:opacity-50"
          aria-label="Toggle task completion"
        />

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          {/* Task Title */}
          <h3
            className={`text-lg font-semibold transition ${
              task.completed
                ? 'line-through text-gray-400'
                : 'text-dark'
            }`}
          >
            {task.title}
          </h3>

          {/* Task Description */}
          {task.description && (
            <p
              className={`text-sm mt-1 transition ${
                task.completed
                  ? 'line-through text-gray-400'
                  : 'text-gray-600'
              }`}
            >
              {task.description}
            </p>
          )}

          {/* Task Metadata */}
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span className="text-xs text-gray-500">
              Created: {formatDate(task.createdAt)}
            </span>
            {task.completed && (
              <span className="text-xs bg-secondary text-white px-2 py-1 rounded">
                Completed
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-shrink-0">
          {/* Edit Button */}
          <button
            onClick={() => onEdit(task)}
            disabled={isLoading}
            className="px-3 py-1 bg-primary hover:bg-blue-600 text-white text-sm font-medium rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Edit task"
            title="Edit task"
          >
            Edit
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(task.id)}
            disabled={isLoading}
            className="px-3 py-1 bg-danger hover:bg-red-600 text-white text-sm font-medium rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Delete task"
            title="Delete task"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
