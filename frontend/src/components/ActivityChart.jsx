import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const ActivityChart = ({ activities, type = 'doughnut' }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        No activities to display. Add some activities to see your time allocation chart.
      </div>
    );
  }

  // Calculate category totals
  const categoryTotals = {};
  activities.forEach(activity => {
    if (!categoryTotals[activity.category]) {
      categoryTotals[activity.category] = 0;
    }
    categoryTotals[activity.category] += activity.duration;
  });

  const categories = Object.keys(categoryTotals);
  const durations = Object.values(categoryTotals);

  // Color palette
  const colors = [
    '#3B82F6', // blue
    '#10B981', // green
    '#F59E0B', // amber
    '#EF4444', // red
    '#8B5CF6', // purple
    '#EC4899', // pink
    '#06B6D4', // cyan
    '#84CC16', // lime
  ];

  const chartColors = categories.map((_, index) => colors[index % colors.length]);

  const doughnutData = {
    labels: categories,
    datasets: [
      {
        label: 'Hours',
        data: durations,
        backgroundColor: chartColors,
        borderColor: chartColors,
        borderWidth: 2
      }
    ]
  };

  const barData = {
    labels: categories,
    datasets: [
      {
        label: 'Hours',
        data: durations,
        backgroundColor: chartColors,
        borderColor: chartColors,
        borderWidth: 1
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          padding: 15,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || context.raw;
            const total = durations.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value.toFixed(1)} hrs (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <div className="h-64 flex items-center justify-center">
      {type === 'doughnut' ? (
        <Doughnut data={doughnutData} options={options} />
      ) : (
        <Bar data={barData} options={{ ...options, plugins: { ...options.plugins, legend: { display: false } } }} />
      )}
    </div>
  );
};

export default ActivityChart;

