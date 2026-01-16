package com.TaskAchiever.employee.Service;

import com.TaskAchiever.employee.Entity.EmployeeEntity;
import com.TaskAchiever.employee.Model.Employee;
import com.TaskAchiever.employee.Repository.EmployeeRespository;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeServiceImp implements EmployeeService{
    public EmployeeRespository employeeRespository;

    public EmployeeServiceImp(EmployeeRespository employeeRespository){
        this.employeeRespository = employeeRespository;
    }

    @Override
    public Employee createEmployee(Employee employee) {
        EmployeeEntity employeeEntity = new EmployeeEntity();
        BeanUtils.copyProperties(employee, employeeEntity);
        employeeRespository.save(employeeEntity);
         return employee;
    }

    @Override
    public List<Employee> getAllEmployess() {

        return employeeRespository.findAll().stream().map(emp -> new Employee(emp.getId(), emp.getFirstName(), emp.getLastName(), emp.getEmailId())).collect(Collectors.toList());
    }

    @Override
    public boolean deleteEmployee(Long id) {
        EmployeeEntity employee = employeeRespository.findById(id).get();
        employeeRespository.delete(employee);
        return true;
    }

    @Override
    public Employee getEmployeeById(Long id) {
        EmployeeEntity employeeEntity = employeeRespository.findById(id).get();
        Employee employee = new Employee();
        BeanUtils.copyProperties(employeeEntity, employee);
        return employee;
    }

    @Override
    public Employee updateEmployee(Long id, Employee employee) {
        EmployeeEntity employeeEntity = employeeRespository.findById(id).get();
        employeeEntity.setEmailId(employee.getEmailId());
        employeeEntity.setFirstName(employee.getFirstName());
        employeeEntity.setLastName(employee.getLastName());
        employeeRespository.save(employeeEntity);
        return employee;
    }
}
