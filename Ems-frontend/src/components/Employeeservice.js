import axios from "axios";

const Response_Api_Base_Url="http://localhost:8080/api/employees"

export const listofEmployees=()=> axios.get(Response_Api_Base_Url);
export const addanEmployee=(employee)=>axios.post(Response_Api_Base_Url,employee);
export const getanEmployee=(id)=>axios.get(Response_Api_Base_Url+"/"+id)
export const updateEmployee=(id,employee)=>axios.put(Response_Api_Base_Url+"/"+id,employee,)
export const deleteEmployee=(id)=>axios.delete(Response_Api_Base_Url+"/"+id)

