import React from "react";

// Card accepts either `data` (as used in Notes) or `item` (older prop name).
const Card = ({ data, item }) => {
  const book = data || item || {};
  const volume = book?.volumeInfo || {};

  const title = volume?.title || book?.title || "Untitled";
  const authors =
    (volume?.authors && volume.authors.join(", ")) ||
    book?.authors ||
    "Unknown";
  const thumbnail =
    volume?.imageLinks?.thumbnail || volume?.imageLinks?.smallThumbnail || "";
  const infoLink = volume?.infoLink || book?.infoLink || "#";

  return (
    <div className=" hover:scale-105 transition-transform">
      {/* fixed height card so all cards align */}
      <div className="card card-side bg-green-500 shadow-sm rounded-2xl h-48 md:h-56 overflow-hidden">
        <figure className="w-32 md:w-36 h-full overflow-hidden flex-shrink-0">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-xs">
              No image
            </div>
          )}
        </figure>

        <div className="card-body flex flex-col justify-between">
          <div>
            <h2 className="card-title">{title}</h2>
            <p className="text-sm text-gray-800">{authors}</p>
          </div>

          <div className="card-actions justify-end">
            <a href={infoLink} target="_blank" rel="noreferrer">
              <button className="btn btn-neutral">View Online</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
