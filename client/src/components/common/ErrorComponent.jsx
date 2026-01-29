const ErrorComponent = ({ message }) => {
  return (
    <div className="flex rounded-xl flex-col justify-center items-center w-[80%] mx-auto py-10 bg-amber-200">
      <p className="text-3xl font-semibold">{message}</p>
    </div>
  );
};

export default ErrorComponent;
