'use client'

import { useState } from 'react'

export default function WishPage() {
    const [step, setStep] = useState(0)
    const [showNo, setShowNo] = useState(true)
    const [hideNo, setHideNo] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [modalText, setModalText] = useState('')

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

    const handleNext = () => {
        if (step < steps.length) {
            setStep(step + 1)
        }
    }

    const handleHideNo = () => {
        setHideNo(true)
        setTimeout(() => {
            setShowNo(false)
        }, 300)
    }

    const openModal = (text) => {
        setModalText(text)
        setShowModal(true)
    }

    const textPertama = "Harapan ku untuk tahun ini, aku bisa jadi versi terbaik dari diriku dan terus berkembang jadi yang terbaik, aku harap aku bisa jadi pribadi yang lebih baik lagi untuk keluarga, teman dan tentunya kamu. I really want to see your face EVERYDAY (☆▽☆)ヾ(≧▽≦*)o"

    const textKedua = "Apa yang kamu harapkan bisa terwujud TAPI YANG POSITIF YA (～￣▽￣)～. "
    const secretMessage = `
01000001 01001011 01010101 00100000 01010011 01000001 01011001 01000001 01001110 01000111 00100000 01001011 01000001 01001101 01010101 00101100 00100000 01010011 01000001 01011001 01000001 01001110 01000111 00100000 01000010 01000001 01001110 01000111 01000101 01010100 00101110 00100000 01000010 01010101 01001011 01000001 01001110 00100000 01010011 01000101 01000010 01000001 01000111 01000001 01001001 00100000 01010100 01000101 01001101 01000001 01001110 00101100 00100000 01001011 01000101 01001100 01010101 01000001 01010010 01000111 01000001 00101100 00100000 01000001 01010100 01000001 01010101 00100000 01000001 01010000 01000001 01001100 01000001 01001000 00100000 01001001 01010100 01010101 00100000 01010100 01000001 01010000 01001001 00100000 01010011 01000101 01000010 01000001 01000111 01000001 01001001 00100000 01010000 01000001 01010010 01010100 01001110 01000101 01010010 00100000 01001000 01001001 01000100 01010101 01010000
    `
    return (
        <main
            className="relative w-full h-dvh flex flex-col items-center justify-center bg-white 
      bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
      bg-[size:40px_40px] overflow-hidden p-5"
        >
            <div className="text-center z-10 bg-white p-8 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full">

                {/* STEP 0–2 */}
                {step < steps.length && (
                    <>
                        <h1 className="text-lg font-bold">
                            {steps[step].text}
                        </h1>

                        <button
                            onClick={handleNext}
                            className={`px-8 py-3 text-black font-bold border-2 border-black rounded-lg
              shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all
              active:translate-x-1 active:translate-y-1 active:shadow-none mt-5
              ${steps[step].color}`}
                        >
                            {steps[step].button}
                        </button>
                    </>
                )}

                {/* STEP TERAKHIR */}
                {step === steps.length && (
                    <>
                        <h1 className="text-lg font-bold mb-6">
                            Oke sekarang giliranku yaa
                        </h1>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={() => openModal(textPertama)}
                                className="px-6 py-3 bg-[#5D95FF] border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Iya
                            </button>

                            <button
                                onClick={() => openModal(textKedua)}
                                className="px-6 py-3 bg-[#4ADE80] border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Iya tapi hijau
                            </button>

                            {showNo && (
                                <button
                                    onClick={handleHideNo}
                                    className={`px-6 py-3 bg-[#FFD84D] border-2 border-black rounded-lg font-bold
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                  transition-all duration-300 ease-out
                  ${hideNo ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'}`}
                                >
                                    Gak ah
                                </button>
                            )}

                            <button
                                onClick={() => openModal(secretMessage)}
                                className="px-6 py-3 bg-gray-400 border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Secret
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-xs w-full text-center animate-fadeIn">
                        <p className="text-xs whitespace-pre-wrap break-words mb-4">
                            {modalText}
                        </p>

                        <button
                            onClick={() => setShowModal(false)}
                            className="px-6 py-2 bg-green-400 border-2 border-black rounded-lg font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                        >
                            Pasti Terwujud
                        </button>
                    </div>
                </div>
            )}
        </main>
    )
}
