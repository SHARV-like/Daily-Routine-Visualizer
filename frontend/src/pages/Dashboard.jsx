import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Navbar from '../components/Navbar';
import ActivityModal from '../components/ActivityModal';
import ActivityChart from '../components/ActivityChart';
import ActivityList from '../components/ActivityList';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [activities, setActivities] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [viewMode, setViewMode] = useState('day'); // day, week, month
  const [showModal, setShowModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);

  useEffect(() => {
    fetchActivities();
    fetchStats();
  }, [selectedDate, viewMode]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      let url = '/activities';
      const params = new URLSearchParams();

      if (viewMode === 'day') {
        params.append('date', selectedDate);
      } else if (viewMode === 'week') {
        const startDate = new Date(selectedDate);
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 6);
        params.append('startDate', startDate.toISOString());
        params.append('endDate', endDate.toISOString());
      } else if (viewMode === 'month') {
        const startDate = new Date(selectedDate);
        startDate.setDate(1);
        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + 1);
        endDate.setDate(endDate.getDate() - 1);
        params.append('startDate', startDate.toISOString());
        params.append('endDate', endDate.toISOString());
      }

      if (params.toString()) {
        url += '?' + params.toString();
      }

      const response = await api.get(url);
      setActivities(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch activities');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      let url = '/activities/stats/summary';
      const params = new URLSearchParams();

      if (viewMode === 'day') {
        params.append('date', selectedDate);
      } else if (viewMode === 'week') {
        const startDate = new Date(selectedDate);
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 6);
        params.append('startDate', startDate.toISOString());
        params.append('endDate', endDate.toISOString());
      } else if (viewMode === 'month') {
        const startDate = new Date(selectedDate);
        startDate.setDate(1);
        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + 1);
        endDate.setDate(endDate.getDate() - 1);
        params.append('startDate', startDate.toISOString());
        params.append('endDate', endDate.toISOString());
      }

      if (params.toString()) {
        url += '?' + params.toString();
      }

      const response = await api.get(url);
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleAddActivity = () => {
    setEditingActivity(null);
    setShowModal(true);
  };

  const handleEditActivity = (activity) => {
    setEditingActivity(activity);
    setShowModal(true);
  };

  const handleDeleteActivity = async (id) => {
    if (!window.confirm('Are you sure you want to delete this activity?')) {
      return;
    }

    try {
      await api.delete(`/activities/${id}`);
      toast.success('Activity deleted successfully');
      fetchActivities();
      fetchStats();
    } catch (error) {
      toast.error('Failed to delete activity');
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingActivity(null);
    fetchActivities();
    fetchStats();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <button
            onClick={handleAddActivity}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-semibold transition"
          >
            + Add Activity
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">View:</label>
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 dark:bg-gray-700 dark:text-white"
              >
                <option value="day">Day</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Activities</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stats.totalActivities}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Duration</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {stats.totalDuration.toFixed(1)} hrs
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Categories</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {Object.keys(stats.categoryStats || {}).length}
              </p>
            </div>
          </div>
        )}

        {/* Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Time Allocation</h2>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <ActivityChart activities={activities} />
          )}
        </div>

        {/* Activity List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Activities</h2>
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <ActivityList
              activities={activities}
              onEdit={handleEditActivity}
              onDelete={handleDeleteActivity}
            />
          )}
        </div>
      </div>

      {showModal && (
        <ActivityModal
          activity={editingActivity}
          selectedDate={selectedDate}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default Dashboard;

