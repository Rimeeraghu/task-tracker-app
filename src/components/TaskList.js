import React from 'react';
import TaskItem from './TaskItem';

/**
 * TaskList Component
 * Displays a list of tasks and filters them based on completion status
 * 
 * Props:
 * - tasks: array of task objects
 * - onEdit: callback function when edit button is clicked
 * - onDelete: callback function when delete button is clicked
 * - onToggle: callback function when task completion status is toggled
 * - isLoading: boolean to show loading state
 * - filter: 'all' | 'completed' | 'pending'
 * - onFilterChange: callback function when filter is changed
 */
const TaskList = ({
  tasks = [],
  onEdit,
  onDelete,
  onToggle,
  isLoading = false,
  filter = 'all',
  onFilterChange,
}) => {
  // Filter tasks based on completion status
  const getFilteredTasks = () => {
    switch (filter) {
      case 'completed':
        return tasks.filter((task) => task.completed);
      case 'pending':
        return tasks.filter((task) => !task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  // Calculate statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
  };

  return (
    <div className="w-full">
      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-primary">
          <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
          <p className="text-3xl font-bold text-dark">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-secondary">
          <p className="text-gray-600 text-sm font-medium">Completed</p>
          <p className="text-3xl font-bold text-secondary">{stats.completed}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-warning">
          <p className="text-gray-600 text-sm font-medium">Pending</p>
          <p className="text-3xl font-bold text-warning">{stats.pending}</p>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => onFilterChange('all')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filter === 'all'
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All Tasks ({stats.total})
        </button>
        <button
          onClick={() => onFilterChange('completed')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filter === 'completed'
              ? 'bg-secondary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Completed ({stats.completed})
        </button>
        <button
          onClick={() => onFilterChange('pending')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filter === 'pending'
              ? 'bg-warning text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Pending ({stats.pending})
        </button>
      </div>

      {/* Tasks List or Empty State */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">
              {tasks.length === 0
                ? 'No tasks yet. Create one to get started!'
                : `No ${filter} tasks at the moment.`}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggle={onToggle}
              isLoading={isLoading}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
