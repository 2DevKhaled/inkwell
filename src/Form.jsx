import React from "react";
import supabase from "./supabaseClient";
import { motion } from "motion/react";
export default function Form({ setNewBook, newBook, refreshBooks }) {
  const addNewBook = async (e) => {
    e.preventDefault();

    const [title, author] = newBook.split("-").map((s) => s.trim());
    if (!title || !author) {
      alert("يرجى إدخال: اسم الكتاب / اسم المؤلف");
      return;
    }
    const { error } = await supabase
      .from("books")
      .insert([{ title, author, status: false }]);
    if (error) {
      console.log("Something Wrong", error);
    } else {
      setNewBook("");
      refreshBooks();
    }
  };
  return (
    <div>
      <form onSubmit={addNewBook} className="flex justify-evenly gap-2">
        <motion.input
        whileFocus={{scale:1.2 , x:40}}
        transition={{duration:.3}}
          type=""
          value={newBook}
          onChange={(e) => setNewBook(e.target.value)}
          className="mt-0.5  w-[400px] h-10 rounded border-zinc- shadow-sm sm:text-sm dark:bg-neutral-900 dark: dark:text-white px-4"
          placeholder="اسم الكتاب - اسم المؤلف"
        />
        <button> أضف الكتاب</button>
      </form>
    </div>
  );
}
