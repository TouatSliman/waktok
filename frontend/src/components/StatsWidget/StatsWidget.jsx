const StatsWidget = ({ icon, label, value, unit }) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center space-x-2 mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-sm text-gray-600 font-medium">{label}</span>
      </div>
      <div className="flex items-baseline space-x-1">
        <span className="text-3xl font-bold text-gray-800">{value}</span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>
    </div>
  );
};

export default StatsWidget;
