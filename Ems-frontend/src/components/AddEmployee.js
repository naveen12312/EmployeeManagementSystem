import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { addanEmployee, getanEmployee, updateEmployee } from './Employeeservice';
import { useParams } from 'react-router-dom';


const AddEmployee = () => {
    const[firstname,setfirstname]=useState("");
    const[lastname,setlastname]=useState("");
    const[email,setemail]=useState("");

    const[errors,seterrors]=useState({
      firstname:"",lastname:"",email:""
    });
const navigate =useNavigate();
const {id}=useParams();


    function handlesubmit(e) {

        e.preventDefault();
        console.log({ firstname, lastname, email });
        const employee=({ firstname, lastname, email });

       if(validateform())
     {
         if(id){

          updateEmployee(id,employee).then((response)=>{

            console.log(response.data)
            navigate("/employees")
          }).catch((error)=>{
            console.log(error)
          })
        }
        else{

           addanEmployee(employee).then((response)=>{
    console.log(response.data)
     navigate("/employees")
  }).catch(error=>{
    console.log("error")
  })

        }
        
 

    }
     }

    function pageTitle(){

          if(id){
      return  <h1>UpdateEmployee</h1>
      }
      else{
       return <h1>AddEmployee</h1>
      }
    }

useEffect(()=>{

if(id){
  getanEmployee(id).then((response)=>{

    setfirstname(response.data.firstname);
    setlastname(response.data.lastname);
    setemail(response.data.email);
  }).catch((error)=>{
    console.log(error);
  })
  }
},[id])

function validateform(){
let valid=true;

const errorscopy={...errors}

if(firstname.trim()){

  errorscopy.firstname="";
}
else{
  valid=false;
  errorscopy.firstname="Firstname is required"
}

if(lastname.trim()){

  errorscopy.lastname=""
}
else{
  valid=false;
  errorscopy.lastname="lastname is required"
}

if(email.trim()){

  errorscopy.email=""
}
else{
  valid=false;
  errorscopy.email="email is required"
}

seterrors(errorscopy);

return valid;


}

  return (
    <div>
    {
  pageTitle()
    }
        <form >
            <label>Firstname</label>
            <br/>
            <input type='text' className={`formcontrol ${errors.firstname ? "isinvalid" : ""}`} placeholder='Enter your firstname' value={firstname} onChange={(e)=>{setfirstname(e.target.value) }}/>

            {errors.firstname &&<div className='invalidfeedback' style={{color:"red"}}>{errors.firstname}</div>}
            <br/>
            <label>Lastname</label>
            <br/>
             <input type='text' placeholder='Enter your lastname' value={lastname} onChange={(e)=>{setlastname(e.target.value) }}/>
            {errors.lastname &&<div className='invalidfeedback' style={{color:"red"}}>{errors.lastname}</div>}
            <br/>
            <label>Email</label>
            <br/>
             <input type='email' placeholder='Enter your email' value={email} onChange={(e)=>{setemail(e.target.value) }}/>
              {errors.email &&<div className='invalidfeedback' style={{color:"red"}}>{errors.email}</div>}
<br/><br/>
<button onClick={handlesubmit}>Submit</button>
        </form>
    </div>
  )
}

export default AddEmployee