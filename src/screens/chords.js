import React from "react";
import { Link } from "react-router-dom";
import "./chords.css"; // If you want separate CSS

const songs = [
  { id: "atin-cu-pung-singsing", title: "Atin Cu Pung Singsing" },
  { id: "kapampangan-ku", title: "Kapampangan Ku" },
  { id: "dakal-salamat", title: "Dakal Salamat" },
  { id: "masayang-kebaitan", title: "Masayang Kebaitan" },
  { id: "o-caca", title: "O Caca" },
  { id: "tuknang", title: "Tuknang" },
  { id: "pupul", title: "Pupul" },
  { id: "abe-abe", title: "Abe-Abe" },
];

export default function Chords() {
  return (
    <div className="screen-container">
      <h2>Kapampangan Chords Tutorial</h2>
      <ul className="song-list">
        {songs.map((song) => (
          <li key={song.id}>
            <Link to={`/chords/${song.id}`} className="song-link">
              {song.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
