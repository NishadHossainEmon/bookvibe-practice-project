import { use } from "react";
import BookCards from "./BookCards";

const bookPromise = fetch("/booksData.json").then((res) => res.json());
const AllBooks = () => {
  const books = use(bookPromise);
  return (
    <>
      <h1 className="text-center text-3xl font-semibold mb-5">Books</h1>
      <div className="w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {books.map((book,ind) => {
          return (
            <BookCards key={ind} book = {book}></BookCards>
          );
        })}
      </div>
    </>
  );
};

export default AllBooks;
