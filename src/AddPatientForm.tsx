import { useState } from "react";
import type { DashboardProps, Patient } from "./DashboardLayout";
import { useNavigate, useOutletContext } from "react-router-dom";
import { PATHS } from "./paths";

export const AddPatientForm = () => {
  const { addPatient } = useOutletContext<DashboardProps>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<Omit<Patient, "id">>({
    name: "",
    species: "",
    age: 0,
    isVaccinated: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    let finalValue: string | number | boolean = value;

    if (type == "number") {
      finalValue = Number(value);
    } else if (type == "checkbox") {
      finalValue = checked;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addPatient({
      ...formData,
      id: Date.now(),
    });

    navigate(`/${PATHS.DASHBOARD}`);
  };

  return (
    <div style={{ marginBottom: "20px", padding: "10px", border: "1px solid" }}>
      <h3>Nouvelle Admission</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoFocus
          />
        </label>
        <br />
        <label>
          Species
          <input
            type="text"
            name="species"
            value={formData.species}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Age
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Vacciné
          <input
            type="checkbox"
            name="isVaccinated"
            checked={formData.isVaccinated}
            onChange={handleChange}
          />
        </label>
        <br />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
};
