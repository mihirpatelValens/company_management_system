import { useRouteError } from "react-router";
import Navigation from "./Navigation";
const ErrorBoundary = ({ message }) => {
  const error = useRouteError();
  console.log(error);

  if (error?.message) message = error.message;

  if (error?.status === 404)
    message = error.data || "Could not find resource or page.";

  if (!message) message = "Something goes wrong!";

  return (
    <>
      <Navigation />
      <div className="flex rounded-xl flex-col justify-center items-center w-[80%] mx-auto py-10 bg-amber-200">
        <p className="text-3xl font-semibold">{message}</p>
      </div>
    </>
  );
};

export default ErrorBoundary;
