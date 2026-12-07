function Header({ quantidade }) {

    return (
        <header className="bg-slate-900 text-white p-6">

            <div className="max-w-6xl mx-auto flex flex-wrap
                            justify-between items-center gap-4">

                <div>
                    <h1 className="text-3xl font-bold">
                        Tech Store
                    </h1>

                    <p className="text-gray-400">
                        Sua loja de tecnologia
                    </p>
                </div>

                <div className="bg-blue-600 px-4 py-2 rounded-lg">
                    🛒 Carrinho ({quantidade})
                </div>

            </div>

        </header>
    );
}

export default Header;