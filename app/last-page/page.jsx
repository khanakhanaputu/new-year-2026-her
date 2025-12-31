export default function LastPage() {
    return (
        <main className="relative w-full h-dvh flex flex-col items-center justify-center bg-white 
            bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] 
            bg-[size:40px_40px] overflow-hidden p-5">

            <div
                className="text-center z-10 bg-white p-8 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full"
            >
                <h1 className="text-4xl font-black mb-2">AKU SAYANG KAMUUUU💞</h1>
                <p className=" mt-4 font-medium mb-8">Walau tempat kita jauh, tapi ingatlah bahwa kita masih menatap langit yang sama dan bernapas di bawah matahari yang serupa</p>

                <div className="flex gap-4 justify-center">
                    <a href="https://wa.me/+6285738023792?text=Aku juga sayang kamu"
                        className="px-8 py-3 bg-[#5D95FF] text-black font-bold border-2 border-black rounded-lg
                            shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all
                            active:translate-x-1 active:translate-y-1 active:shadow-none"
                    >
                        Klik aku dong
                    </a>
                </div>
            </div>
        </main>
    )
}