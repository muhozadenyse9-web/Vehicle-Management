import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteVehicle } from '../services/vehicleApi';

const Home = () => {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation(deleteVehicle, {
    onSuccess: () => {
      queryClient.invalidateQueries(['vehicles']);
    },
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      deleteMutation.mutate(id);
    }
  };

  // Assume vehicles data is fetched and available
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Vehicle List</h1>
      {vehicles.length === 0 ? (
        <p className="text-gray-600">No vehicles found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border rounded-lg shadow-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">Plate Number</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">Manufacture</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">Model</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:underline">
                    <a href={`/vehicle/${vehicle.id}`}>{vehicle.plateNumber}</a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{vehicle.manufacture}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{vehicle.model}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">{vehicle.year}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center space-x-2">
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded text-sm"
                      onClick={() => handleDelete(vehicle.id)}
                    >
                      Delete
                    </button>
                    <a
                      href={`/vehicle/edit/${vehicle.id}`}
                      className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-3 rounded text-sm"
                    >
                      Edit
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};