import { createContext, useState, useContext, useEffect } from "react";

const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "Matir Rod",
    artist: "Aftermath",
    url: "/songs/Matir Rod.mp3",
    duration: "4:34",
  },
  {
    id: 2,
    title: "Imagine",
    artist: "John Lenon",
    url: "/songs/Imagine.mp3",
    duration: "3:53",
  },
  {
    id: 3,
    title: "Stairway to heaven",
    artist: "Led Zeppelin",
    url: "/songs/Stairway to heaven.mp3",
    duration: "8:02",
  },
  {
    id: 4,
    title: "Black Birds",
    artist: "Linkin Park",
    url: "/songs/Black Birds.mp3",
    duration: "3:00",
  },
  {
    id: 5,
    title: "Shine on you crazy diamond",
    artist: "Pink Floyed",
    url: "/songs/Shine on you crazy diamond.mp3",
    duration: "9:38",
  },
  {
    id: 6,
    title: "Remember the name",
    artist: "Fort Miner",
    url: "/songs/Remember the name.mp3",
    duration: "3:48",
  },
  {
    id: 7,
    title: "Lonely Day",
    artist: "System of a dawn",
    url: "/songs/Lonely Day.mp3",
    duration: "2:51",
  },
  {
    id: 8,
    title: "Emptiness Machine",
    artist: "Linkin Park",
    url: "/songs/Emptiness Machine.mp3",
    duration: "3:20",
  },
  {
    id: 9,
    title: "Valhalla Calling Me",
    artist: "Vikings",
    url: "/songs/Valhalla Calling Me.mp3",
    duration: "3:47",
  },
  {
    id: 10,
    title: "Scorpions - Wind Of Change.mp3",
    artist: "Scorpions",
    url: "/songs/Scorpions - Wind Of Change.mp3",
    duration: "4:42",
  },
];

export const MusicProvider = ({ children }) => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [playlists, setPlaylists] = useState([]);



  useEffect(() => {
    const savedPlaylists = localStorage.getItem("musicPlayerPlaylists");
    if (savedPlaylists) {
      const playLists = JSON.parse(savedPlaylists);
      setPlaylists(playLists);
    }
  },[])

  useEffect(() => {
    if (playlists.length > 0) {
        localStorage.setItem("musicPlayerPlaylists",JSON.stringify(playlists))
    } else {
        localStorage.removeItem("musicPlayerPlaylists")
    }
  },[playlists])


  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nexttrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };
  const prevtrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev === 0 ? allSongs.length - 1 : prev - 1;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };
    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) => prev.filter((playlist) => playlist.id !== playlistId));
  }

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === playlistId) {
          return {
            ...playlist,
            songs: [...playlist.songs, song],
          };
        } else {
          return playlist;
        }
      })
    );
  };

  const play = () => {
    setIsPlaying(true);
  };
  const pause = () => {
    setIsPlaying(false);
  };
  return (
    <MusicContext.Provider
      value={{
        allSongs,
        handlePlaySong,
        currentTrackIndex,
        currentTrack,
        setCurrentTime,
        currentTime,
        formatTime,
        duration,
        setDuration,
        nexttrack,
        prevtrack,
        play,
        pause,
        isPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongToPlaylist, 
        setCurrentTrack,
        deletePlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used within a MusicProvider");
  }

  return contextValue;
};
