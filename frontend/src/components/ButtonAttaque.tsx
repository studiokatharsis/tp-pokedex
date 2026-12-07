export default function CartePikachu() {

    //fonction qui attend u nom en parametre
    const attaquer = (nomAttaque: string) => {
        alert(`Pikachu utiliser l'attaque ${nomAttaque} !`);
    };

    return (
        <div className="p-6 max-w-sm bg-slate-800 text-white rounded-x1 shadow-md text-center space-y-4">
            <h2 className="text-x1 font-bold">Pikachu</h2>

        {/* quand on doit passer paramètre wrap */}
        <button
        onClick={() => attaquer("Eclair")}
        className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 px-4 py-2 rounded-lg font-bold cursor-pointer">
            Attaquer !
        </button>

        </div>
    );
}