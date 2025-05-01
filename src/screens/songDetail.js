import React from "react";
import { useParams } from "react-router-dom";
import './songDetail.css';  // Assuming you will add the CSS in this file

const songLyrics = {
  "atin-cu-pung-singsing": {
    title: "Atin Cu Pung Singsing",
    songwriter: "Juan Crisostomo Soto",
    lyrics: `
[Verse 1]
C       G       Am       F
Atin cu pung singsing
C       G       Am       F
Metung yang timpalan
C       G       Am       F
King indu cu'ng ibat king kapan
C       G       C
Ming ku ping pamagsadyan

[Chorus]
C       G       Am       F
Caliwan ku king iyong pamikakatawan
C       G       Am       F
Atin cu pung singsing, masalese
C       G       Am       F
Singsing a pilacud, alang kasing laguiu
C       G       C
Caliwan ku king iyong pamikakatawan
    `,
  },
  "kapampangan-ku": {
    title: "Kapampangan Ku",
    songwriter: "Juan D. Nepomuceno",
    lyrics: `
[Verse 1]
G       C       G       D
Kapampangan ku, maragul a tau
G       C       G       D
Alang sukat keka
G       C       G       D
Metung yang kayang salita
G       C       G       D
Kasali ku king tungkuling dakal

[Chorus]
G       C       G       D
Kapampangan ku, e ku agaganaka
G       C       G       D
Matuang banwa
G       C       G       D
Mabalin yang sadiwa
G       C       G       D
Pamagmaragul keka
    `,
  },
  "masayang-kebaitan": {
    title: "Masayang Kebaitan",
    songwriter: "Benigno R. Natividad",
    lyrics: `
[Verse 1]
C       G       F       C
Masayang kebaitan, metung yang buhay
C       G       F       C
Atin yang kabuntalan king puso
C       G       F       C
Tunggal pasyalan, masalese
C       G       F       C
Masayang kebaitan, atin yang pamagaral

[Chorus]
C       G       F       C
Tulong tungkuling, keng masalese
C       G       F       C
Masayang kebaitan, king arapan
    `,
  },
  "o-caca": {
    title: "O Caca",
    songwriter: "Juan D. Nepomuceno",
    lyrics: `
[Verse 1]
C       G       F       C
O caca, king bayung yaman
C       G       F       C
Megalang balas sa lalam ning lupa
C       G       F       C
Makakapamung masalese
C       G       F       C
Keng pamung siang paput dinatang

[Chorus]
C       G       F       C
O caca, pasibayu keng panaun
C       G       F       C
Pamagbalangyung katuliran
    `,
  },
  "tuknang": {
    title: "Tuknang",
    songwriter: "Emmanuel P. Hizon",
    lyrics: `
[Verse 1]
C       G       Am       F
Tuknang, manimbeng kanu
C       G       Am       F
Makabayu kayang titugot
C       G       Am       F
Atin yang dala ning paralan
C       G       C
Iti yang agpang king metung a bayung siko

[Chorus]
C       G       Am       F
Kakabaus, pasyalan
C       G       Am       F
Pamagpakaung keng salikut
    `,
  },
  "pu-pul": {
    title: "Pupul",
    songwriter: "Pedro A. Mabilangan",
    lyrics: `
[Verse 1]
C       G       Am       F
Pupul, pusu kong namut
C       G       Am       F
Ala yang sasabian keng siglong laging sayang
C       G       Am       F
Keng bisa, sabayang a pamung kamatayan
C       G       C
Kada kamatayan, akalasan ning kakaluguran

[Chorus]
C       G       Am       F
Atin pung kalumbuyan king dala na
C       G       Am       F
Pu-pul a kayang pampasigla
    `,
  },
  "abe-abe": {
    title: "Abe-Abe",
    songwriter: "Pedro B. Manlapig",
    lyrics: `
[Verse 1]
G       C       G       D
Abe-abe, makanyan ku't keka
G       C       G       D
Pamagbai, kabuntalan
G       C       G       D
Atin yang kasulatan ning ama
G       C       G       D
Salin edwan, pasyalan mu't kayan

[Chorus]
G       C       G       D
Abe-abe, kalub king aldong pamangaliwa
G       C       G       D
Abe-abe, katuliran ning kabuntalan
    `,
  },
  "dakal-salamat": {
    title: "Dakal Salamat",
    songwriter: "Jose P. David",
    lyrics: `
[Verse 1]
G       C       G       D
Dakal salamat, O Dios
G       C       G       D
King pamikakaluguran
G       C       G       D
Keng kayang palinisan
G       C       G       D
Pamanimuna ning kayang luwal

[Chorus]
G       C       G       D
Dakal salamat, O Dios
G       C       G       D
Keng pamikakaluguran
G       C       G       D
Pamanimuna ning kayang luwal
    `,
  },
};

export default function SongDetail() {
  const { songId } = useParams();
  const song = songLyrics[songId];

  if (!song) {
    return (
      <div className="screen-container">
        <h2>Song not found</h2>
      </div>
    );
  }

  return (
    <div className="screen-container">
      <div className="song-header">
        <h2>{song.title}</h2>
        <h3>Songwriter: {song.songwriter}</h3>
      </div>
      <div className="lyrics-container">
        <pre>{song.lyrics}</pre>
      </div>
    </div>
  );
}
