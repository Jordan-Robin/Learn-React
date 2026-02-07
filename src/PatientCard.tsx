import type { Patient } from "./DashboardLayout";
import { MoodTracker } from "./MoodTracker";

interface PatientCardProps {
  patient: Patient;
  deletePatient: (patientId: number) => void;
}

export const PatientCard = ({ patient, deletePatient }: PatientCardProps) => {
  const { id, name, species, age, isVaccinated } = patient;

  return (
    <div>
      <h2>{name}</h2>
      <p>Species : {species}</p>
      <p>Age : {age} ans</p>
      <p>
        {isVaccinated ? <span>✅ Vacciné</span> : <span>❌ Non vacciné</span>}
      </p>
      <MoodTracker />
      <br />
      <br />
      <button
        type="button"
        onClick={() => {
          if (window.confirm(`Supprimer ${name} ?`)) {
            deletePatient(id);
          }
        }}
      >
        Supprimer
      </button>
    </div>
  );
};
