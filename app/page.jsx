'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const allowedNames = Array.from({ length: 100 }, (_, i) => "nov" + "a".repeat(i + 1));

  const handleSubmit = (e) => {
    e.preventDefault()

    const normalizedName = name.toLowerCase()

    if (!allowedNames.includes(normalizedName)) {
      setError(`Maaf ${normalizedName.toUpperCase()} Tidak Memiliki Akses`)
      return
    }

    // set cookie akses
    document.cookie = 'access=true; path=/'

    router.push('/gift')
  }

  return (
    <main className=' w-3/4 md:w-2/4 mx-auto h-dvh flex items-center justify-center flex-col bg-white 
  bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
  bg-[size:40px_40px]'>

      <h1 className='mb-12 font-black text-3xl text-center'>Tak Kenal Maka Tak Sayang hehe</h1>

      {error && <p className='text-center text-red-700 font-bold px-1 py-2 bg-red-400 text-sm
              border-2 border-black 
              rounded-lg mb-3'>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col w-full items-center">
          <input
            className='border-2 px-3 py-2 rounded-xl bg-white'
            type="text"
            placeholder="Tapi Kasi Nama Dulu"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            type="submit"
            className="
              mt-3 w-2/4 py-2 
              bg-blue-400 
              text-black font-semibold 
              border-2 border-black 
              rounded-lg
              shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
              transition-all
              hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
              active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            Akses
          </button>
        </div>
      </form>

    </main>
  )
}
