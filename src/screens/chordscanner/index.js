import React, { useState, useRef, useEffect } from "react";
import Tesseract from "tesseract.js";
import "./ChordScanner.css";

export default function SongChordScanner() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [chordsOnly, setChordsOnly] = useState([]);
  const [loading, setLoading] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [convertedSheet, setConvertedSheet] = useState(null); // For demo output
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Error accessing webcam:", err);
      });
  }, []);

  const captureFromCamera = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => {
        if (blob) {
          scanImage(blob);
        }
      }, "image/png");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      scanImage(file);
    }
  };

  const scanImage = (file) => {
    setLoading(true);
    Tesseract.recognize(file, "eng", {
      logger: (m) => console.log(m),
    })
      .then(({ data: { text } }) => {
        const cleanedText = text.trim();

        if (!cleanedText || cleanedText.length < 10) {
          setChordsOnly([]);
          alert("Scanned Error! Sorry but the image you've provided is either not music notes or too blurry. Please try again.");
          setLoading(false);
          return;
        }

        extractChords(cleanedText);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  };

  const extractChords = (text) => {
    const chordGroups = [];
    const lines = text.split("\n");
    const chordRegex = /\b([A-Ga-g](#|b)?(m|maj|min|dim|aug|sus|add)?\d*(\/[A-Ga-g](#|b)?\d*)?)\b/g;

    lines.forEach((line) => {
      const cleanedLine = line.trim();
      const chords = cleanedLine.match(chordRegex);
      if (chords) {
        chordGroups.push(chords);
      }
    });

    setChordsOnly(chordGroups);
  };

  // ============================
  // 🎵 Audio to Music Sheet Demo
  // ============================

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAudioFile(URL.createObjectURL(file));

      // Simulated output - Replace with real audio-to-sheet logic or API
      setConvertedSheet("🎼 C | G | Am | F | C | G | C");
    }
  };

  return (
    <div className="screen-container scanner-container">
      <h1>🎵 Chord Scanner</h1>

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      <div className="camera-section">
        <h2>Or use Camera Scanner:</h2>

        <div className="camera-wrapper">
          <video ref={videoRef} autoPlay playsInline muted width="300" height="200" />
          <div className="camera-overlay" />
          <div className="scan-line" />
        </div>

        <canvas ref={canvasRef} width="300" height="200" style={{ display: "none" }} />
        <button onClick={captureFromCamera}>📸 Capture & Scan</button>
      </div>

      <hr style={{ margin: "30px 0", borderTop: "2px dashed #aaa" }} />

      {/* 🎼 Audio to Music Sheet Converter Section */}
      <div className="audio-converter">
        <h2>🎧 Audio/Song to Music Sheet Converter:</h2>
        <input type="file" accept="audio/*" onChange={handleAudioUpload} />
        {audioFile && <audio controls src={audioFile} style={{ marginTop: "10px" }} />}
        {convertedSheet && (
          <div className="converted-output">
            <h3>📝 Estimated Chords:</h3>
            <p style={{ background: "#f0f0f0", color: "black", padding: "10px", borderRadius: "8px" }}>{convertedSheet}</p>
          </div>
        )}
      </div>

      {loading && <p>Scanning image, please wait...</p>}

      {selectedImage && (
        <div className="preview">
          <img src={selectedImage} alt="Uploaded" />
        </div>
      )}

      {chordsOnly.length > 0 && (
        <div className="chords">
          <h2>🎶 Detected Chords:</h2>
          <div className="chord-list">
            {chordsOnly.map((group, groupIndex) => (
              <div key={groupIndex} className="chord-line">
                {group.map((chord, chordIndex) => (
                  <span key={chordIndex} className="chord">{chord}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
