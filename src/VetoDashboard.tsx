import { useOutletContext } from "react-router-dom";
import type { DashboardProps } from "./DashboardLayout";
import { PatientCard } from "./PatientCard";
import { useEffect, useRef } from "react";

export const VetoDashboard = () => {
  const { patients, deletePatient } = useOutletContext<DashboardProps>();
  const lastPatientRef = useRef<HTMLDivElement>(null);

  // Scroll vers le dernier patient quand la liste change
  useEffect(() => {
    if (lastPatientRef.current) {
      lastPatientRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [patients.length]);

  return (
    <>
      {patients.map((patient, index) => {
        const isLast = index === patients.length - 1;
        return (
          <div
            ref={isLast ? lastPatientRef : null}
            style={{
              borderBottom: "2px dashed #e0e0e0",
              paddingBottom: "15px",
              marginBottom: "15px",
            }}
            key={patient.id}
          >
            <PatientCard patient={patient} deletePatient={deletePatient} />
          </div>
        );
      })}
    </>
  );
};
