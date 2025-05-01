import React from "react";
import { Link } from "react-router-dom"; // Import Link
import "./Chords.css";

export default function Chords() {
  const kapampanganSongs = [
    { title: "Atin Cu Pung Singsing", slug: "atin-cu-pung-singsing", chords: "C - G - Am - F" },
    { title: "Kapampangan Ku", slug: "kapampangan-ku", chords: "G - D - Em - C" },
    { title: "Dakal Salamat", slug: "dakal-salamat", chords: "C - G - Em - F" },
    { title: "Masayang Kebaitan", slug: "masayang-kebaitan", chords: "D - G - A - D" },
    { title: "O Caca", slug: "o-caca", chords: "C - F - G - C" },
    { title: "Tuknang", slug: "tuknang", chords: "Am - F - C - G" },
    { title: "Pupul", slug: "pu-pul", chords: "E - A - B - E" },
    { title: "Abe-Abe", slug: "abe-abe", chords: "F - Bb - C - F" }
  ];

  return (
    <div className="screen-container chords-container">
      <h1 className="chords-title">🎸 Kapampangan Chords Tutorial</h1>
      <ul className="chords-list">
        {kapampanganSongs.map((song, index) => (
          <li key={index} className="chord-item">
            <Link to={`/chords/${song.slug}`} className="song-link">
              <h3 className="song-title">{song.title}</h3>
            </Link>
            <p className="song-chords">{song.chords}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
