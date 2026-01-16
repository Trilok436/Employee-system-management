package com.TaskAchiever.employee.Repository;

import com.TaskAchiever.employee.Entity.EmployeeEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRespository extends JpaRepository<EmployeeEntity, Long> {
}
