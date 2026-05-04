import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 text-center px-4">
      
      <h1 className="text-7xl font-bold text-red-500">404</h1>

      <h2 className="text-2xl mt-2">Page Not Found</h2>

      <p className="text-gray-500 mt-2 mb-6">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md"
      >
        Go Home
      </Link>

    </div>
  );
};

export default ErrorPage;