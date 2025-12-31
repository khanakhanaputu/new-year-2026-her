export default function AboutYouPage() {
    return (
        <main
            style={{
                minHeight: '100dvh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
                textAlign: 'center',
            }}
        >
            <div style={{ maxWidth: 600 }}>
                <h1>Heyy Nova</h1>

                <p style={{ marginTop: 16, lineHeight: 1.6 }}>
                    Kamu telah melakukan yang terbaik tahun ini, selamat atas perjuanganmu tahun ini
                    <br />
                    If I could give you one gift for the New Year, it would be the ability to see yourself through my eyes. Then you’d know why I never get tired of saying how proud I am of you
                    <br />
                    I want to spend the rest of my life being your loudest cheerleader. I am infinitely proud of the person you are, and even prouder to be the one standing by your side.
                </p>
                <p style={{ marginTop: 16, lineHeight: 1.6 }}>
                    Kamu tu deskripsi dari cantik, manis, lucu, imut, dan ngangenin. <br></br>
                    Aku ga peduli kekurangan apapun yang kamu punya, as long as it's you I will always be love you
                </p>

                <p style={{ marginTop: 16 }}>
                    Tiap ada lagu ini, aku selalu keinget mu:
                </p>

                <a
                    href="https://youtu.be/tGv7CUutzqU?si=d2rIXeAC7R5OYWto"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-block',
                        marginTop: 20,
                        padding: '10px 16px',
                        backgroundColor: '#000',
                        color: '#fff',
                        textDecoration: 'none',
                        borderRadius: 6,
                    }}
                >
                    🎧 Klik dong
                </a>
                <br />
                <a href="/wish" style={{
                    display: 'inline-block',
                    marginTop: 20,
                    padding: '10px 16px',
                    backgroundColor: '#000',
                    color: '#fff',
                    textDecoration: 'none',
                    borderRadius: 6,
                    marginLeft: '5px'
                }}>Next</a>
                <p className="mt-10">hehe :</p>
                <p><a className="underline" href="https://youtu.be/nneH6vs3ah8?si=-KG0UGz3ZxuGCMLI">Lagu yang bikin aku semangat</a> | <a className="underline" href="https://github.com/khanakhanaputu/new-year-2026-her">Akses Kode</a> | <span className="font-black italic">Chat dong hehe</span></p>
            </div>
        </main>
    )
}
