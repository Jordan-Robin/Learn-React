import { useParams } from "react-router-dom";

export const ComponentWithParam = () => {
  const { id } = useParams<{ id: string }>();

  return <p>Patient avec id : {id}</p>;
};
