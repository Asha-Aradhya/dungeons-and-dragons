import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';

export const RouteError = () => {
  const error = useRouteError();

  let message = 'An unexpected error occurred while loading this page.';

  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="flex flex-col justify-center items-center mx-auto px-4 py-16 text-center container">
      <p className="font-bold text-red-700 text-6xl">⚠</p>
      <h1 className="mt-4 mb-2 font-bold text-3xl">Something went wrong</h1>
      <p className="mb-6 max-w-md text-gray-600">{message}</p>
      <Link to="/" className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-medium text-white">
        Back to Home
      </Link>
    </div>
  );
};
