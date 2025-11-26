package Ems_Backend.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import Ems_Backend.Entity.Employee;
import Ems_Backend.Exception.ResourceNotFoundException;
import Ems_Backend.Repositary.EmployeeRepositary;
import Ems_Backend.dto.Employeedto;
import Ems_Backend.mapper.EmployeeMapper;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
@NoArgsConstructor
@AllArgsConstructor
@Service
public class EmsService {

	@Autowired
	EmployeeRepositary repo;
	
	public Employeedto addEmployee(Employeedto employeedto) {
		
	Employee employee=EmployeeMapper.maptoEmployee(employeedto);
          Employeedto savedemployee=   EmployeeMapper.maptoEmployeedto(repo.save(employee));
		return savedemployee;
	}
	public List<Employee> viewEmployees()
	{
		List<Employee> TotalEmployees=repo.findAll();
		return TotalEmployees;
	}
	public Employee employeeById(int id) {
		Employee employeebyid=repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Employee is not exist with the given id"));
		return employeebyid;
	}
	public Employee updateEmployee(int id,Employee updatedEmp) {
		
		Employee employee=repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Employee is not exist with the given id"));
	
		employee.setFirstname(updatedEmp.getFirstname());
		employee.setLastname(updatedEmp.getLastname());
		employee.setEmail(updatedEmp.getEmail());
		
		Employee emp=repo.save(employee);
		
		return emp;
		
	}
	public void deleteEmployee(int id) {
		
		repo.deleteById(id);
	}

	
}
