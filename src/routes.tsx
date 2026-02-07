import { createBrowserRouter } from "react-router-dom";
import { AddPatientForm } from "./AddPatientForm";
import { PATHS } from "./paths";
import { ComponentWithParam } from "./ComponentWithParam";
import { VetoDashboard } from "./VetoDashboard";
import { App } from "./App";
import { DashboardLayout } from "./DashboardLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <h1>Bienvenue</h1> },
      {
        path: PATHS.DASHBOARD,
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <VetoDashboard />,
            // Envoi de données (le loader décompose directement le JSON)
            // A récupérer dans VetoDashboard avec useLoaderData()
            loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
          },
          {
            path: PATHS.ADD_PATIENT,
            element: <AddPatientForm />,
          },
        ],
      },
      { path: PATHS.PATIENT_DETAILS, element: <ComponentWithParam /> },
    ],
  },
]);
