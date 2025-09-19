import React from "react";
import { Link } from "react-router";

const VideoCard = ({ data }) => {
  return (
    <div className=" hover:scale-105 transition-transform">
      <div className="card bg-green-500 shadow-sm h-96">
        <figure>
          <img
            src={data.thumbnailUrl}
            alt={data.title}
            className="h-48 w-full object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{data.title}</h2>
          <p>
            {data.description.length > 100
              ? data.description.substring(0, 100) + "..."
              : data.description}
          </p>
          <div className="card-actions justify-end">
            <Link
              to={"/play"}
              state={{ videoUrl: data.videoUrl || data.url || data.link }}
              className="btn btn-neutral"
            >
              Play Video
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
