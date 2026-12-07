import { useState } from 'react';
export default function Compteur() {

    const [score, setScore] = useState(0);

    return (
        <div>
            <p>Score : {score}</p>
            <button onClick={() => setScore(score + 1)}>+1</button>
        </div>
    );
}