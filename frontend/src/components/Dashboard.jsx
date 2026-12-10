import { useEffect, useState } from "react";
import { getEmployees,searchEmployees, deleteEmployee} from "../services/employeeService";
import EmployeeForm from "./EmployeeForm";

function Dashboard() {

    const [employees, setEmployees] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const data = await getEmployees();
            setEmployees(data);
        } catch (error) {
            console.log("Error fetching employees: ", error);
        }
    };

    const handleEmployeeAdded = async () => {
    await fetchEmployees();
    setShowForm(false);   
    };

    const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
        fetchEmployees();
        return;
    }

    try {
        const data = await searchEmployees(value);
        setEmployees(data);
    } catch (error) {
        console.log("Search failed:", error);
    }
};

const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
        await deleteEmployee(id);
        alert("Employee deleted successfully!");
        fetchEmployees();
    } catch (error) {
        console.log("Delete failed:", error);
    }
};

    return (
        <div className="dashboard">

            <header className="dashboard-header">
                <div>
                    <h1>Employee Management</h1>
                    <p>Manage your employees in one place</p>
                </div>

                <button className="add-button" onClick={()=>setShowForm(true)}>
                    Add Employee
                </button>
            </header>

            {showForm && (
                <EmployeeForm 
                selectedEmployee={selectedEmployee}
                onEmployeeAdded={handleEmployeeAdded} 
                />
            )}

            <section className="stats-container">

                <div className="stat-cards">
                    <h3>Total Employees</h3>
                    <h2>{employees.length}</h2>
                </div>

                <div className="stat-cards">
                    <h3>Departments</h3>
                    <h2>
                        {new Set(employees.map(emp => emp.department)).size}
                    </h2>
                </div>

            </section>

            {/* Employee Table */}
            <section className="employee-section">
                <h2>Employee List</h2>
                <input
                        type="text"
                        className="search-input"
                        placeholder="Search by Employee ID or Name..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                />

                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Mobile Number</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {employees.length > 0 ? (
                            employees.map(employee => (
                                <tr key={employee._id}>
                                    <td>{employee.employeeId}</td>
                                    <td>{employee.employeeName}</td>
                                    <td>{employee.email}</td>
                                    <td>{employee.department}</td>
                                    <td>{employee.mobileNumber}</td>
                                    <td><button className="edit-button"
                                    onClick={()=>{
                                        setSelectedEmployee(employee);
                                        setShowForm(true);
                                    }}>Edit</button>
                                    <button
                                        className="delete-button"
                                        onClick={() => handleDelete(employee._id)}>Delete
                                    </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">No employees found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>

        </div>
    );
}

export default Dashboard;
