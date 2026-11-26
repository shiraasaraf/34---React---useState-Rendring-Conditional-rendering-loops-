export default function Page ({ title, children }) {
    return (
        <main style={{ border: '2px solid black', padding: 16 }}>

            <h1>{title}</h1>
            {children}

        </main>    

    )

}