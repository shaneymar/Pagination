import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {
  
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  useEffect(() => {

    const fetchData = async() => {
      try{
        const response = await fetch('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
        const data = await response.json();
        setEmployees(data);
        console.log(data);
      }
      catch(err){
        alert("failed to fetch data", err);
      }
    }

    fetchData()
  },[])


  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentEmployees = employees.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(employees.length/rowsPerPage);

  const handleNext  = ()=>{
    if(currentPage < totalPages){
      setCurrentPage((prev) => prev + 1);
    }
  }

  const handlePrevious = () => {
    if(currentPage > 1){
      setCurrentPage((prev) => prev -1)
    }
  }
  return (
   <div>
    <h1>Employee Data Table</h1>
    <table border="1">
    <thead style={{backgroundColor:'#04aa6d'}}>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
      </tr>
    </thead>
    <tbody>
      {currentEmployees.map((emp) => (
        <tr key={emp.id}>
          <td>{emp.id}</td>
          <td>{emp.name}</td>
          <td>{emp.email}</td>
          <td>{emp.role}</td>
        </tr>
      ))}
    </tbody>
    </table>

    <div style={{display:'flex', justifyContent:'center',alignItems:'center'}}>
      <button onClick={handlePrevious}>Previous</button>
        &nbsp;Page {currentPage} of {totalPages}&nbsp;
      <button onClick={handleNext}>Next</button>
    </div>
   </div>
  )
}

export default App
