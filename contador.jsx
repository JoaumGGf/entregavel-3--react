import { useState } from "react";

function Contador() {

    const [contador, setContador] = useState(0);

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
                Exercício de useState
            </h2>

            <p className="text-4xl font-bold text-blue-600 mb-4">
                {contador}
            </p>

            <div className="flex gap-3">

                <button
                    onClick={() => setContador(contador + 1)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Aumentar
                </button>

                <button
                    onClick={() => setContador(contador - 1)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                    Diminuir
                </button>

                <button
                    onClick={() => setContador(0)}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg"
                >
                    Resetar
                </button>

            </div>

        </section>
    );
}

export default Contador;