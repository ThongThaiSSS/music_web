import Image from "next/image";
import { CirclePlay, Loader } from "lucide-react";
import { Music } from "@/public/data/data";

type TopChartProps = {
  charts: Music[];
  onPlay: (track: Music) => void;
  currentTrackId?: number;
};

export default function TopChart({
  charts,
  onPlay,
  currentTrackId
}: TopChartProps) {

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Bảng xếp hạng</h2>

      {charts.slice(0, 8).map((song, index) => {
        const isPlaying = currentTrackId === song.id;

        return (
          <div
            key={song.id}
            className={`flex items-center justify-between mb-4 p-3 rounded-xl transition cursor-pointer hover:bg-white/10 ${isPlaying ? 'bg-white/10' : ''}`}
            onClick={() => onPlay(song)}
          >
            <div className="flex items-center gap-5">
              <p className="w-6 text-lg font-semibold text-gray-400">{index + 1}</p>

              <img
                src={song.image}
                alt={song.name}
                width={50}
                height={50}
                className="w-14 h-14 object-cover rounded-lg"
              />

              <div>
                <p className={`font-bold ${isPlaying ? 'text-emerald-400' : ''}`}>
                  {song.name}
                </p>
                <p className="text-sm text-gray-400">{song.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isPlaying ?
                <Loader
                  size={30}
                  className={`text-emerald-500 hover:text-white animate-spin`}
                />
                :
                <CirclePlay
                  size={35}
                  className={`text-white/70 hover:text-white`}
                />
              }
            </div>
          </div>
        );
      })}
    </div>
  );
}