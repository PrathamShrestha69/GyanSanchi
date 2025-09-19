import Card from "../components/Card.jsx";
import axiosInstance from "../lib/axiosInstance.jsx";
import React, { useEffect, useState } from "react";

const Notes = () => {

  const [book, setBook] = useState([]);

  useEffect(() => {
    console.log("Notes: fetching books...");
    axiosInstance
      .get(
        "public/books?page=1&limit=20&inc=kind%252Cid%252Cetag%252CvolumeInfo&query=tech"
      )
      .then((res) => {
        console.log("Notes: books response status", res.status);
        console.log("Notes: books payload:", res.data.data.data);
        const books = res.data.data.data || [];
        setBook(books);
      })
      .catch((err) => {
        console.error(
          "Notes: books fetch error:",
          err?.response || err.message || err
        );
      });
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      <div className="col-span-1 md:col-span-3 lg:col-span-4">
        <h1 className="text-2xl font-bold">Books and Resources</h1>
      </div>
      {book.map((item) => (
        <Card key={item.id} data={item} />
      ))}
    </div>
  );
};

export default Notes;
