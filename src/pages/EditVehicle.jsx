import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { getVehicleById, updateVehicle } from '../services/vehicleApi';
import { useForm } from 'react-hook-form';

const EditVehicle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: vehicle } = useQuery(['vehicle', id], () => getVehicleById(id));
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  const updateMutation = useMutation((data) => updateVehicle(id, data), {
    onSuccess: () => {
      alert('Vehicle updated');
      navigate(`/vehicle/${id}`);
    },
  });

  // Populate form when vehicle data loads
  React.useEffect(() => {
    if (vehicle) {
      setValue('manufacture', vehicle.manufacture);
      setValue('model', vehicle.model);
      setValue('year', vehicle.year);
      setValue('color', vehicle.color);
      setValue('fuelType', vehicle.fuelType);
    }
  }, [vehicle, setValue]);

  const onSubmit = (data) => {
    updateMutation.mutate(data);
  };

  if (!vehicle) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Vehicle</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Manufacture:</label>
          <input {...register('manufacture', { required: true })} />
          {errors.manufacture && <span>This field is required</span>}
        </div>
        <div>
          <label>Model:</label>
          <input {...register('model', { required: true })} />
          {errors.model && <span>This field is required</span>}
        </div>
        <div>
          <label>Year:</label>
          <input
            type="number"
            {...register('year', { required: true, min: 1900, max: new Date().getFullYear() })}
          />
          {errors.year && <span>Enter a valid year</span>}
        </div>
        {/* Add other fields as necessary */}
        <button type="submit">Save Changes</button>
      </form>
    </div>
    
  );
};

export default EditVehicle;