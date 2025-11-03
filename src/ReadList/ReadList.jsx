import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoreBook } from "../addtoDB/addtoDB";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Book from "../pages/Book/Book";

const ReadList = () => {
  const [readlist, setReadList] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const storeListBooks = getStoreBook();
    const convertStoreBooks = storeListBooks.map((id) => parseInt(id));
    const myReadList = data.filter((book) =>
      convertStoreBooks.includes(book.bookId)
    );

    setReadList(myReadList);
  }, []);

  return (
    <div className="my-10">
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <h2>Read Books Length : {readlist.length}</h2>

            <div className="flex gap-5 flex-col">
                
                {
                    readlist.map((book)=> <Book key={book.bookId} singleBook={book}></Book>)
                }
            </div>

        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
