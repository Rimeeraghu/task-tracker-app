import React, { useState } from 'react';

/**
 * TaskForm Component
 * Handles the form for adding and editing tasks
 * 
 * Props:
 * - onSubmit: callback function when form is submitted
 * - initialData: optional initial task data for editing
 * - isLoading: boolean to show loading state
 */
const TaskForm = ({ onSubmit, initialData = null, isLoading = false }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [errors, setErrors] = useState({});

  // Validate form inputs
  const validateForm = () => {
    const newErrors = {};

    // Title is required and must have at least 3 characters
    if (!title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Task title must be at least 3 characters long';
    }

    // Description is optional but if provided, should be reasonable length
    if (description && description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate before submitting
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear errors and submit
    setErrors({});
    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    // Reset form if it's for adding new task
    if (!initialData) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-dark mb-4">
        {initialData ? 'Edit Task' : 'Add New Task'}
      </h2>

      {/* Title Input */}
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-dark mb-2">
          Task Title <span className="text-danger">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            // Clear error when user starts typing
            if (errors.title) {
              setErrors({ ...errors, title: '' });
            }
          }}
          placeholder="Enter task title"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition ${
            errors.title ? 'border-danger' : 'border-gray-300'
          }`}
          disabled={isLoading}
        />
        {errors.title && <p className="text-danger text-sm mt-1">{errors.title}</p>}
      </div>

      {/* Description Input */}
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-dark mb-2">
          Description (Optional)
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            // Clear error when user starts typing
            if (errors.description) {
              setErrors({ ...errors, description: '' });
            }
          }}
          placeholder="Enter task description"
          rows="3"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none transition ${
            errors.description ? 'border-danger' : 'border-gray-300'
          }`}
          disabled={isLoading}
        />
        <p className="text-gray-500 text-xs mt-1">{description.length}/500</p>
        {errors.description && (
          <p className="text-danger text-sm mt-1">{errors.description}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading
          ? 'Processing...'
          : initialData
          ? 'Update Task'
          : 'Add Task'}
      </button>
    </form>
  );
};

export default TaskForm;
