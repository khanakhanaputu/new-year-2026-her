'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function NewYearPage() {

    return (
        <main className="relative w-full h-dvh flex items-center justify-center flex-col bg-white 
            bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
            bg-[size:40px_40px] overflow-hidden p-6">

            <div className="relative z-10 max-w-lg w-full bg-white border-4 border-black p-8 md:p-12 
                shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rounded-2xl text-center">
                <img className='mx-auto' src="/first.jpg" width={100} />
                <h1 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                    HAPPY <br />NEW YEAR
                </h1>

                <p className="text-sm md:text-xl font-medium text-gray-800 mb-10">
                    Aku tidak butuh resolusi baru, karena berada di sisimu sudah lebih dari cukup. Mari kita hadapi 365 hari ke depan bersama-sama.
                </p>
                <p className="text-sm md:text-xl font-mono font-bold text-gray-800 mb-10">
                    "Let's step into the new year full of hope and happiness"
                </p>
                <Link
                    href="/about-you"
                    className="inline-block px-10 py-4 bg-[#5D95FF] text-black font-bold text-xl
                        border-2 border-black rounded-xl
                        shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                        transition-all
                        hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                        active:translate-x-2 active:translate-y-2 active:shadow-none"
                >
                    Lanjut
                </Link>
            </div>
        </main>
    )
}