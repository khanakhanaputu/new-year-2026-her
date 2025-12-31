'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function WishPage() {
    const router = useRouter()

    const [step, setStep] = useState(0)

    const [showNo, setShowNo] = useState(true)
    const [hideNo, setHideNo] = useState(false)

    const [showModal, setShowModal] = useState(false)
    const [modalText, setModalText] = useState('')

    const [clicked, setClicked] = useState({
        iya: false,
        hijau: false,
        no: false,
        secret: false,
    })

    const steps = [
        {
            text: 'Sekarang, ucapin permohonanmu untuk tahun ini',
            button: 'Sudah?',
            color: 'bg-[#5D95FF]',
        },
        {
            text: 'Ah yang bener?',
            button: 'Iya',
            color: 'bg-[#FFD84D]',
        },
        {
            text: 'Serius?',
            button: 'Serius woi',
            color: 'bg-[#4ADE80]',
        },
    ]

    const textPertama =
        'Harapan ku untuk tahun ini, aku bisa jadi versi terbaik dari diriku dan terus berkembang jadi yang terbaik, aku harap aku bisa jadi pribadi yang lebih baik lagi untuk keluarga, teman dan tentunya kamu. I really want to see your face EVERYDAY (☆▽☆)ヾ(≧▽≦*)o'

    const textKedua =
        'Apa yang kamu harapkan bisa terwujud TAPI YANG POSITIF YA (～￣▽￣)～.'

    const secretMessage = `
01000001 01001011 01010101 00100000 01010011 01000001 01011001 01000001 01001110 01000111 00100000 01001011 01000001 01001101 01010101 00101100 00100000 01010011 01000001 01011001 01000001 01001110 01000111 00100000 01000010 01000001 01001110 01000111 01000101 01010100 00101110 01000010 01010101 01001011 01000001 01001110 00100000 01010011 01000101 01000010 01000001 01000111 01000001 01001001 00100000 01010100 01000101 01001101 01000001 01001110 00101100 00100000 01001011 01000101 01001100 01010101 01000001 01010010 01000111 01000001 00101100 00100000 01000001 01010100 01000001 01010101 00100000 01000001 01010000 01000001 01001100 01000001 01001000 00100000 01001001 01010100 01010101 00101110 01010100 01000001 01010000 01001001 00100000 01010011 01000101 01000010 01000001 01000111 01000001 01001001 00100000 01010000 01000001 01010010 01010100 01001110 01000101 01010010 00100000 01001000 01001001 01000100 01010101 01010000
  `

    const allClicked = Object.values(clicked).every(Boolean)

    const handleNext = () => {
        if (step < steps.length) setStep(step + 1)
    }

    const handleHideNo = () => {
        setClicked((prev) => ({ ...prev, no: true }))
        setHideNo(true)
        setTimeout(() => setShowNo(false), 300)
    }

    const openModal = (text) => {
        setModalText(text)
        setShowModal(true)
    }

    return (
        <main
            className="relative w-full h-dvh flex items-center justify-center bg-white 
      bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),
      linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
      bg-[size:40px_40px] overflow-hidden p-5"
        >
            <div className="text-center z-10 bg-white p-8 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full">

                {/* STEP 0–2 */}
                {step < steps.length && (
                    <>
                        <h1 className="text-lg font-bold">{steps[step].text}</h1>
                        <button
                            onClick={handleNext}
                            className={`mt-5 px-8 py-3 border-2 border-black rounded-lg font-bold
              shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
              ${steps[step].color}`}
                        >
                            {steps[step].button}
                        </button>
                    </>
                )}

                {/* STEP FINAL */}
                {step === steps.length && (
                    <>
                        <h1 className="text-lg font-bold mb-6">
                            Oke sekarang giliranku yaa
                        </h1>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => {
                                    setClicked((p) => ({ ...p, iya: true }))
                                    openModal(textPertama)
                                }}
                                className="px-6 py-3 bg-[#5D95FF] border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Iya
                            </button>

                            <button
                                onClick={() => {
                                    setClicked((p) => ({ ...p, hijau: true }))
                                    openModal(textKedua)
                                }}
                                className="px-6 py-3 bg-[#4ADE80] border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Iya tapi hijau
                            </button>

                            {showNo && (
                                <button
                                    onClick={handleHideNo}
                                    className={`px-6 py-3 bg-[#FFD84D] border-2 border-black rounded-lg font-bold
                  transition-all duration-300
                  ${hideNo ? 'opacity-0 translate-x-6' : ''}`}
                                >
                                    Gak ah
                                </button>
                            )}

                            <button
                                onClick={() => {
                                    setClicked((p) => ({ ...p, secret: true }))
                                    openModal(secretMessage)
                                }}
                                className="px-6 py-3 bg-gray-400 border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Secret
                            </button>

                            {allClicked && (
                                <button
                                    onClick={() => router.push('/last-page')}
                                    className="mt-4 px-6 py-3 bg-black text-white border-2 border-black rounded-lg font-bold
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Lanjut
                                </button>
                            )}
                            <p>hint : jelajahi semua tombol</p>
                        </div>
                    </>
                )}
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-xs w-full text-center">
                        <pre className="text-xs whitespace-pre-wrap break-words mb-4">
                            {modalText}
                        </pre>

                        <button
                            onClick={() => setShowModal(false)}
                            className="px-6 py-2 bg-green-400 border-2 border-black rounded-lg font-bold w-full"
                        >
                            Pasti Terwujud
                        </button>
                    </div>
                </div>
            )}


        </main>
    )
}
