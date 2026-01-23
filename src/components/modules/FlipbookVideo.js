import { useRef, useEffect } from "react";

function FlipbookVideo({ src, isActive }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      // Play automatically when the page becomes active
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          console.log("Autoplay with sound may be blocked by browser");
        });
      }
    } else {
      // Pause and reset when user flips away
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive]);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <video
        ref={videoRef}
        controls
        style={{
          width: "85%",
          height: "400px",
          overflow: "hidden",
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default FlipbookVideo;
