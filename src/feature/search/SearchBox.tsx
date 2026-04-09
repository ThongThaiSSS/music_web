import { Search } from 'lucide-react'
import React from 'react'

export default function SearchBox() {
    return (
        <section className='flex bg-[#fafafa0f] max-w-1/2 w-full items-center p-4 rounded-xl gap-3'>
            <Search />
            <input type="text"
                className='w-full border-0 outline-0'
                placeholder='Tìm kiếm tên bài hát, ca sĩ...'
            />
        </section>
    )
}
