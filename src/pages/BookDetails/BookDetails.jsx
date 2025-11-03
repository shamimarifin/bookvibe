import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addStoreBook } from "../../addtoDB/addtoDB";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBoo0k = data.find((book) => book.bookId === bookId);

  const { image, bookName, author, category, review, tags } = singleBoo0k || {};

  const handleStoreBook = (id) => {
    addStoreBook(id);
  };

  return (
    <div className="flex justify-between gap-10 my-20 flex-col md:flex-row p-5">
      <div className="basis-1/2 bg-amber-50 p-5">
        <img src={image} alt="" className="w-[300px] mx-auto"/>
      </div>

      <div className="basis-1/2">
        <div>
          <h2 className="text-2xl font-bold">{bookName}</h2>
          <p>By: {author}</p>
          <p>Category: {category}</p>
        </div>

        <div>
          <p>
            <span className="font-bold">Review:</span>
            {review}
          </p>
        </div>
        <div className="my-5">
          <p>
            <span className="font-bold">Tag: </span>
            {tags.map((tag) => (
              <button className="btn btn-success mr-5">#{tag}</button>
            ))}
          </p>
        </div>

        <div>
          <button
            onClick={() => handleStoreBook(id)}
            className="btn btn-outline mr-4 my-5"
          >
            Read
          </button>
          <button className="btn btn-secondary">Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
