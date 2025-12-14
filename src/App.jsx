// App.jsx
import { useState, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import AddBook from './AddBook';
import './App.css';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

ModuleRegistry.registerModules([AllCommunityModule]);

// YOUR REAL FIREBASE URL
const BASE_URL = "https://bookstore-dcadf-default-rtdb.firebaseio.com/books";

function App() {
  const [books, setBooks] = useState([]);

  const [colDefs] = useState([
    { field: 'title', sortable: true, filter: true },
    { field: 'author', sortable: true, filter: true },
    { field: 'year', sortable: true, filter: true },
    { field: 'isbn', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    {
      headerName: '',
      field: 'id',
      width: 90,
      cellRenderer: params =>
        <IconButton onClick={() => deleteBook(params.value)} size="small" color="error">
          <DeleteIcon />
        </IconButton>
    }
  ]);

  useEffect(() => {
    fetchBooks();
  }, []);

  // GET all books
  const fetchBooks = () => {
    fetch(`${BASE_URL}.json`)
      .then(response => response.json())
      .then(data => {
        if (data) {
          addKeys(data);
        } else {
          setBooks([]); // empty DB
        }
      })
      .catch(err => console.error(err));
  };

  // Add Firebase keys (same as Todo example)
  const addKeys = (data) => {
    if (!data) return; // safety check

    const keys = Object.keys(data);
    const bookArray = Object.values(data).map((item, idx) =>
      Object.defineProperty(item, "id", { value: keys[idx] })
    );

    setBooks(bookArray);
  };

  // POST new book
  const addBook = (newBook) => {
    fetch(`${BASE_URL}.json`, {
      method: "POST",
      body: JSON.stringify(newBook)
    })
      .then(() => fetchBooks())
      .catch(err => console.error(err));
  };

  // DELETE book
  const deleteBook = (id) => {
    fetch(`${BASE_URL}/${id}.json`, {
      method: "DELETE"
    })
      .then(() => fetchBooks())
      .catch(err => console.error(err));
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar>

      <AddBook addBook={addBook} />

      <div className="ag-theme-quartz" style={{ height: 500, width: 900, margin: "20px auto" }}>
        <AgGridReact
          rowData={books}
          columnDefs={colDefs}
        />
      </div>
    </>
  );
}

export default App;
