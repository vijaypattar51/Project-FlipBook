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
          width: "100%",
          height: "450px",
          background:
            "linear-gradient(135deg, rgba(20,20,20,0.8), rgba(40,40,40,0.8))",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default FlipbookVideo;
