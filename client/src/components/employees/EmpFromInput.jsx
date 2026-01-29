import { useForm } from "react-hook-form";
import { useSubmit } from "react-router";

import { useEffect, useMemo, useRef, useState } from "react";

import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Form from "../reuseable/Form";
import { toast } from "react-toastify";

let defaultValue = {};
const commonClass =
  "px-3 my-2 py-2 outline-none border w-full border-gray-300 rounded-[3px]";

export const Helper = ({ departments, employee, params }) => {
  return (
    <EmpFromInput
      departments={departments}
      employee={employee}
      params={params}
      deptRef={deptRef}
      empRef={empRef}
    />
  );
};

const EmpFromInput = ({ departments, employee, params, errorState }) => {
  const isFetching = errorState.loading;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    reset(employee);
  }, [employee]);

  const submit = useSubmit();

  const handlerEmployeeData = async (data) => {
    if (!params.id) data.id = (Math.random() * 10000).toFixed(0) + "";
    await submit(data, {
      method: params.id ? "PUT" : "POST",
      encType: "application/json",
      action: params.id ? `/employees/new/${params.id}` : "/employees/new",
    });
    toast.success(
      params.id
        ? "Employee updated successfully!"
        : "Emplyoee Added Sucessfull",
    );
  };

  const inputData = [
    {
      id: 1,
      type: "text",
      label: "firstName",
      title: "Enter Employee First Name",
      register: register,
      validation: {
        required: "Name is required",
        minLength: { value: 3, message: "Name must be at least 3 characters" },
      },
      errors: errors.firstName,
    },
    {
      id: 14,
      type: "text",
      label: "lastName",
      title: "Enter Employee Last Name",
      register: register,
      validation: {
        required: "Name is required",
        minLength: { value: 3, message: "Name must be at least 3 characters" },
      },
      errors: errors.lastName,
    },
    {
      id: 3,
      type: "email",
      label: "email",
      title: "Enter Your Email",
      register: register,
      validation: {
        required: "Email is required",
        pattern: {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          message: "Invalid email address",
        },
      },
      errors: errors.email,
    },
    {
      id: 4,
      type: "text",
      label: "phone",
      title: "Enter Your Phone Number",
      register: register,
      validation: {
        required: "Phone number is required",
        pattern: {
          value: /^\d{10}$/,
          message: "Phone number must be 10 digits",
        },
      },
      errors: errors.phone,
    },
    {
      id: 7,
      type: "text",
      label: "position",
      title: "Enter Current Position",
      register: register,
      validation: { required: "role of Employee is required" },
      errors: errors.position,
    },
    {
      id: 6,
      type: "text",
      label: "salary",
      title: "Enter Salary",
      register: register,
      validation: {
        required: "Salary is required",
        pattern: {
          value: /^\d{3,}$/,
          message: "Pleae Enter Correct Salary",
        },
      },
      errors: errors.salary,
    },
    {
      id: 5,
      type: "date",
      label: "hireDate",
      title: "Enter Establishe Date",
      register: register,
      validation: { required: "date are required" },
      errors: errors.date,
    },
  ];

  return (
    <>
      {errorState.message.map(
        (error, index) =>
          error !== "" && <Form.Error key={index} message={error} />,
      )}
      <form
        className="p-8"
        onSubmit={handleSubmit((data) => handlerEmployeeData(data))}
      >
        <div className=" mb-3 text-[14px] grid grid-cols-1 lg:grid-cols-2 lg:grid-flow-col lg:grid-rows-5 gap-3">
          {inputData.map((data) => (
            <Form.Input
              isSubmitting={isFetching || isSubmitting}
              key={data.id}
              info={data}
            />
          ))}
          <div>
            <Form.Lable title="Status" htmlFor="status"></Form.Lable>
            <select
              className={`${commonClass} ${errors.status ? "border-red-500" : "border-gray-300"}`}
              {...register("status", {
                required: "status is required",
              })}
              id="status"
              disabled={isFetching || isSubmitting}
            >
              {["Active", "On-Leave", "Under-Review"].map((val) => (
                <option key={val} value={val.toLowerCase()}>
                  {val}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Form.Lable title="Department" htmlFor="departmentId"></Form.Lable>
            <select
              className={`${commonClass} ${errors.status ? "border-red-500" : "border-gray-300"}`}
              {...register("departmentId")}
              id="departmentId"
              disabled={isFetching || isSubmitting}
            >
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-[14px] ">
          <Form.Lable title="Enter Address" htmlFor="address">
            {errors.address && (
              <Form.Error message="Please fill the all the Address field" />
            )}
          </Form.Lable>
          <div className="grid-cols-1 grid w-fit md:grid-cols-2 gap-x-5">
            <input
              disabled={isFetching || isSubmitting}
              type="text"
              className={`min-w-80 lg:min-w-100 ${commonClass} ${errors.address?.street ? "border-red-500" : "border-gray-300"}`}
              id="address"
              {...register("address.street", {
                required: "street are required",
              })}
              placeholder="123 Tech Street"
            />
            <input
              disabled={isFetching || isSubmitting}
              type="text"
              className={`min-w-80 lg:min-w-100 ${commonClass} ${errors.address?.city ? "border-red-500" : "border-gray-300"}`}
              {...register("address.city", { required: "city are required" })}
              placeholder="New York City"
            />
            <input
              disabled={isFetching || isSubmitting}
              type="text"
              className={`min-w-80 lg:min-w-100 ${commonClass} ${errors.address?.state ? "border-red-500" : "border-gray-300"}`}
              {...register("address.state", {
                required: "state are required",
              })}
              placeholder="New South Wales"
            />
            <input
              disabled={isFetching || isSubmitting}
              type="text"
              className={`min-w-80 lg:min-w-100 ${commonClass} ${errors.address?.zipCode ? "border-red-500" : "border-gray-300"}`}
              {...register("address.zipCode", {
                required: "zipCode are required",
              })}
              placeholder="SW1A 1AA"
            />
          </div>
          <div>
            <TextField
              isSubmitting={isFetching || isSubmitting}
              setValue={setValue}
              value={defaultValue.skills}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isFetching || isSubmitting}
          className="bg-[#f26522] ml-auto my-4 py-2 px-5 rounded-3xl text-[0.8em] text-white cursor-pointer focus:ring-4 focus:ring-blue-300 font-medium text-center inline-flex justify-center items-center"
        >
          {params.id ? (isSubmitting ? "Editing..." : "Edit Employee") : ""}
          {!params.id
            ? isSubmitting && !params.id
              ? "Department is Adding..."
              : "Add Department"
            : ""}
        </button>
      </form>
    </>
  );
};

export default EmpFromInput;

const TextField = ({ isSubmitting, setValue, value=[] }) => {
  const inpRef = useRef();
  const [skills, setSkills] = useState(value);

  const handleClick = () => {
    const currInp = inpRef.current.value.trim();
    if (inpRef.current.value.trim() === "") {
      inpRef.current.value = "";
      return;
    }
    const skill = skills.find(
      (skill) => skill.toLowerCase() === currInp.toLowerCase(),
    );
    if (skill) return;

    setValue("skills", [...skills, currInp]);
    setSkills((prev) => [...prev, currInp]);
    inpRef.current.value = "";
  };

  const handleDelete = (index) => {
    setSkills((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Form.Lable title="Skills" className="mt-30"></Form.Lable>
      <div className="border border-gray-300 w-fit px-3 my-2 py-2 ">
        <Stack direction="row" className="" spacing={1}>
          {skills.map((skill, index) => (
            <Chip
              key={index}
              label={skill}
              disabled={isSubmitting}
              onClick={handleClick}
              onDelete={() => handleDelete(index)}
            />
          ))}
        </Stack>

        <div className=" flex mt-2 items-center">
          <input
            disabled={isSubmitting}
            ref={inpRef}
            type="text"
            className="outline-none px-3 py-1 rounded-xs bg-gray-100 mr-2"
            placeholder="Enter Skills"
          />

          <button
            disabled={isSubmitting}
            type="button"
            onClick={handleClick}
            className="bg-primary text-white ml-auto text-xs py-2 px-4 cursor-pointer rounded-[5px]"
          >
            Add
          </button>
        </div>
      </div>
    </>
  );
};
