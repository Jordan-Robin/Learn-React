import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

export interface Patient {
  id: number;
  name: string;
  species: string;
  age: number;
  isVaccinated: boolean;
}

export interface DashboardProps {
  patients: Patient[];
  addPatient: (newPatient: Patient) => void;
  deletePatient: (patientId: number) => void;
}

export const DashboardLayout = () => {
  const [patients, setPatients] = useState<Patient[]>(() => {
    const fromStorage = localStorage.getItem("listePatients");
    return fromStorage ? JSON.parse(fromStorage) : [];
  });

  useEffect(() => {
    localStorage.setItem("listePatients", JSON.stringify(patients));
  }, [patients]);

  const addPatient = (newPatient: Patient) => {
    setPatients((prev) => [...prev, newPatient]);
  };

  const deletePatient = (patientId: number) => {
    setPatients((prev) => prev.filter((patient) => patient.id !== patientId));
  };

  return (
    <>
      <h1>Dashboard</h1>
      <Outlet context={{ patients, addPatient, deletePatient }} />
    </>
  );
};
