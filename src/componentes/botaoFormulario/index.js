import './BotaoFormulario.css'

const BotaoFormulario = (props) => {
    return (
        <button className='botao'>
            {props.children}
        </button>
    )
}

export default BotaoFormulario