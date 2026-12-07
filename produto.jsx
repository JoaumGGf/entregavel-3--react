import { useState } from "react";

function Produto({ produto, adicionarProduto }) {

    const [adicionado, setAdicionado] = useState(false);

    function handleAdicionar() {

        adicionarProduto(produto);

        setAdicionado(true);

        setTimeout(() => {
            setAdicionado(false);
        }, 1000);
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <div className="text-6xl text-center bg-slate-100
                            rounded-lg p-6 mb-4">
                {produto.icone}
            </div>

            <h2 className="text-xl font-bold mb-2">
                {produto.nome}
            </h2>

            <p className="text-gray-500 mb-4">
                {produto.descricao}
            </p>

            <p className="text-2xl font-bold text-blue-600 mb-4">
                R$ {produto.preco.toFixed(2)}
            </p>

            <button
                onClick={handleAdicionar}
                className={`w-full py-3 rounded-lg text-white
                    font-semibold transition-colors
                    ${adicionado
                        ? "bg-green-600"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
            >
                {adicionado
                    ? "✓ Adicionado!"
                    : "Adicionar ao carrinho"
                }
            </button>

        </div>
    );
}

export default Produto;