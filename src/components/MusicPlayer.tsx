import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ListMusic,
  Check,
} from "lucide-react";
import { tracks } from "@/data/tracks";

const MusicBars = () => (
  <div className="flex items-end gap-[2px] h-3 w-4">
    {[1, 2, 3].map((i) => (
      <motion.div
        key={i}
        animate={{ height: ["20%", "100%", "20%"] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
        className="w-[2px] bg-foreground/50 rounded-full"
      />
    ))}
  </div>
);

export const MusicPlayer = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const current = tracks[trackIndex];

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => {
      if (el.duration) setProgress((el.currentTime / el.duration) * 100);
    };
    el.addEventListener("timeupdate", onTime);
    return () => el.removeEventListener("timeupdate", onTime);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setShowPlaylist(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const play = () => {
    audioRef.current?.play().catch(() => setIsPlaying(false));
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      play();
    }
  };

  const changeTrack = (index: number) => {
    setTrackIndex(index);
    setProgress(0);
    setShowPlaylist(false);
    // wait for the new src to be applied before playing
    requestAnimationFrame(() => play());
  };

  const next = () => changeTrack((trackIndex + 1) % tracks.length);
  const prev = () =>
    changeTrack((trackIndex - 1 + tracks.length) % tracks.length);

  return (
    <div ref={boxRef} className="relative w-full flex justify-end pr-2">
      <audio
        ref={audioRef}
        src={current.src}
        loop
        onEnded={() => setIsPlaying(false)}
      />

      {/* Playlist box */}
      <AnimatePresence>
        {showPlaylist && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full right-2 mb-2 w-72 rounded-xl border border-dashed border-border/70 bg-card/95 backdrop-blur-md shadow-xl overflow-hidden z-20"
          >
            <div className="px-3.5 py-2.5 border-b border-dashed border-border/60">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Playlist
              </span>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {tracks.map((track, i) => (
                <button
                  key={track.id}
                  onClick={() => changeTrack(i)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-accent/50 ${
                    i === trackIndex ? "bg-accent/40" : ""
                  }`}
                >
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-9 w-9 rounded-md object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground truncate">
                      {track.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {track.artist}
                    </p>
                  </div>
                  {i === trackIndex && (
                    <Check size={15} className="text-foreground shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Player bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-card/40 backdrop-blur-md border border-border/50 rounded-2xl p-2.5 pr-3 flex items-center gap-3 shadow-xl hover:border-border/80 transition-all overflow-hidden"
      >
        {/* progress bar */}
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-border/30">
          <div
            className="h-full bg-foreground/40 transition-[width] duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Album art / play toggle */}
        <div
          onClick={togglePlay}
          className="w-11 h-11 shrink-0 rounded-xl overflow-hidden cursor-pointer active:scale-95 transition-all shadow-sm group"
        >
          <img
            src={current.cover}
            alt={current.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isPlaying ? "scale-110" : "scale-100 group-hover:scale-105"
            }`}
          />
        </div>

        {/* Info */}
        <div className="flex flex-col min-w-[110px] justify-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-light tracking-tight text-foreground truncate max-w-[110px]">
              {current.title}
            </span>
            {isPlaying && <MusicBars />}
          </div>
          <span className="text-[11px] text-muted-foreground font-light uppercase tracking-wider truncate max-w-[130px]">
            {current.artist}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-0.5 ml-1">
          <button
            onClick={prev}
            className="p-2 rounded-full hover:bg-foreground/10 text-muted-foreground hover:text-foreground transition-all active:scale-90"
            aria-label="Previous track"
          >
            <SkipBack size={15} className="fill-current" />
          </button>
          <button
            onClick={togglePlay}
            className="p-2.5 rounded-full bg-foreground/5 hover:bg-foreground/10 text-foreground transition-all active:scale-90"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause size={16} className="fill-current" />
            ) : (
              <Play size={16} className="fill-current ml-0.5" />
            )}
          </button>
          <button
            onClick={next}
            className="p-2 rounded-full hover:bg-foreground/10 text-muted-foreground hover:text-foreground transition-all active:scale-90"
            aria-label="Next track"
          >
            <SkipForward size={15} className="fill-current" />
          </button>
          <button
            onClick={() => setShowPlaylist((v) => !v)}
            className={`ml-1 p-2 rounded-full transition-all active:scale-90 ${
              showPlaylist
                ? "bg-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-foreground/10"
            }`}
            aria-label="Toggle playlist"
          >
            <ListMusic size={15} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
