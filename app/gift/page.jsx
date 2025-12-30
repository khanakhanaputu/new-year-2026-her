'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function SuccessPage() {
    const router = useRouter()
    const [pos, setPos] = useState({ top: 0, left: 0 })
    const [isMounted, setIsMounted] = useState(false)
    const containerRef = useRef(null) // Referensi ke kotak tengah

    useEffect(() => {
        setIsMounted(true)
        // Posisi awal di bawah kotak teks agar tidak menumpuk saat pertama load
        setPos({ top: window.innerHeight / 2 + 100, left: window.innerWidth / 2 - 50 })
    }, [])

    const moveRandom = (e) => {
        if (e.type === 'touchstart') e.preventDefault();

        const btnWidth = 100; // Perkiraan lebar tombol "Tidak"
        const btnHeight = 50; // Perkiraan tinggi tombol "Tidak"

        const safeZone = containerRef.current.getBoundingClientRect();
        const buffer = 20;

        let newTop, newLeft;
        let isInsideSafeZone = true;

        while (isInsideSafeZone) {
            newTop = Math.floor(Math.random() * (window.innerHeight - btnHeight - buffer));
            newLeft = Math.floor(Math.random() * (window.innerWidth - btnWidth - buffer));

            const overlapX = newLeft + btnWidth > safeZone.left - buffer && newLeft < safeZone.right + buffer;
            const overlapY = newTop + btnHeight > safeZone.top - buffer && newTop < safeZone.bottom + buffer;

            if (!(overlapX && overlapY)) {
                isInsideSafeZone = false;
            }
        }

        setPos({ top: newTop, left: newLeft });
    }

    if (!isMounted) return null

    return (
        <main className="relative w-full h-dvh flex flex-col items-center justify-center bg-white 
            bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
            bg-[size:40px_40px] overflow-hidden p-5">

            <div
                ref={containerRef}
                className="text-center z-10 bg-white p-8 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full"
            >
                <h1 className="text-3xl font-black mb-2">Hai Kamu! 🫶</h1>
                <p className="text-lg font-medium mb-8">Aku ada sesuatu buatmu, mau ga?</p>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => router.push('/new-year')}
                        className="px-8 py-3 bg-[#5D95FF] text-black font-bold border-2 border-black rounded-lg
                            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all
                            active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                        Ya!
                    </button>

                    <div className="w-[100px]"></div>
                </div>
            </div>

            <button
                onMouseEnter={moveRandom}
                onTouchStart={moveRandom}
                style={{
                    position: 'absolute',
                    top: `${pos.top}px`,
                    left: `${pos.left}px`,
                    transition: 'all 0.15s ease-out',
                    zIndex: 50
                }}
                className="px-6 py-3 bg-red-400 text-black font-bold border-2 border-black rounded-lg
                    shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap"
            >
                Tidak
            </button>
        </main>
    )
}