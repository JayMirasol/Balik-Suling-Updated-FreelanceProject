import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "../../components/sidebar";
import { setClientToken } from "../../spotify";
import Login from "../auth/login";
import Favorites from "../chordscanner";
import Feed from "../feed";
import Library from "../library";
import Player from "../player";
import Trending from "../chordtutor";
import Chords from "../chords";
import SongDetail from "../songDetail";
import "./home.css";

export default function Home() {
  const [token, setToken] = useState("");

  useEffect(() => {
    const token = window.localStorage.getItem("token");
    const hash = window.location.hash;
    window.location.hash = "";
    if (!token && hash) {
      const _token = hash.split("&")[0].split("=")[1];
      window.localStorage.setItem("token", _token);
      setToken(_token);
      setClientToken(_token);
    } else {
      setToken(token);
      setClientToken(token);
    }
  }, []);

  return (
    <Router>
      {!token ? (
        <Routes>
          <Route path="*" element={<Login />} /> {/* If not logged in, always show Login */}
        </Routes>
      ) : (
        <div className="main-body">
          <Sidebar />
          <Routes>
            <Route path="/login" element={<Login />} /> {/* Added /login route */}
            <Route path="/library" element={<Library />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/chordtutor" element={<Trending />} />
            <Route path="/player" element={<Player />} />
            <Route path="/chordscanner" element={<Favorites />} />
            <Route path="/chords" element={<Chords />} />
            <Route path="/chords/:songId" element={<SongDetail />} />
          </Routes>
        </div>
      )}
    </Router>
  );
}
