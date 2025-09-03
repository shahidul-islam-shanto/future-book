import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { saveStorageListBook } from "../../uitility/localStorage";

const ViewBook = () => {
  const [click, setClick] = useState(null);

  const viewItems = useLoaderData();
  // console.log(viewItems);
  const { bookId } = useParams();
  const ids = parseInt(bookId);
  const bookInfo = viewItems.find((item) => item.bookId === ids);
  // console.log(ids);

  const handleRead = () => {
    setClick("read");
    toast("Wow so easy !");
    saveStorageListBook(ids);
  };

  const handleWishlist = () => {
    setClick("wishlist");
    toast.error("Lorem ipsum dolor");
    saveStorageListBook(ids);
  };

  return (
    <>
      <div className="py-20">
        <div className="container-2">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-6">
              <div className="w-full h-full flex items-center">
                <img className="rounded-2xl" src={bookInfo.image} alt="" />
              </div>
            </div>
            <div className="col-span-6">
              <div className="">
                <h3 className="pb-3 border-b-2 border-nu80 mb-2">
                  {bookInfo.bookName}
                </h3>
                <p className="pb-3 border-b-2 border-nu80 mb-4">
                  By: {bookInfo.author}
                </p>
                <p className="mb-2">
                  <span className="inline-block font-bold">Review: </span>
                  {bookInfo.review}
                </p>
                <div className="flex items-center gap-3 mb-4 border-b-2 border-nu80 pb-3">
                  <p className="font-bold">Tag</p>
                  <button className="px-4 py-2 rounded-full bg-nu90 text-primary">
                    #{bookInfo.tags[0]}
                  </button>
                  <button className="px-4 py-2 rounded-full bg-nu90 text-primary">
                    #{bookInfo.tags[1]}
                  </button>
                </div>
                <div className="mb-4">
                  <p className="font-bold mb-2">
                    <span className="inline-block text-nu100 pr-4">
                      Number of Pages:
                    </span>{" "}
                    {bookInfo.totalPages}
                  </p>
                  <p className="font-bold mb-2">
                    <span className="inline-block text-nu100 pr-4">
                      Publisher:
                    </span>{" "}
                    {bookInfo.publisher}
                  </p>
                  <p className="font-bold mb-2">
                    <span className="inline-block text-nu100 pr-4">
                      Year of Publishing:
                    </span>{" "}
                    {bookInfo.yearOfPublishing}
                  </p>
                  <p className="font-bold">
                    <span className="inline-block text-nu100 pr-4">
                      Rating:
                    </span>{" "}
                    {bookInfo.rating}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="">
                    <button
                      onClick={handleRead}
                      className="px-6 py-2 border-2 rounded-xl hover:bg-secondary1 duration-500 hover:border-secondary1 font-semibold"
                    >
                      Read
                    </button>
                    <ToastContainer />
                  </div>
                  <div className="">
                    <button
                      // disabled={click === "wishlist"}
                      onClick={handleWishlist}
                      className="px-6 py-2 border-2 rounded-xl hover:bg-secondary1 duration-500 hover:border-secondary1 font-semibold"
                    >
                      Wishlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewBook;
