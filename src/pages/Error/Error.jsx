import React from "react";
import { useRouteError, Link } from "react-router";

const Error = () => {
  const error = useRouteError();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-6xl font-bold text-red-500">Oops!</h1>
      <p className="text-xl mt-4">
        {error?.status === 404
          ? "Page not found"
          : error?.message || "Something went wrong"}
      </p>
      <Link to="/" className="btn btn-primary mt-6">
        Go Home
      </Link>
    </div>
  );
};

export default Error;
