import React, { useEffect, useState } from "react";
import BookCard from "../BookCard/BookCard";

const Books = () => {
  const [book, setBook] = useState([]);

  useEffect(() => {
    fetch("books.json")
      .then((res) => res.json())
      .then((data) => setBook(data));
  }, []);
  return (
    <div>
      <div className="py-20">
        <div className="container-2">
          <h1 className="text-center mb-10">Book</h1>
          <div className="grid grid-cols-12 gap-6">
            {book.map((item) => (
              <BookCard key={item.bookId} booksCard={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Books;
