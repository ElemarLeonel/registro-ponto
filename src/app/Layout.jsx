import { useEffect, useState } from "react";

// Propriedade com props
function Titulo(props){
    return(
        <div>
            <h1 style={{ color: props.cor }}>{props.nome}</h1>
            <p>{props.idade}</p>
        </div>
    )
}

// Forma desestruturada: Trago as propriedades que realmente vou utilizar 
// de um objeto
function Titulo2({ nome = "Elemar", cor, idade, ativo }) {
    return(
        <div>
            {/* Estilização com JSX */}
            <h1 style={{ color: cor }}>
                {/* IF Ternário: Passa uma condicional IF dentro do JSX */}
                { ativo ? "Ativo" : nome}
            </h1>
            <p>{idade}</p>
        </div>
    )
}

// Componente com filhos
function Saudacao({ children }) {
    return(
        <div>
            { children }
        </div>
    )
}

function Contador(){
    // nome: valor da propriedade
    // setNome: função que é responsável por alterar o nome.
    const [nome, setNome] = useState("");
    const [ativo, setAtivo] = useState(false);

    // 1º parâmetro: função que será executada
    // 2º parâmetro: qual(is) propriedade(s) serão utilizadas para re-renderizar o componente
    useEffect(() => {
        console.log("Re-renderizei")
        document.title = `Seu nome é ${nome}`
    }, [nome])

    return(
        <div className="flex items-center justify-center border border-black">
            <p className="font-bold">Meu nome é { nome }</p>
            {/* Cor de fundo pink na tonalidade 300 */}
            {/* Cor do texto branca */}
            {/* Espaçamento Eixo X - 3.5 (x4) - 14px */}
            <button className="bg-pink-300 text-white px-3.5"
            // Mesmo efeito com a propriedade style
            style={{ backgroundColor: "#FDA5D5", color: "white", paddingInline: "14px" }} 
            onClick={() => setNome("Elemar")}>Trocar de nome</button>
            <button onClick={() => setAtivo(true)}>Trocar de status</button>
        </div>
    )
}

export default function Layout(){
    return(
        <div>
           <Titulo nome="Rafael" idade={20} cor="#F0F" />
           <Titulo2 nome="Lucas" idade={25} cor="#fff" ativo={false} />
           <Saudacao>
                <h2>Teste</h2>
           </Saudacao>
           <Contador />
        </div>
    )
}