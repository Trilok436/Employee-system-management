import React, { useState } from "react";
import EmployeeService from "../Services/EmployeeService";
import { useNavigate } from "react-router-dom";

function AddEmployee() {
  const [employee, setEmployee] = useState({
    id: "",
    firstName: "",
    lastName: "",
    emailId: "",
  });

  const navigate = useNavigate();
  const handleChange = (e) => {
    const value = e.target.value;
    setEmployee({ ...employee, [e.target.name]: value });
  };
  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.saveEmployees(employee)
      .then((response) => {
        console.log("Employee data saved successfully", response.data);
        navigate("/employeeList");
      })
      .catch((error) => {
        console.log("Something went wrong", error);
      });
  };
  const reset = (e) => {
    e.preventDefault();
    setEmployee({
      id: "",
      firstName: "",
      lastName: "",
      emailId: "",
    });
  };
  return (
    <div className="flex max-w-2xl shadow border-b mx-auto bg-white">
      <div className="px-8 py-8 ">
        <div className="font-thin text-2xl tracking-wider">
          <h1>Add New Employee</h1>
        </div>
        <div className="items-center justify-center h-14 w-full my-4">
          <label className="block text-gray-600 text-sm font-normal">
            First Name
          </label>
          <input
            type="text"
            name="firstName"
            value={employee.firstName}
            onChange={(e) => handleChange(e)}
            className="h-10 w-96 border mt-2 px-2 py-2 "
          />
        </div>
        <div className="items-center justify-center h-14 w-full my-4">
          <label className="block text-gray-600 text-sm font-normal">
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            value={employee.lastName}
            onChange={(e) => handleChange(e)}
            className="h-10 w-96 border mt-2 px-2 py-2 "
          />
        </div>
        <div className="items-center justify-center h-14 w-full my-4">
          <label className="block text-gray-600 text-sm font-normal">
            Email ID
          </label>
          <input
            type="text"
            name="emailId"
            value={employee.emailId}
            onChange={(e) => handleChange(e)}
            className="h-10 w-96 border mt-2 px-2 py-2 "
          />
        </div>
        <div className="items-center justify-center space-x-4 pt-4 h-14 w-full my-4">
          <button
            onClick={saveEmployee}
            className="rounded text-white fond-semibold bg-green-400 hover:bg-green-800 py-2 px-2"
          >
            Save
          </button>
          <button
            onClick={reset}
            className="rounded text-white fond-semibold bg-red-400 hover:bg-red-800 py-2 px-2"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
export default AddEmployee;
