function Carrinho({ carrinho, removerProduto, total }) {

    return (
        <section className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-2xl font-bold mb-4">
                🛒 Meu carrinho
            </h2>

            {carrinho.length === 0 ? (

                <p className="text-gray-500">
                    Seu carrinho está vazio.
                </p>

            ) : (

                <div className="space-y-4">

                    {carrinho.map(item => (

                        <div
                            key={item.cartId}
                            className="flex flex-wrap justify-between
                                       items-center gap-3 border-b pb-4"
                        >

                            <div>
                                <h3 className="font-bold">
                                    {item.nome}
                                </h3>

                                <p className="text-gray-500">
                                    R$ {item.preco.toFixed(2)}
                                </p>
                            </div>

                            <button
                                onClick={() => removerProduto(item.cartId)}
                                className="bg-red-600 hover:bg-red-700
                                           text-white px-4 py-2 rounded-lg"
                            >
                                Remover
                            </button>

                        </div>

                    ))}

                </div>

            )}

            <div className="border-t mt-6 pt-4">

                <p className="text-2xl font-bold">
                    Total: R$ {total.toFixed(2)}
                </p>

            </div>

        </section>
    );
}

export default Carrinho;