const getStorageListBook = () => {
  const storageListBooks = localStorage.getItem("list-book");
  if (storageListBooks) {
    return JSON.parse(storageListBooks);
  }
  return [];
};

const saveStorageListBook = (bookId) => {
  const bookListItem = getStorageListBook();
  const bookView = bookListItem.find((jobId) => jobId === bookId);
  if (!bookView) {
    bookListItem.push(bookId);
    localStorage.setItem("list-book", JSON.stringify(bookListItem));
  }
};

export { getStorageListBook, saveStorageListBook };
