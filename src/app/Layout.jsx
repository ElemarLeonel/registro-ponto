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
function Titulo2({ nome, cor, idade, ativo }) {
    return(
        <div>
            {/* Estilização com JSX */}
            <h1 style={{ color: cor, backgroundColor: cor }}>
                {/* IF Ternário: Passa uma condicional IF dentro do JSX */}
                { ativo ? "Ativo" : nome}
            </h1>
            <p>{idade}</p>
        </div>
    )
}

export default function Layout(){
    return(
        <div>
           <Titulo nome="Rafael" idade={20} cor="#F0F" />
           <Titulo2 nome="Elemar" idade={25} cor="#FF0" ativo={true} />
        </div>
    )
}