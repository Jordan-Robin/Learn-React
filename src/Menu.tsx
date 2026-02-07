import { Link } from "react-router-dom";

export const Menu = () => {
  return (
    <>
      <Link to="/">Accueil</Link>
      <br />
      <Link to="/dashboard">Accès au dashboard</Link>
      <br />
      <Link to="/dashboard/add-patient">Ajouter un patient</Link>
    </>
  );
};
