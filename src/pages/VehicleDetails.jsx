const VehicleDetails = () => {
  // assume vehicle data loaded
  const handleDelete = () => {
    if (window.confirm('Are you sure?')) {
      // delete logic
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Vehicle Details</h2>
      <ul className="divide-y divide-gray-200 mb-6">
        <li className="py-2 flex justify-between">
          <span className="font-medium">Plate Number:</span>
          <span className="text-gray-700">{vehicle.plateNumber}</span>
        </li>
        <li className="py-2 flex justify-between">
          <span className="font-medium">Manufacture:</span>
          <span className="text-gray-700">{vehicle.manufacture}</span>
        </li>
        {/* other fields */}
      </ul>
      <div className="flex space-x-3">
        <button
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
          onClick={handleDelete}
        >
          Delete Vehicle
        </button>
        <a
          href={`/vehicle/edit/${vehicle.id}`}
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
        >
          Edit Vehicle
        </a>
      </div>
    </div>
  );
};