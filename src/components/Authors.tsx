import { Music } from '@/public/data/data';
import React from 'react';

interface AuthorsProps {
    playlist: Music[];
}

export default function Authors({ playlist }: AuthorsProps) {
    const uniqueAuthors = Array.from(
        new Set(playlist.map(item => item.author))
    ).filter(author => author);

    return (
        <section className="w-full mt-12">
            <h1 className="font-bold text-2xl mb-6">Danh sách ca sĩ</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {uniqueAuthors.map((author, index) => (
                    <div 
                        key={index}
                        className="bg-white/10 hover:bg-zinc-800 transition-all duration-300 rounded-2xl p-5 flex items-center gap-4 group cursor-pointer border border-white/5 hover:border-white/10"
                    >
                        <div className="w-14 h-14 bg-linear-to-br from-emerald-500 to-emerald-800 rounded-2xl flex items-center justify-center text-2xl font-bold text-white">
                            {author.charAt(0).toUpperCase()}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-lg text-white line-clamp-1 group-hover:text-emerald-400 transition-colors">
                                {author}
                            </p>
                            <p className="text-sm text-zinc-500">
                                Nghệ sĩ
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}