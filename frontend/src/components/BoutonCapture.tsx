// fonction attendant un texte
type BoutonCaptureProps = {
    nomPokemon: string;
    onCapture: (nom:string) => void;
};

const BoutonCapture = ({nomPokemon, onCapture}: BoutonCaptureProps) => {
    return (
        <button onClick={() => onCapture(nomPokemon)}>
            Capturer {nomPokemon}
        </button>
    );
}

export default BoutonCapture;