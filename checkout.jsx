import { useState } from "react";

function Checkout({ carrinho, total, finalizarCompra }) {

    const [nome, setNome] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        setSucesso("");

        if (!nome.trim()) {
            setErro("O campo nome é obrigatório.");
            return;
        }

        if (carrinho.length === 0) {
            setErro("Adicione produtos ao carrinho.");
            return;
        }

        setErro("");

        setSucesso(
            `Obrigado, ${nome.trim()}! Compra realizada com sucesso.`
        );

        finalizarCompra();

        setNome("");
    }

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold mb-4">
                Finalizar compra
            </h2>

            <form onSubmit={handleSubmit} noValidate>

                <label
                    htmlFor="nome"
                    className="block font-medium mb-2"
                >
                    Nome completo
                </label>

                <input
                    id="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    value={nome}
                    onChange={event => {
                        setNome(event.target.value);
                        setErro("");
                        setSucesso("");
                    }}
                    className={`w-full border-2 rounded-lg p-3
                        outline-none
                        ${erro && !nome.trim()
                            ? "border-red-500 bg-red-50"
                            : "border-gray-300 focus:border-blue-500"
                        }`}
                />

                {erro && (
                    <p className="text-red-600 text-sm mt-2">
                        {erro}
                    </p>
                )}

                {sucesso && (
                    <div className="bg-green-100 text-green-800
                                    border border-green-400
                                    rounded-lg p-4 mt-4">
                        {sucesso}
                    </div>
                )}

                <p className="text-xl font-bold mt-6 mb-4">
                    Valor da compra: R$ {total.toFixed(2)}
                </p>

                <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700
                               text-white font-bold py-3 rounded-lg"
                >
                    Confirmar compra
                </button>

            </form>

        </section>
    );
}

export default Checkout;