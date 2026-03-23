import type { CSSProperties } from "react";

export function MyAwesomeApp() {
    const firstName = "Kevin";
    const surname = "herrera"

    const myStyles : CSSProperties = {
        background: 'red',
        marginTop: '20px',
        padding: '10px',
        gap: '10px'
    }

    return (
        <>
            <h1>{firstName}</h1>
            <h3 >{surname}</h3>
            <div style={myStyles}>
                <h2>Hola dentro de un div</h2>
            </div>
        </>
    )
}