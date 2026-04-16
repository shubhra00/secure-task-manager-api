import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'react-hot-toast';
import api from './axios.js';

const TaskList = ({ onRefresh }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const { user } = useAuth();

  useEffect(() => {
    fetchTasks();
  }, [onRefresh]);

  const fetchTasks = async () => {
    try {
const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      toast.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setEditForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
await api.put(`/tasks/${editingId}`, editForm);
      toast.success('Task updated!');
      setEditingId(null);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return;
    try {
await api.delete(`/tasks/${id}`);
      toast.success('Task deleted!');
      fetchTasks();
    } catch (err) {
      toast.error('Failed to delete task');
    }
  };

  const priorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) return <div className="text-center py-8">Loading tasks...</div>;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">Your Tasks ({tasks.length})</h2>
        <button
          onClick={fetchTasks}
          className="mt-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
        >
          Refresh
        </button>
      </div>
      <div className="divide-y">
        {tasks.map((task) => (
          <div key={task._id} className="p-6 hover:bg-gray-50">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg">{task.title}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColor(task.priority)}`}>
                {task.priority.toUpperCase()}
              </span>
            </div>
            {task.description && <p className="text-gray-600 mb-4">{task.description}</p>}
            <div className="flex flex-wrap gap-2 mb-4 text-sm">
              <span className={`px-2 py-1 rounded-full ${statusColor(task.status)}`}>
                {task.status.replace('-', ' ').toUpperCase()}
              </span>
              {task.dueDate && (
                <span className="text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
              )}
              <span className="text-gray-500">Created: {new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(task)}
                className="text-blue-600 hover:underline text-sm"
              >
                {editingId === task._id ? 'Cancel' : 'Edit'}
              </button>
              <button
                onClick={() => handleDelete(task._id)}
                className="text-red-600 hover:underline text-sm"
              >
                Delete
              </button>
            </div>
            {editingId === task._id && (
              <form onSubmit={handleUpdate} className="mt-4 p-4 border rounded-lg bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="p-2 border rounded"
                    placeholder="Title"
                  />
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="p-2 border rounded"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Update
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
      {tasks.length === 0 && (
        <div className="text-center py-12 text-gray-500">
<p>No tasks yet. <a href="#create-task" className="text-blue-600 hover:underline">Create one</a>!</p>
        </div>
      )}
    </div>
  );
};

export default TaskList;

