import React from "react";

interface YouTubeIframeProps {
  videoId: string;
  width?: string | number;
  height?: string | number;
}

const YouTubeIframe: React.FC<YouTubeIframeProps> = ({
  videoId,
  width = "560",
  height = "315",
}) => {
  const src = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div style={{ maxWidth: "1000px", margin: "auto" }}>
      <iframe
        width={width}
        height={height}
        src={src}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YouTubeIframe;
