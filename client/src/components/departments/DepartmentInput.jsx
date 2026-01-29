import { useForm } from "react-hook-form";
import { useSubmit } from "react-router";
import ErrorComponent from "../common/ErrorComponent";
import Form from "../reuseable/Form";
import { toast } from "react-toastify";
import { useEffect } from "react";

const commonClass =
  "px-3 my-2 py-2 outline-none border w-full border-gray-300 rounded-[3px]";

const DepartmentInput = ({
  deptId,
  department,
  departments,
  employees,
  errorState,
}) => {
  const isFetching = errorState.loading;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    reset(department);
  }, [department]);

  const submit = useSubmit();

  const handleDepartmentData = async (data) => {
    if (!deptId) data.id = (Math.random() * 10000).toFixed(0) + "";
    await submit(data, {
      method: deptId ? "PUT" : "POST",
      encType: "application/json",
    });
    toast.success(
      deptId
        ? "Department updated successfully!"
        : "Department Added Sucessfull",
    );
  };

  const inputData = [
    {
      id: 1,
      type: "text",
      label: "name",
      title: "Enter Department Name",
      register: register,
      validation: {
        required: "Name is required",
        minLength: { value: 3, message: "Name must be at least 3 characters" },
        validate: (value) => {
          if (deptId) return true;
          const exists = departments.some(
            (dept) => dept.name.toLowerCase() === value.toLowerCase().trim(),
          );
          return exists ? "This department name already exists" : true;
        },
      },
      errors: errors.name,
    },
    {
      id: 3,
      type: "text",
      label: "location",
      title: "Enter Location",
      register: register,
      validation: { required: "location is required" },
      errors: errors.location,
    },
    {
      id: 4,
      type: "number",
      label: "budget",
      title: "Enter Budget",
      register: register,
      validation: {
        required: "Budget is required",
        min: {
          value: 100000,
          message: "Budget must be at least 100,000",
        },
        max: {
          value: 800000,
          message: "Budget cannot exceed 800,000",
        },
      },
      errors: errors.budget,
    },
    {
      id: 5,
      type: "date",
      label: "establishedDate",
      title: "Enter Establishe Date",
      register: register,
      validation: { required: "date are required" },
      errors: errors.establishedDate,
    },
    {
      id: 7,
      type: "text",
      label: "totalEmployees",
      title: "Enter Number of Employees",
      register: register,
      validation: {
        required: "number of employee is required",
        valueAsNumber: true,
      },
      errors: errors.totalEmployees,
    },
    {
      id: 6,
      type: "text",
      label: "managerId",
      title: "Enter Manager Id",
      register: register,
      validation: {
        required: "Manager selection is required",
        validate: (value) => {
          const exists = employees.some((emp) => emp.id == value);
          return exists
            ? true
            : "Selected Manager does not exist in our records";
        },
      },
      errors: errors.managerId,
    },
  ];

  console.log(errorState.message);
  return (
    <>
      {errorState.message.map(
        (error, index) =>
          error !== "" && <Form.Error key={index} message={error} />,
      )}
      <form
        className="p-8"
        onSubmit={handleSubmit((data) => handleDepartmentData(data))}
      >
        <div className="mt-8 mb-3 text-[14px] grid grid-cols-1 lg:grid-cols-2 lg:grid-flow-col lg:grid-rows-4 gap-3">
          {inputData.map((data) => (
            <Form.Input
              isSubmitting={isFetching || isSubmitting}
              key={data.id}
              info={data}
            />
          ))}
          <div>
            <Form.Lable htmlFor="status" title="Speciality">
              Speciality
              {errors.speciality && (
                <Form.Error message={errors.speciality.message} />
              )}
            </Form.Lable>
            <select
              disabled={isFetching || isSubmitting}
              className={`${commonClass} ${errors.status ? "border-red-500" : "border-gray-300"}`}
              {...register("status", {
                required: "status is required",
              })}
              id="status"
            >
              <option value="active">Active</option>
              <option value="inActive">In-Active</option>
              <option value="underReview">Under-Review</option>
            </select>
          </div>
        </div>
        <div className="text-[14px]">
          <Form.Lable htmlFor="description" title="Enter Description">
            {errors.description && (
              <Form.Error message={errors.description.message} />
            )}
          </Form.Lable>
          <textarea
            disabled={isFetching || isSubmitting}
            {...register("description", {
              required: "description is required",
            })}
            className={`${commonClass} ${errors.description ? "border-red-500" : "border-gray-300"} h-25 `}
            placeholder="write about Department"
            id="description"
          ></textarea>
        </div>

        <button
          disabled={isFetching || isSubmitting}
          type="submit"
          className="bg-[#f26522] ml-auto my-4 py-2 w-33 rounded-3xl text-[0.8em] text-white cursor-pointer focus:ring-4 focus:ring-blue-300 font-medium text-center inline-flex justify-center items-center"
        >
          {" "}
          {deptId
            ? isSubmitting
              ? "Deptartment Edited..."
              : "Save Department"
            : ""}
          {!deptId
            ? isSubmitting
              ? "Adding Department..."
              : "Add Department"
            : ""}
        </button>
      </form>
    </>
  );
};

export default DepartmentInput;
