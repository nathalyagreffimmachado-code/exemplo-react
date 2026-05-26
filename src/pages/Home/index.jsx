import { Link } from 'react-router-dom';
import './style.css';
import { useEffect, useState } from 'react';
import { getCharacteres } from '../../api/rickAndMorty';
import Card from '../../components/Card';
function Home() {
    const [carregando, setCarregando] = useState(true);
    const [personagens, setPersonagens] = useState([]);

    useEffect(() => {
        async function carregar() {
            const dados = await getCharacteres()
            setPersonagens(dados)
            setCarregando(false)
        }

        carregar()
    }, [])
    if (carregando) {
        return (
            <>CARREGANDO...</>)
    }
    return (
        <div className='home page'>
            <h2 className='titulo-lista'> personagens - rick and morrty</h2>

            <div className='lista-personagens'>
                {personagens.map((personagem) => (
                   <Card personagem={personagem}/>
                ))}


            </div>
        </div>
    )
}
export default Home 