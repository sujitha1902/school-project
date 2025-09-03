// pages/showSchools.jsx
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/getSchools")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setSchools(data.data);
      });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Schools</h1>
      <div className="grid grid-cols-3 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="border p-4 rounded shadow">
            <h2 className="font-semibold">{school.name}</h2>
            <p>{school.address}, {school.city}, {school.state}</p>
            <p>📞 {school.contact}</p>
            <p>✉️ {school.email_id}</p>
           {school.image && (
<img
  src={`/schoolImages/${school.image}`}
  alt={school.name}
  className="mt-2 w-full h-40 object-cover rounded"
/>

)}

            
          </div>
        ))}
      </div>
    </div>
  );
}


