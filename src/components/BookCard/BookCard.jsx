import React from "react";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const BookCard = ({ booksCard }) => {
  const {bookId, image, tags,bookName, author, category, rating } = booksCard;

  return (
    <>
      <div className="col-span-4 ">
        <Link to={`/viewBook/${bookId}`}>
          <div className="border-2 border-nu30 px-4 py-4 rounded-2xl w-full h-full">
            <div className="mb-6">
              <img
                className="w-full h-[300px]  rounded-xl"
                src={image}
                alt=""
              />
            </div>
            <div className="">
              <div className="mb-8">
                <button className="px-4 py-2 bg-nu30 text-primary mr-3 rounded-lg">
                  {tags[0]}
                </button>
                <button className="px-4 py-2 bg-nu30 text-primary rounded-lg">
                  {tags[1]}
                </button>
              </div>
              <div className="border-b-2 border-nu30 pb-4 mb-4">
                <h4 className="mb-4">{bookName}</h4>
                <p>By:{author}</p>
              </div>
              <div className="flex justify-between items-center">
                <p>{category}</p>
                <p className="flex items-center gap-1">
                  <span>{rating}</span>
                  <span className="flex items-center">
                    <FaRegStar />
                  </span>
                </p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
};

export default BookCard;
