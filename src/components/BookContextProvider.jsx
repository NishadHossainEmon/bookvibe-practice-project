import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const BookContext = createContext();

const BookContextProvider = ({ children }) => {
  const [storedBooks, setStoredBooks] = useState([]);
  const [wishListBooks, setWishListBooks] = useState([]);

  const handleIsExistBook = (currentBook) => {
    const isExistBook = storedBooks.find(
      (book) => book.bookId == currentBook.bookId,
    );
    if (isExistBook) {
      toast.error("The book is already exist.", { autoClose: 2000 });
    } else {
      setStoredBooks([...storedBooks, currentBook]);
      toast.success(`${currentBook.bookName} is added to the read list.`, {
        autoClose: 2000,
      });
    }
  };

  const handleIsExistWishListBook = (currentBook) => {
    const isExistReadList = storedBooks.find(
      (book) => book.bookId == currentBook.bookId,
    );

    if (isExistReadList) {
      toast.error(`${currentBook.bookName} is already in the read list.`, {
        autoClose: 2000,
      });
      return;
    }
    const isExistBook = wishListBooks.find(
      (book) => book.bookId == currentBook.bookId,
    );
    if (isExistBook) {
      toast.error("The book is already exist.", { autoClose: 2000 });
    } else {
      setWishListBooks([...wishListBooks, currentBook]);
      toast.success(`${currentBook.bookName} is added to the wish list.`, {
        autoClose: 2000,
      });
    }
  };

  const data = {
    handleIsExistBook,
    storedBooks,
    setStoredBooks,
    wishListBooks,
    setWishListBooks,
    handleIsExistWishListBook,
  };

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};
export default BookContextProvider;
