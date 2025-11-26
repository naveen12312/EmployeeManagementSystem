package Ems_Backend.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import Ems_Backend.Entity.Employee;
import Ems_Backend.Service.EmsService;
import Ems_Backend.dto.Employeedto;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/employees")

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class EmsController {

	@Autowired
	EmsService service;
	
	@GetMapping
	public List<Employee> viewEmployees(){
		
		List<Employee> view=service.viewEmployees();
		
		return view;
	}
	
	@PostMapping
	public Employeedto addEmployee(@RequestBody Employeedto employee)
	{
		Employeedto emp=service.addEmployee(employee);
		return emp;
	}
	
	
	
	@GetMapping("/{id}")
	public Employee viewEmployee(@PathVariable int id) {
		Employee viewById=service.employeeById(id);
		return viewById;
		
	}
	@DeleteMapping("/{id}")
	public void deleteEmployee(@PathVariable int id ) {
		
		service.deleteEmployee(id);
	}
	@PutMapping("/{id}")
	public Employee updateEmployee1(@PathVariable int id,@RequestBody Employee employee) {
		
		Employee emp=service.updateEmployee(id, employee);
		return emp;
	}
	
}
