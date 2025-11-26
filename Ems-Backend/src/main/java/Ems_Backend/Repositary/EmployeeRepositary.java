package Ems_Backend.Repositary;

import org.springframework.data.jpa.repository.JpaRepository;

import Ems_Backend.Entity.Employee;

public interface EmployeeRepositary extends JpaRepository<Employee,Integer> {

}
