import { useState } from "react"

export const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [companyDocument, setCompanyDocument] = useState("");

    // const [loading, setLoading] = useState(false);
    // const [error, setError] = useState("");

    // function alterarNome(e){
    //     setName(e.target.value);
    //     console.log(name);
    // }

    return(
        <div className="min-h-screen bg-orange-200 flex items-center justify-center p-4">
            <div className="max-w-md mx-auto space-y-8">
                <div className="text-center">
                    <img src="images/logo.jpg" alt="Logo" className="mx-auto h-8 w-8 rounded-full" />
                    <h2 className="text-3xl font-bold text-gray-900">
                        Registro de P<span className="text-orange-500">ON</span>to
                    </h2>
                    <p className="mt-2 text-sm text-gray-600"> 
                        { isLogin ? "Acessar sua conta" : "Crie sua conta"} 
                    </p>
                </div>

                <form className="mt-8 space-y-6">
                    <div className="bg-white rounded-lg shadow-md space-y-4 px-5 py-2.5">
                        {/* { !isLogin && ( */}
                            <>
                            <div>
                                <label className="font-semibold text-sm" htmlFor="name">Nome</label>
                                <input type="text" id="name" required={!isLogin} value={name} onChange={(e) => setName(e.target.value)} 
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="Digite o seu nome"
                                />
                            </div>
                            <div>
                                <label className="font-semibold text-sm" htmlFor="companyName">Nome da Empresa</label>
                                <input type="text" id="companyName" required={!isLogin} value={companyName} onChange={(e) => setCompanyName(e.target.value)} 
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="Digite o nome da empresa"
                                />
                            </div>
                            <div>
                                <label className="font-semibold text-sm" htmlFor="companyDocument">CNPJ</label>
                                <input type="text" id="companyDocument" required={!isLogin} value={companyDocument} onChange={(e) => setCompanyDocument(e.target.value)} 
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="Digite o CNPJ da empresa"
                                />
                            </div>
                            </>
                        {/* ) } */}
                    </div>
                </form>
            </div>
        </div>
    )
}