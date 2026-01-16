import React from "react";
import { useNavigate } from "react-router-dom";

const Employee = ({ employee, deleteEmployee }) => {
  const navigate = useNavigate();
  const editEmployee = (employee, id) => {
    navigate(`/updateEmployee/${id}`);
  };
  return (
    <tr key={employee.id}>
      <td className="text-left px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        <div className="text-sm text-gray-500">{employee.id}</div>
      </td>
      <td className="text-left px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        <div className="text-sm text-gray-500">{employee.firstName}</div>
      </td>
      <td className="text-left px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        <div className="text-sm text-gray-500">{employee.lastName}</div>
      </td>
      <td className="text-left px-6 py-4 whitespace-nowrap text-sm text-gray-900">
        <div className="text-sm text-gray-500">{employee.emailId}</div>
      </td>
      <td className="px-6 text-right py-4 whitespace-nowrap font-medium text-sm text-gray-900">
        <button
          onClick={(e, id) => editEmployee(employee, employee.id)}
          className="rounded bg-slate-600 hover:bg-slate-900 text-white px-4 py-2 font-semibold"
        >
          Edit
        </button>
        <button
          onClick={(e, id) => deleteEmployee(employee, employee.id)}
          className="ml-2  rounded bg-red-600 hover:bg-red-950 text-white px-4 py-2 font-semibold"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default Employee;
