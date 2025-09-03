import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStorageListBook } from "../../uitility/localStorage";
import { Helmet } from "react-helmet";

const ListedBooks = () => {
  const listedBookData = useLoaderData();
  // const [bookStore, setBookStore] = useState([]);
  const [displayBook, setDisplayBook] = useState([]);

  // console.log(bookStore);
  // console.log(displayBook);

  useEffect(() => {
    const storageBooks = getStorageListBook();
    if (listedBookData) {
      const newStorageBook = listedBookData.filter((book) =>
        storageBooks.includes(book.bookId)
      );
      console.log(newStorageBook);

      // setBookStore(newStorageBook);
      setDisplayBook(newStorageBook);
    }
  }, [listedBookData]);
  return (
    <>
      <Helmet>
        <title>Book | Shoping</title>
      </Helmet>
      <div className="py-20">
        <div className="container-2">
          {/* name of each tab group should be unique */}
          <div className="tabs tabs-border">
            <input
              type="radio"
              name="my_tabs_2"
              className="tab text-nu20 hover:text-nu20"
              aria-label="Tab 1"
            />
            <div className="tab-content  bg-nu10 p-10">
              <ul>
                {displayBook.map((item) => (
                  <li className="border-nu40 border-2 px-6 py-6 rounded-3xl">
                    <div className="grid grid-cols-12 gap-4">
                      <div className="col-span-2">
                        <img src={item.image} alt="" />
                      </div>
                      <div className="col-span-10">
                        <p>{item.bookName}</p>
                        <p>By:{item.author}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-4">
                            <p>Tag</p>
                            <button className="px-4 py-2 bg-nu90 rounded-xl">
                              {item.tags[0]}
                            </button>
                            <button className="px-4 py-2 bg-nu90 rounded-xl">
                              {item.tags[1]}
                            </button>
                          </div>
                          <div className="">
                            <p>Year of Publishing: {item.yearOfPublishing}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <input
              type="radio"
              name="my_tabs_2"
              className="tab text-nu20 hover:text-nu20"
              aria-label="Tab 2"
              defaultChecked
            />
            <div className="tab-content border-nu40 bg-nu10 p-10">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam,
                doloribus.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListedBooks;
