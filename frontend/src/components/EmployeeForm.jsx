import {useState, useEffect} from "react";
import {addEmployee, updateEmployee} from "../services/employeeService";

function EmployeeForm({onEmployeeAdded, selectedEmployee}){
    const[formData,setFormData]=useState({
        employeeId:"",
        employeeName:"",
        email:"",
        department:"",
        mobileNumber:""
    });
    useEffect(()=>{
        if(selectedEmployee){
            setFormData({
                employeeId:selectedEmployee.employeeId,
                employeeName:selectedEmployee.employeeName,
                email:selectedEmployee.email,
                department:selectedEmployee.department,
                mobileNumber:selectedEmployee.mobileNumber
            });
        }
    },[selectedEmployee]);

    const [error,setError]=useState("");
    const handleChange=(e)=>{
        const{name, value}=e.target;
        setFormData({
            ...formData,
            [name]:value
        });
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            if (selectedEmployee) {
            await updateEmployee(selectedEmployee._id, formData);
            alert("Employee updated successfully!");
        } else {
            await addEmployee(formData);
            alert("Employee added successfully!");
        }
        setFormData({
            employeeId: "",
            employeeName: "",
            email: "",
            department: "",
            mobileNumber: ""
        });
        setError("");
        onEmployeeAdded();
        }catch(error){
            setError(
                error.response?.data?.message||"Failed to add employee"
            );
        }
    };
    return(
        <div className="form-container">
            <h2>Add New Employee</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee ID</label>
                    <input type="text" 
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    placeholder="Enter employee ID"
                    required />

                </div>
                <div className="form-group">
                    <label>Employee Name</label>
                    <input
                        type="text"
                        name="employeeName"
                        value={formData.employeeName}
                        onChange={handleChange}
                        placeholder="Enter employee name"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <input
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        placeholder="Enter department"
                        required
                    />
                </div>
                <div className="form-group">
                 <label>Mobile Number</label>
                 <input
                        type="text"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="Enter mobile number"
                        required
                    />
                </div>
                {error && <p className="error-message">{error}</p>}
                <button type="submit" className="add-button">
                    {selectedEmployee?"Updated Employee": "Save Employee"}
                </button>
            </form>
        </div>
    );
}
export default EmployeeForm;