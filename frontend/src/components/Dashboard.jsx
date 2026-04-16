import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const Dashboard = () => {
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('list');
  const [refresh, setRefresh] = useState(0);

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-600">
            Welcome, <span className="font-semibold">{user?.name}</span> ({user?.role})
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'list' ? 'bg-blue-600 text-white' : 'bg-white border'}`}
          >
            Tasks
          </button>
          <button
            onClick={() => setActiveTab('create')}
            className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'create' ? 'bg-green-600 text-white' : 'bg-white border'}`}
          >
            New Task
          </button>
        </div>
      </div>

      {activeTab === 'list' && (
        <TaskList onRefresh={() => setRefresh(r => r + 1)} />
      )}
      {activeTab === 'create' && (
        <TaskForm onSuccess={() => {
          setActiveTab('list');
          setRefresh(r => r + 1);
        }} />
      )}
    </div>
  );
};

export default Dashboard;

