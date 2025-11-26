package Ems_Backend.mapper;

import Ems_Backend.Entity.Employee;
import Ems_Backend.dto.Employeedto;

public class EmployeeMapper {
	
	public static Employeedto maptoEmployeedto(Employee employee) {
		
		return new Employeedto(
				
				employee.getId(),
				employee.getFirstname(),
				employee.getLastname(),
				employee.getEmail()
				
				);
	}

	public static Employee maptoEmployee(Employeedto employee) {
		
		return new Employee(
			employee.getId(),
			employee.getFirstname(),
			employee.getLastname(),
			employee.getEmail()
			);
		}
	}

