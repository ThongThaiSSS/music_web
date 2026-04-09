'use client'
import { CirclePlay, Home } from 'lucide-react'
import React, { useState } from 'react'
import { SIDEBAR } from './constain'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SideBar() {
    const path = usePathname()
    const [openMenus, setOpenMenus] = useState<Set<string>>(new Set());
    return (
        <section className="w-1/5 bg-gray-900 px-5 py-6 text-white">
            <div className='text-white font-bold text-xl flex items-center gap-3 justify-center'>
                <CirclePlay size={30}/>
                MusicWeb
            </div>
            <div className='flex flex-col gap-4 mt-10 mb-5'>
                {SIDEBAR.map(item => {
                    return (
                        <Link href={item.url} key={item.id}
                            className={`flex items-center gap-3 hover:bg-blue-900 p-4 cursor-pointer 
                            transition-all duration-300 
                            ${path == item.url && "bg-blue-900"}`}>
                            {item.icon}
                            <span>{item.title}</span>
                        </Link>
                    )
                })}
            </div>

        </section>
    )
}
