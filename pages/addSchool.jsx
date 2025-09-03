import { useForm } from "react-hook-form";
import { useState } from "react";
import Navbar from "../components/Navbar";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email_id", data.email_id);
      formData.append("image", data.image[0]); // first file

      const res = await fetch("/api/addSchool", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        setMessage("✅ " + result.message);
        reset();
      } else {
        setMessage("❌ Error: " + result.error || "Something went wrong");
      }
    } catch (error) {
      setMessage("❌ Something went wrong");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-xl p-6 w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Add School</h2>

        <input
          {...register("name", { required: true })}
          placeholder="School Name"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.name && <p className="text-red-500">Name is required</p>}

        <textarea
          {...register("address", { required: true })}
          placeholder="Address"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.address && <p className="text-red-500">Address is required</p>}

        <input
          {...register("city", { required: true })}
          placeholder="City"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.city && <p className="text-red-500">City is required</p>}

        <input
          {...register("state", { required: true })}
          placeholder="State"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.state && <p className="text-red-500">State is required</p>}

        <input
          type="number"
          {...register("contact", { required: true, minLength: 10, maxLength: 10 })}
          placeholder="Contact Number"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.contact && <p className="text-red-500">Contact number must be 10 digits</p>}

        <input
          type="email"
          {...register("email_id", { required: true })}
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
        />
        {errors.email_id && <p className="text-red-500">Valid email required</p>}

        <input
          type="file"
          accept="image/*"
          {...register("image", { required: true })}
          className="w-full mb-3"
        />
        {errors.image && <p className="text-red-500">Image is required</p>}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add School
        </button>

        {message && <p className="mt-4 text-center">{message}</p>}
      </form>
    </div>
  );
}
