import { useRouteError } from "react-router-dom";
const Error = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <div>
      <h1> OOPS! Something went wrong</h1>
      <h2>{error.statusText}</h2>
      <h3> {error.status}</h3>
    </div>
  );
};
export default Error;
