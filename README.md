# Task Tracker - React.js Web Application

A simple and clean Task Tracker web application built with React.js, featuring a responsive UI with Tailwind CSS and mock API integration.

## 📋 Features

- ✅ **Add Tasks**: Create new tasks with title and description
- ✏️ **Edit Tasks**: Modify existing tasks seamlessly
- 🗑️ **Delete Tasks**: Remove tasks you no longer need
- ✓ **Toggle Completion**: Mark tasks as completed or pending
- 🔍 **Filter Tasks**: View all, completed, or pending tasks
- 📊 **Task Statistics**: See total, completed, and pending task counts
- 🎨 **Responsive UI**: Clean design using Tailwind CSS
- ⚡ **Input Validation**: Proper form validation and error handling
- 💾 **Local Storage**: Persistent data storage using browser's localStorage

## 🏗️ Project Structure

```
Task Tracker/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.js        # Form component for adding/editing tasks
│   │   ├── TaskList.js        # Component to display list of tasks
│   │   └── TaskItem.js        # Individual task item component
│   ├── services/
│   │   └── api.js             # Mock API service with localStorage simulation
│   ├── App.js                 # Main app component with state management
│   ├── index.js               # React DOM entry point
│   └── index.css              # Global styles and Tailwind directives
├── package.json               # Project dependencies and scripts
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── README.md                  # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**

   ```bash
   cd "Task Tracker"
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm start
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

The application will automatically reload when you make changes.

## 📦 Dependencies

### Runtime

- **react** (^18.2.0): JavaScript library for building UIs with components
- **react-dom** (^18.2.0): React package for working with the DOM
- **axios** (^1.6.0): HTTP client for API requests

### Development

- **react-scripts** (5.0.1): Scripts and configuration used by Create React App
- **tailwindcss** (^3.3.0): Utility-first CSS framework
- **postcss** (^8.4.24): Tool for transforming CSS
- **autoprefixer** (^10.4.14): PostCSS plugin to parse CSS and add vendor prefixes

## 💡 Component Overview

### TaskForm.js

- Reusable form component for adding and editing tasks
- Features input validation for title and description
- Displays validation errors to the user
- Handles form submission and clearing

### TaskList.js

- Displays tasks with filtering capabilities
- Shows statistics (total, completed, pending tasks)
- Filter buttons to switch between views
- Empty state message when no tasks match filter

### TaskItem.js

- Individual task display with checkbox for completion toggle
- Edit and Delete action buttons
- Displays task metadata (creation date)
- Visual indicators for completed tasks (strikethrough text)

### api.js (Mock Backend)

- Simulates REST API endpoints using localStorage
- Functions: `fetchTasks`, `createTask`, `updateTask`, `deleteTask`, `toggleTaskStatus`
- Includes data validation and error handling
- Simulates network delay for realistic behavior

## 🔧 Usage

### Adding a Task

1. Enter task title (minimum 3 characters)
2. Optionally add a description (max 500 characters)
3. Click "Add Task" button
4. Task appears in the list

### Editing a Task

1. Click "Edit" button on a task
2. Modify title or description
3. Click "Update Task" to save changes
4. Click "Cancel Edit" to discard changes

### Deleting a Task

1. Click "Delete" button on a task
2. Confirm deletion in the popup dialog
3. Task is removed from the list

### Toggling Task Completion

1. Click the checkbox next to a task
2. Task visual changes to indicate completion status
3. Task moves to the appropriate filter category

### Filtering Tasks

- **All Tasks**: View all tasks regardless of completion status
- **Completed**: View only completed tasks
- **Pending**: View only pending tasks

## 🎯 Code Highlights

### State Management with Hooks

```javascript
const [tasks, setTasks] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [editingTask, setEditingTask] = useState(null);
```

### Effect Hook for Side Effects

```javascript
useEffect(() => {
  loadTasks();
}, []); // Runs once on mount
```

### Input Validation

```javascript
const validateForm = () => {
  const newErrors = {};
  if (!title.trim()) {
    newErrors.title = "Task title is required";
  }
  return newErrors;
};
```

### Error Handling

```javascript
try {
  const data = await fetchTasks();
  setTasks(data);
} catch (err) {
  setError("Failed to load tasks. Please try again.");
}
```

## 🎨 Tailwind CSS Customization

The application uses custom Tailwind color tokens:

- **primary**: Blue (#3b82f6) - Main action buttons
- **secondary**: Green (#10b981) - Completed tasks
- **danger**: Red (#ef4444) - Delete actions
- **warning**: Amber (#f59e0b) - Pending tasks
- **light**: Light gray (#f3f4f6) - Background
- **dark**: Dark gray (#1f2937) - Text/headers

## 🔐 Data Storage

Tasks are stored in the browser's `localStorage`:

- Data persists between page refreshes
- Each task has a unique ID generated using `Date.now()`
- Sample tasks are automatically loaded on first visit

## 🧪 Testing the Application

1. **Add multiple tasks** and verify they appear in the list
2. **Edit a task** and confirm changes are saved
3. **Toggle task completion** and verify visual changes
4. **Delete a task** and confirm removal
5. **Use filters** to verify correct task grouping
6. **Check statistics** for accuracy
7. **Test validation** by submitting empty forms
8. **Refresh the page** to verify data persistence

## 🚀 Performance Optimizations

- Conditional rendering for empty states
- Debounced error dismissal
- Efficient list rendering with unique keys
- Memoized callback functions (can be enhanced with useMemo/useCallback)

## 📝 Best Practices Implemented

✅ Functional components and React hooks
✅ Proper prop validation and typing (JSDoc comments)
✅ Comprehensive error handling
✅ Input validation
✅ Clean code organization with reusable components
✅ Accessibility attributes (aria-label, role)
✅ Responsive design
✅ Consistent naming conventions
✅ Detailed comments explaining logic
✅ Smooth UX with loading states and confirmation dialogs

## 🔄 Future Enhancement Ideas

- Add categories/tags to tasks
- Implement due dates and reminders
- Add priority levels
- Implement search functionality
- Add dark mode toggle
- Create task templates
- Add recurring tasks feature
- Implement data export/import
- Add animation transitions
- Connect to real backend API

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Built With

- React.js - JavaScript library for building UIs
- Tailwind CSS - Utility-first CSS framework
- JavaScript (ES6+) - Programming language
- HTML5 & CSS3 - Web standards

---

**Happy Task Tracking! 🎯**
