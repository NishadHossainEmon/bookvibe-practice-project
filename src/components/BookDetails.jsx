import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "./BookContextProvider";

const BookDetails = () => {

  const { id } = useParams();
  const books = useLoaderData();
  const expectedBook = books.find((book) => book.bookId == id);
  const { bookName, author, image, review, totalPages, category, rating, tags, publisher, yearOfPublishing } = expectedBook;

   const bookContext = useContext(BookContext)
   const {handleIsExistBook,handleIsExistWishListBook} = bookContext


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-stretch shadow-sm">

          {/* LEFT — Book Cover */}
          <div className="w-full md:w-96 lg:w-[420px] shrink-0 bg-gray-100 rounded-xl p-8 flex items-center justify-center">
            <img
              src={image}
              alt="Book Cover"
              className="w-64 h-80 rounded-lg"
            />
          </div>

          {/* RIGHT — Book Details */}
          <div className="flex-1 flex flex-col">

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {bookName}
            </h1>

            {/* Author */}
            <p className="text-gray-500 text-sm mb-4">By : {author}</p>

            <hr className="mb-3" />

            {/* Genre */}
            <p className="text-gray-500 text-sm mb-3">{category}</p>

            <hr className="mb-4" />

            {/* Review */}
            <p className="text-sm text-gray-800 mb-4">
              <span className="font-bold">Review : </span>
              {review}
            </p>

            {/* Tags */}
            <div className="flex items-center gap-3 flex-wrap mb-5">
              <span className="text-sm font-semibold text-gray-800">Tag</span>
              {tags[0] && (
                <span className="text-sm font-medium text-green-500 bg-green-50 px-3 py-1 rounded-full">
                  {tags[0]}
                </span>
              )}
              {tags[1] && (
                <span className="text-sm font-medium text-green-500 bg-green-50 px-3 py-1 rounded-full">
                  {tags[1]}
                </span>
              )}
            </div>

            <hr className="mb-4" />

            {/* Meta Info */}
            <div className="space-y-3 mb-8">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Number of Pages:</span>
                <span className="text-sm font-bold text-gray-900">{totalPages}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Publisher:</span>
                <span className="text-sm font-bold text-gray-900">{publisher}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Year of Publishing:</span>
                <span className="text-sm font-bold text-gray-900">{yearOfPublishing}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Rating:</span>
                <span className="text-sm font-bold text-gray-900">{rating}</span>
              </div>
            </div>

            {/* Buttons — mt-auto দিয়ে নিচে রাখা */}
            <div className="flex gap-4 flex-wrap mt-auto">
              <button onClick={() => handleIsExistBook(expectedBook)} className="btn btn-primary">Mark as read</button>
              <button onClick={() => handleIsExistWishListBook(expectedBook)} className="btn btn-success">Add to Wishlist</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;