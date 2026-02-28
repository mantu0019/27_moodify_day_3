import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";

export default function FaceExpression() {
  const videoRef = useRef(null);
  const landmarkerRef = useRef(null);
  const animationRef = useRef(null);
  const streamRef = useRef(null)
  const [expression, setExpression] = useState("Detecting...");


  useEffect(() => {
    init({landmarkerRef,videoRef,streamRef});

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (landmarkerRef.current) {
        landmarkerRef.current.close();
      }

      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div
      className="w-full h-screen flex flex-col gap-3.5 items-center justify-center  bg-[#141414]"
      style={{ textAlign: "center" }}
    >
      <video
        ref={videoRef}
        style={{ width: "400px", borderRadius: "12px" }}
        playsInline
      />
      <h2>{expression}</h2>
      <button
        className="bg-black px-3.5 py-1 rounded active:scale-[0.95] text-white"
        onClick={()=>{detect({landmarkerRef,videoRef,setExpression})}}
      >
        Detect expression
      </button>
    </div>
  );
}
