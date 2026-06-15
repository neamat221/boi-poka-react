import React, { useEffect, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { Link } from "react-router";
import { IoIosStarHalf } from "react-icons/io";
import { getStoredBook } from "../../Utilitis/adTo";

const RedList = () => {
  const [readBooks, setReadBooks] = useState([]);

  useEffect(() => {
    const storedIds = getStoredBook();

    if (storedIds.length === 0) {
      setReadBooks([]);
      return;
    }

    fetch("/booksData.json")
      .then((res) => res.json())
      .then((allBooks) => {
        const filtered = allBooks.filter((book) =>
          storedIds.includes(book.bookId)
        );
        setReadBooks(filtered);
      });
  }, []);

  return (
    <div className="p-6">
      <Tabs>
        <TabList>
          <Tab>Read List</Tab>
          <Tab>Wishlist</Tab>
          <Tab>About</Tab>
        </TabList>

        <TabPanel>
          <h2 className="text-2xl font-bold text-center my-4">My Read List</h2>
          {readBooks.length === 0 ? (
            <p className="text-center text-gray-500">
              No books in your read list yet.
            </p>
          ) : (
            <div className="space-y-6">
              {readBooks.map(({ bookId, bookName, author, image, category, publisher, rating, review, tags, yearOfPublishing, totalPages }) => (
                <div key={bookId} className="card lg:card-side bg-base-100 shadow-xl">
                  <figure className="p-6">
                    <img className="h-[250px] rounded-lg" src={image} alt={bookName} />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title text-3xl">{bookName}</h2>
                    <p className="text-lg font-medium text-gray-500">by {author}</p>
                    <div className="flex gap-2 mt-2">
                      {tags.map((tag, i) => (
                        <span key={i} className="badge badge-outline badge-lg">{tag}</span>
                      ))}
                    </div>
                    <p className="mt-4 text-gray-600 leading-relaxed">{review}</p>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div><span className="font-semibold">Category:</span> {category}</div>
                      <div><span className="font-semibold">Publisher:</span> {publisher}</div>
                      <div><span className="font-semibold">Year:</span> {yearOfPublishing}</div>
                      <div><span className="font-semibold">Pages:</span> {totalPages}</div>
                      <div><span className="font-semibold">Rating:</span> {rating} / 5</div>
                    </div>
                    <Link to={`/about/${bookId}`} className="btn btn-outline btn-sm mt-4 w-fit">View Details</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel>
          <h2 className="text-2xl font-bold text-center my-4">Wishlist</h2>
          <p className="text-center text-gray-500">Coming soon...</p>
        </TabPanel>

        <TabPanel>
          <h2 className="text-2xl font-bold text-center my-4">About</h2>
          <p className="text-center text-gray-500">
            Track all the books you have read and want to read.
          </p>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default RedList;
