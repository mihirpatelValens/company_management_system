import { useNavigate, useNavigation } from "react-router";

const commonClass =
  "px-3 my-2 py-2 outline-none border w-full border-gray-300 rounded-[3px]";

const Form = () => {
  return <div>Form</div>;
};

export default Form;

const FormHeader = ({ id, title1, title2 }) => {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  return (
    <div className="relative px-5 max-lg:flex justify-between max-sm:flex-col py-2 bg-gray-4 my-3 text-center">
      <div className="lg:absolute right-0 top-3">
        <button
          disabled={isSubmitting}
          className="px-5 py-2 bg-[#f26522] text-white font-semibold rounded-xs cursor-pointer"
          onClick={() =>
            navigate(
              title1.toLowerCase().includes("department")
                ? "/departments"
                : "/employees",
            )
          }
        >
          Back
        </button>
      </div>
      <h1 className="text-3xl text-gray-700 font-bold">
        {id ? title2 : title1}
      </h1>
    </div>
  );
};

const Input = ({ isSubmitting, info }) => {
  const { type, label, title, register, errors, validation } = info;
  return (
    <div>
      <label htmlFor={label} className="text-gray-700">
        {title}
      </label>
      {errors && <ErrorSpan message={errors.message} />}
      <input
        disabled={isSubmitting}
        type={type}
        className={`${commonClass} ${errors ? "border-red-500" : "border-gray-300"}`}
        id={label}
        {...register(label, validation)}
        placeholder={label}
      />
    </div>
  );
};

const Lable = ({ children, title, ...props }) => {
  return (
    <label {...props} className="text-gray-700">
      {title}
      {children}
    </label>
  );
};

const ErrorSpan = ({ message }) => (
  <span className="text-red-500 ml-3 text-sm">* {message}</span>
);

Form.Header = FormHeader;
Form.Input = Input;
Form.Lable = Lable;
Form.Error = ErrorSpan;
