const express=require("express");

const router=express.Router();

const{addEmployee, getEmployees, searchEmployees,updateEmployee, deleteEmployee}=require("../controller/employeeController");

router.post("/",addEmployee);

router.get("/",getEmployees);

router.put("/:id",updateEmployee);

router.delete("/:id",deleteEmployee);

router.get("/search",searchEmployees);

module.exports=router;