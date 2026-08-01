import './App.css';
import { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import SearchBar from './components/SearchBar';
import EmployeeForm from './components/MemberForm';
import EmployeeList from './components/MemberList';
import {
  getAllEmployees,
  deleteEmployee,
  updateEmployee,
  addEmployee,
} from './services/MemberService';

function App() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchText, setSearchText] = useState('');

  //============================================================================== //
  // --------------------Load all employees from the backend---------------------- //
  //============================================================================== //
  const loadEmployees = async () => {
    try {
      const response = await getAllEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  //============================================================================== //
  //------------------------ Save or update an employee //
  //============================================================================== //
  const saveEmployee = async (employee) => {
    try {
      if (employee && employee._id) {
        await updateEmployee(employee);
      } else {
        await addEmployee(employee);
      }
      await loadEmployees();
      setSelectedEmployee(null);
    } catch (error) {
      console.log(error);
    }
  };

  //============================================================================== //
  //------------------------------ Edit an employee ------------------------------ //
  //============================================================================== //
  const editEmployee = (employee) => {
    setSelectedEmployee(employee);
  };

  //============================================================================== //
  // ----------------------------Delete an employee -------------------------------//
  //============================================================================== //
  const removeEmployee = async (id) => {
    try {
      await deleteEmployee(id);
      await loadEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  //============================================================================== //
  // --------------------Filter employees based on search text --------------------//
  //============================================================================== //
  const filteredEmployees = employees.filter((employee) => {
    if (!searchText) return true;

  //============================================================================== // 
  // Normalize the search text and employee fields for case-insensitive comparison //
  //============================================================================== //
    const normalizedSearch = searchText.toString().toLowerCase();
    return (
      employee.MEMBER_ID?.toString().includes(normalizedSearch) ||
      employee.FULL_NAME?.toLowerCase().includes(normalizedSearch) ||
      employee.NIC?.toString().toLowerCase().includes(normalizedSearch)
    );
  });

  return (
    <div className="App">
      <NavBar />
      <SearchBar searchText={searchText} setSearchText={setSearchText} />
      <EmployeeForm selectedEmployee={selectedEmployee} saveEmployee={saveEmployee} />
      <EmployeeList
        employees={filteredEmployees}
        editEmployee={editEmployee}
        deleteEmployee={removeEmployee}
      />
    </div>
  );
}

export default App;
