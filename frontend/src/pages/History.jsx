import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import Navbar from '../components/Navbar';
import ActivityChart from '../components/ActivityChart';
import ActivityList from '../components/ActivityList';
import api from '../utils/api';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const History = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(format(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchActivities();
  }, [startDate, endDate, category]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append('startDate', startDate);
      params.append('endDate', endDate);
      if (category) {
        params.append('category', category);
      }

      const response = await api.get(`/activities?${params.toString()}`);
      setActivities(response.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch activities');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = () => {
    if (activities.length === 0) {
      toast.error('No activities to export');
      return;
    }

    const headers = ['Name', 'Category', 'Duration (hrs)', 'Start Time', 'End Time', 'Date', 'Notes'];
    const rows = activities.map(activity => [
      activity.name,
      activity.category,
      activity.duration.toFixed(2),
      format(new Date(activity.startTime), 'HH:mm'),
      format(new Date(activity.endTime), 'HH:mm'),
      format(new Date(activity.date), 'yyyy-MM-dd'),
      activity.notes || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `activities_${startDate}_${endDate}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('CSV exported successfully');
  };

  const exportPDF = () => {
    if (activities.length === 0) {
      toast.error('No activities to export');
      return;
    }

    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(18);
    doc.text('Activity History Report', 14, 20);
    
    // Add date range
    doc.setFontSize(12);
    doc.text(`Period: ${format(new Date(startDate), 'MMM dd, yyyy')} - ${format(new Date(endDate), 'MMM dd, yyyy')}`, 14, 30);
    
    // Prepare table data
    const tableData = activities.map(activity => [
      activity.name,
      activity.category,
      activity.duration.toFixed(2),
      format(new Date(activity.startTime), 'HH:mm'),
      format(new Date(activity.endTime), 'HH:mm'),
      format(new Date(activity.date), 'MMM dd, yyyy'),
      activity.notes || '-'
    ]);

    doc.autoTable({
      head: [['Name', 'Category', 'Duration (hrs)', 'Start', 'End', 'Date', 'Notes']],
      body: tableData,
      startY: 40,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [59, 130, 246] }
    });

    // Calculate totals
    const totalDuration = activities.reduce((sum, act) => sum + act.duration, 0);
    doc.setFontSize(12);
    doc.text(`Total Activities: ${activities.length}`, 14, doc.lastAutoTable.finalY + 10);
    doc.text(`Total Duration: ${totalDuration.toFixed(2)} hours`, 14, doc.lastAutoTable.finalY + 16);

    doc.save(`activities_${startDate}_${endDate}.pdf`);
    toast.success('PDF exported successfully');
  };

  const categories = ['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Meals', 'Travel', 'Other'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Activity History</h1>
          <div className="flex gap-2">
            <button
              onClick={exportCSV}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition"
            >
              Export CSV
            </button>
            <button
              onClick={exportPDF}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
            >
              Export PDF
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Start Date:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">End Date:</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 dark:bg-gray-700 dark:text-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Activities</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{activities.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Duration</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {activities.reduce((sum, act) => sum + act.duration, 0).toFixed(1)} hrs
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Average per Day</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {activities.length > 0
                  ? (activities.reduce((sum, act) => sum + act.duration, 0) / 
                     Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)))).toFixed(1)
                  : 0} hrs
              </p>
            </div>
          </div>
        </div>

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
            <ActivityList activities={activities} />
          )}
        </div>
      </div>
    </div>
  );
};

export default History;

