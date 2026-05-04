import { useContext } from "react";
import { BsPeopleFill, BsFileText } from "react-icons/bs";
import { BookContext } from "./BookContextProvider";
import { MdLocationOn } from "react-icons/md";

const ListedWishList = ({ sortingType }) => {
  const bookContext = useContext(BookContext);
  const { wishListBooks } = bookContext;

  let filteredReadList = wishListBooks;

  if (sortingType === "pages") {
    filteredReadList = [...wishListBooks].sort(
      (a, b) => a.totalPages - b.totalPages,
    );
  } else if (sortingType === "ratings")
    filteredReadList = [...wishListBooks].sort((a, b) => a.rating - b.rating);
  if (filteredReadList.length === 0) {
    return (
      <div className="bg-gray-100 p-20 mt-3.5 rounded-xl">
        <h2 className="font-semibold text-black text-3xl lg:text-5xl text-center">
          Books are not available
        </h2>
      </div>
    );
  }
  return (
    <>
      {filteredReadList.map((book, ind) => (
        <div
          key={ind}
          className="flex items-center bg-white rounded-2xl shadow-md p-5 gap-5 mb-4"
        >
          {/* Book Cover */}
          <div className="w-28 h-36 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
            <img
              src={book.image}
              alt="Book Cover"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Book Info */}
          <div className="flex flex-col gap-2 flex-1">
            {/* Title & Author */}
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {book.bookName}
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">By : {book.author}</p>
            </div>

            {/* Tags & Year */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-500 font-medium">Tag</span>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                {book.tags[0]}
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                {book.tags[1]}
              </span>
              <span className="flex items-center gap-1 text-sm text-gray-500 ml-1">
                <MdLocationOn className="w-4 h-4" />
                Year of Publishing: {book.yearOfPublishing}
              </span>
            </div>

            {/* Publisher & Pages */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <BsPeopleFill className="w-4 h-4" />
                Publisher: {book.publisher}
              </span>
              <span className="flex items-center gap-1">
                <BsFileText className="w-4 h-4" />
                {book.totalPages}
              </span>
            </div>

            {/* Divider */}
            <hr className="border-gray-100" />

            {/* Bottom Row */}
            <div className="flex items-center gap-3">
              <span className="bg-blue-100 text-blue-500 text-xs font-semibold px-4 py-1.5 rounded-full">
                Category: {book.category}
              </span>
              <span className="bg-orange-100 text-orange-400 text-xs font-semibold px-4 py-1.5 rounded-full">
                Rating: {book.rating}
              </span>
              <button className="btn btn-success ml-auto">Success</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default ListedWishList;
