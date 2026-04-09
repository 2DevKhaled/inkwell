import { useState, useEffect } from "react";
import supabase from "./supabaseClient";
import Form from "./Form";
import "./App.css";
import Table from "./Table";

function App() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState("");
  // Fetching Data Books
  const fetchBooks = async () => {
    const { data, error } = await supabase.from("books").select("*");
    if (error) {
      console.log("Error Fetching", error);
    } else {
      setBooks(data);
    }
  };
  useEffect(() => {
    fetchBooks();
  }, []);
  ///////////////////////////////////
  return (
    <>
    <div>
    <p className="text-4xl text-white my-12">أضف، حدّث، وتابع حالة الكتب بسهولة</p>
    </div>
      <Form
        setNewBook={setNewBook}
        newBook={newBook}
        refreshBooks={fetchBooks}
      />
      <Table books={books} setBooks={setBooks} refreshBooks={fetchBooks} />
    </>
  );
}

export default App;
