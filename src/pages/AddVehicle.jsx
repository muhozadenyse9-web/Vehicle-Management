import { useForm } from 'react-hook-form';
import { createVehicle } from '../services/vehicleApi';

const AddVehicle = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await createVehicle(data);
      alert('Vehicle added successfully');
      // Optionally, redirect or refresh list
    } catch (err) {
      alert('Error adding vehicle');
    }
  };

  return (
    <div>
      <h2>Add New Vehicle</h2>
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
        {/* Add more fields as needed */}
        <button type="submit">Add Vehicle</button>
      </form>
    </div>
  );
};

export default AddVehicle;