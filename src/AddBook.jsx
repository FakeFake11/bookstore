// AddBook.jsx
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

function AddBook({ addBook }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    year: "",
    isbn: "",
    price: ""
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    addBook(book);

    setBook({
      title: "",
      author: "",
      year: "",
      isbn: "",
      price: ""
    });
  };

  return (
    <Stack direction="row" spacing={2} sx={{ m: 2, justifyContent: "center" }}>
      <TextField label="Title" name="title" value={book.title} onChange={handleChange} />
      <TextField label="Author" name="author" value={book.author} onChange={handleChange} />
      <TextField label="Year" name="year" value={book.year} onChange={handleChange} />
      <TextField label="ISBN" name="isbn" value={book.isbn} onChange={handleChange} />
      <TextField label="Price" name="price" value={book.price} onChange={handleChange} />

      <Button variant="contained" onClick={handleAdd}>Add Book</Button>
    </Stack>
  );
}

export default AddBook;
