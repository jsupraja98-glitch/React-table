import { useState } from "react";
import "./App.css";

function App() {
  
  const data = [
    { id: 1, name: "Vaishu", age: 24 },
    { id: 2, name: "Madhu", age: 22 },
    { id: 3, name: "Luxme", age: 28 },
    { id: 4, name: "Harini", age: 21 },
    { id: 5, name: "Dharshan", age: 30 },
    { id: 6, name: "Jashwanth", age: 26 },
    { id: 7, name: "Varshini", age: 29 },
    { id: 8, name: "Pooja", age: 23 },
    { id: 9, name: "Vinusha", age: 27 },
    { id: 10, name: "Thanusha", age: 25 }
  ];

  const rowsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(1);

  
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;

  
  const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(data.length / rowsPerPage);

  return (
    <div className="container">
      <h2>React Table with Pagination</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {currentRows.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
