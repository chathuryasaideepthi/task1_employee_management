import axios from "axios";

const API_URL="http://localhost:5000/employees";

export const getEmployees=async()=>{
    const response=await axios.get(API_URL);
    return response.data.employees ;
}

export const addEmployee=async(employeeData)=>{
    const response=await axios.post(API_URL, employeeData);
    return response.data;
}

export const searchEmployees=async(query)=>{
    const response=await axios.get(
        `${API_URL}/search`,
        {
            params:{query}
        }
    );
    return response.data.employees;
};

export const updateEmployee = async (id, employeeData) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        employeeData
    );

    return response.data;
};

export const deleteEmployee = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};