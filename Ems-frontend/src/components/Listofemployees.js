import React, { useEffect, useState } from 'react'
import { deleteEmployee, listofEmployees } from "./Employeeservice"
import { useNavigate } from 'react-router-dom';


const Listofemployees = () => {


    const [employees, setemployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
getAllEmployees();
    }, [])

    function getAllEmployees() {
        listofEmployees().then((response) => {
            setemployees(response.data)
            console.log(response.data)
        }).catch((error) => {
            console.error(error);
        })
    }

    const handleadd = () => {

        navigate("/addemployee");
    }
    const handleupdate = (id) => {

        navigate(`/employees/updateemployee/${id}`)
    }
    const handledelete = (id) => {
        deleteEmployee(id).then(response => {

            getAllEmployees();
        })
    }
    return (
        <div className='.container'>
            <h1>Employees</h1>
            <button onClick={handleadd}> Add Employee</button>
            <table className="table table-striped table-bordered">

                <thead>
                    <tr>
                        <th>Employee Id</th>
                        <th>Firstname</th>
                        <th>Lastname</th>
                        <th>Email</th>
                        <th>Update/Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employees.map((eachemployee) => {

                            return <tr key={eachemployee.id}>
                                <td>{eachemployee.id}</td>
                                <td>{eachemployee.firstname}</td>
                                <td>{eachemployee.lastname}</td>
                                <td>{eachemployee.email}</td>
                                <td><button onClick={() => handleupdate(eachemployee.id)}>Update</button> <button onClick={() => handledelete(eachemployee.id)}>Delete</button></td>

                            </tr>
                        })
                    }
                    <tr></tr>

                </tbody>

            </table>

        </div>
    )
}

export default Listofemployees;