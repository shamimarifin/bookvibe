import React from "react";
import { FaStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const { bookName, author, image, category, rating, tags, yearOfPublishing, bookId } = singleBook;
  

  return (
    <Link to={`/bookdetails/${bookId}`}>
      <div className="card bg-base-100 shadow-sm w-[374px] ">
        <div className="p-5">
          <figure className="p-5 bg-[#F3F3F3] rounded-md">
            <img
              src={image}
              alt="Shoes"
              className="w-[134px] h-[166px] object-cover"
            />
          </figure>
        </div>
        <div className="card-body">
          <div className="flex flex-row gap-10">
            {tags.map((tag) => (
              <button className="badge text-[#23BE0A]">{tag}</button>
            ))}
          </div>

          <h2 className="card-title">
            {bookName}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <p>By : {author}</p>
          <div className="border border-dashed border-gray-300 my-5"></div>
          <div className="card-actions justify-between ">
            <div className="badge">{category}</div>
            <div className="badge">
              {rating} <FaStarHalfStroke />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
