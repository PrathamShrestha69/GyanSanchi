import React from "react";
import { useLocation, useNavigate } from "react-router";

const VideoPlay = () => {
  const { state, search } = useLocation();
  const navigate = useNavigate();
  // Prefer router state, fall back to query param `url`
  const paramUrl = new URLSearchParams(search).get("url");
  const url =
    state?.videoUrl || (paramUrl ? decodeURIComponent(paramUrl) : null);
  const titleFromState = state?.title || state?.video?.title;

  if (!url) {
    return (
      <div className="p-4">
        <p>No video URL provided.</p>
        <button className="btn btn-primary mt-2" onClick={() => navigate(-1)}>
          Go back
        </button>
      </div>
    );
  }

  // Determine if it's a YouTube watch URL and extract id
  let embedSrc = url;
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
      let vid = u.searchParams.get("v");
      if (!vid && u.hostname.includes("youtu.be")) vid = u.pathname.slice(1);
      if (vid) embedSrc = `https://www.youtube.com/embed/${vid}`;
    }
  } catch (e) {
    // not a full URL, leave as-is
  }

  // if embedSrc is an embed url, render iframe; otherwise try video tag
  const isEmbed = embedSrc.includes("youtube.com/embed");

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold mb-2">
          {titleFromState || "Video Player"}
        </h2>
        {state?.video?.description && (
          <p className="text-sm text-gray-600 mb-4">
            {state.video.description}
          </p>
        )}
        {isEmbed ? (
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src={embedSrc}
              title={titleFromState || "video player"}
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        ) : (
          <video src={embedSrc} controls autoPlay className="w-full rounded-lg" />
        )}
      </div>
    </div>
  );
};

export default VideoPlay;
