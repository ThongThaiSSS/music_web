'use client';
import { useState } from 'react';
import { DataMusic, type Music } from '@/public/data/data';
import TopChart from '@/src/components/TopChart';
import ArtistCard from '@/src/components/ArtistCard';
import MusicPlayer from '@/src/components/MusicPlayer';
import { usePathname } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/autoplay';
import Authors from '@/src/components/Authors';

export default function Home() {
  const [playlist, setPlaylist] = useState<Music[]>(DataMusic);
  const path = usePathname()
  console.log(path)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const handlePlay = (selectedTrack: Music) => {
    const index = playlist.findIndex(track => track.id === selectedTrack.id);

    if (index !== -1) {
      setCurrentTrackIndex(index);
    } else {
      setPlaylist(prev => [...prev, selectedTrack]);
      setCurrentTrackIndex(playlist.length);
    }
  };

  return (
    <div className='flex mb-20'>
      <div className='flex flex-col w-2/3'>
        {(path.includes('/thinh-hanh') || path == '/') && (
          <>
            <h1 className='mt-10 font-bold text-[22px]'>Những bài hát thịnh hành</h1>
            <Swiper
              modules={[Autoplay]}
              spaceBetween={25}
              slidesPerView='auto'
              autoplay={{
                delay: 3000,
              }}
              className='w-full my-5 px-5'
            >
              {DataMusic.map((artist) => (
                <SwiperSlide className='sm:w-56! w-32'>
                  <ArtistCard
                    key={artist.id}
                    artist={artist}
                    onPlay={handlePlay}
                    currentTrackId={currentTrackIndex !== undefined ? playlist[currentTrackIndex]?.id : undefined}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </>
        )}

        {(path.includes('/de-xuat') || path == '/') && (
          <>
            <h1 className='mt-10 font-bold text-xl'>Đề xuất cho bạn</h1>
            <div className="grid grid-cols-3 gap-9 py-5">
              {DataMusic.map((artist) => (
                <ArtistCard
                  key={artist.id}
                  artist={artist}
                  onPlay={handlePlay}
                  currentTrackId={currentTrackIndex !== undefined ? playlist[currentTrackIndex]?.id : undefined}
                />
              ))}
            </div>
          </>
        )}
        {path.includes('/nghe-si') && <Authors playlist={DataMusic} />}
      </div>
      
      <div className="w-1/3 p-10">
        <TopChart
          charts={DataMusic}
          onPlay={handlePlay}
          currentTrackId={playlist[currentTrackIndex]?.id}
        />
      </div>

      <MusicPlayer
        playlist={playlist}
        currentTrackIndex={currentTrackIndex}
        setCurrentTrackIndex={setCurrentTrackIndex}
        setPlaylist={setPlaylist}
      />
    </div>
  );
}