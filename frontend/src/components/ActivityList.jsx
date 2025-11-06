import { format } from 'date-fns';

const ActivityList = ({ activities, onEdit, onDelete }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        No activities found. Add your first activity to get started!
      </div>
    );
  }

  const getCategoryColor = (category) => {
    const colors = {
      Work: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Study: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Sleep: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      Exercise: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      Entertainment: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      Meals: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      Travel: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
      Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    };
    return colors[category] || colors.Other;
  };

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <div
          key={activity._id}
          className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-md transition"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {activity.name}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(activity.category)}`}>
                  {activity.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>
                  <strong>Duration:</strong> {activity.duration.toFixed(1)} hrs
                </span>
                <span>
                  <strong>Time:</strong>{' '}
                  {format(new Date(activity.startTime), 'HH:mm')} -{' '}
                  {format(new Date(activity.endTime), 'HH:mm')}
                </span>
                <span>
                  <strong>Date:</strong> {format(new Date(activity.date), 'MMM dd, yyyy')}
                </span>
              </div>
              {activity.notes && (
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 italic">
                  {activity.notes}
                </p>
              )}
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(activity)}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 px-3 py-1 rounded transition"
                title="Edit"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(activity._id)}
                className="text-red-600 hover:text-red-700 dark:text-red-400 px-3 py-1 rounded transition"
                title="Delete"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;

