import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="flex flex-col justify-center items-center mx-auto px-4 py-16 text-center container">
      <p className="font-bold text-red-700 text-6xl">404</p>
      <h1 className="mt-4 mb-2 font-bold text-3xl">Page not found</h1>
      <p className="mb-6 text-gray-600">
        Oops! The page you're looking for can't be found.
      </p>
      <Link to="/" className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-medium text-white">
        Back to Home
      </Link>
    </div>
  );
};
