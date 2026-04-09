import Image from "next/image";
import { Music } from "@/public/data/data";

type ArtistCardProps = {
  artist: Music;
  onPlay: (track: Music) => void;
  currentTrackId?: number;      
};

export default function ArtistCard({
  artist,
  onPlay,
  currentTrackId
}: ArtistCardProps) {

  const isPlaying = currentTrackId === artist.id;

  return (
    <div
      className={`p-4 rounded-lg cursor-pointer transition active:scale-[0.98] ${isPlaying ? "bg-white/10" : "bg-white/5"
        }`}
      onClick={() => onPlay(artist)}
    >
      <div className="relative">
        <img
          src={artist.image}
          alt={artist.name}
          width={200}
          height={200}
          className="w-full aspect-square object-cover rounded-lg"
        />

        {isPlaying && (
          <div className="absolute top-3 right-3 bg-white/10 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            ĐANG NGHE
          </div>
        )}
      </div>

      <p className={`mt-4 font-bold line-clamp-1 ${isPlaying ? "text-emerald-500" : "text-white"} `}>{artist.name}</p>
      <p className="text-sm my-2 text-gray-300">{artist.author}</p>
    </div>
  );
}