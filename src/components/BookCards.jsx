import { CiStar } from "react-icons/ci";
import { Link } from "react-router";
const BookCards = ({book}) => {
  return (
    <>
      <Link to={`/bookDetails/${book.bookId}`} className="p-8 border-2 border-gray-300 rounded-xl space-y-3.5">
        <div className="bg-gray-100 rounded-xl flex justify-center items-center p-8">
          <img className="w-30 h-45" src={book.image} alt="" />
        </div>
        <div className="flex gap-3">
          {book.tags.map((tag,ind) => (
            <span key={ind} className="bg-green-100 text-green-600 px-2 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-2xl font-semibold">{book.bookName}</h2>
        <h4>By: {book.author}</h4>
        <hr className="border-dashed border-gray-300" />
        <div className="flex justify-between items-center text-lg">
          <h4>{book.category}</h4>
          <div className="flex items-center gap-2 font-semibold ">
            <h5>{book.rating}</h5>
            <CiStar />
          </div>
        </div>
      </Link>
    </>
  );
};

export default BookCards;
