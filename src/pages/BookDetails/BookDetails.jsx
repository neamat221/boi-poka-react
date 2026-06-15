import React from "react";
import { useLoaderData, useParams, Link, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { addToStored } from "../../Utilitis/adTo";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const data = useLoaderData();

  const singleBook = data.find((book) => book.bookId === parseInt(id));

  if (!singleBook) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold text-red-500">Book not found</h1>
        <p className="text-lg mt-2">No book exists with ID: {id}</p>
        <Link to="/" className="btn btn-primary mt-6">
          Go Home
        </Link>
      </div>
    );
  }

  const {
    bookName,
    author,
    image,
    category,
    publisher,
    rating,
    review,
    tags,
    yearOfPublishing,
    totalPages,
  } = singleBook;

  const handelMarkAsRead = (id) => {
    addToStored(id);
    Swal.fire({
      title: "Added to Read List!",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });
    navigate("/redList");
  };

  return (
    <div className="w-2/3 mx-auto my-10">
      <div className="card lg:card-side bg-base-100 shadow-xl">
        <figure className="p-6">
          <img
            className="h-[400px] w-7xl rounded-lg"
            src={image}
            alt={bookName}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-4xl">{bookName}</h2>
          <p className="text-lg font-medium text-gray-500">by {author}</p>
          <div className="flex gap-2 mt-2">
            {tags.map((tag, i) => (
              <span key={i} className="badge badge-outline badge-lg">
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-4 text-gray-600 leading-relaxed">{review}</p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <span className="font-semibold">Category:</span> {category}
            </div>
            <div>
              <span className="font-semibold">Publisher:</span> {publisher}
            </div>
            <div>
              <span className="font-semibold">Year:</span> {yearOfPublishing}
            </div>
            <div>
              <span className="font-semibold">Pages:</span> {totalPages}
            </div>
            <div>
              <span className="font-semibold">Rating:</span> {rating} / 5
            </div>
          </div>
          <div className="card-actions justify-end mt-6">
            <button
              onClick={() => handelMarkAsRead(id)}
              className="btn btn-success"
            >
              Mark as Read
            </button>
            <button className="btn btn-warning">Add to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
