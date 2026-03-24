import React, { useState, useEffect } from 'react';
import './UserGenerator.css';

export default function UserGenerator() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalUsuarios, setTotalUsuarios] = useState(0);
    const [genero, setGenero] = useState("")

    // Função assíncrona para buscar dados da API
    const fetchUsers = async (genero: string) => {
        setLoading(true);
        try {
            // Buscamos 5 usuários aleatórios. 
            // Dica: Altere o número após 'results=' para carregar mais!
            const response = await fetch(`https://randomuser.me/api/?results=5&gender=${genero}`);
            const data = await response.json();

            // A API RandomUser entrega os dados dentro da propriedade .results
            setUsuarios(data.results);
            setTotalUsuarios(totalUsuarios + 5)
        } catch (error) {
            console.error("Erro ao carregar usuários:", error);
        } finally {
            setLoading(false);
        }
    };

    // useEffect: Faz a primeira busca assim que o componente é montado
    useEffect(() => {
        fetchUsers(genero);
    }, [genero]);

    return (
        <div className="user-container">
            <header className="user-header">
                <div className="flex flex-col gap-1">
                    <h2>👥 Gerador de Equipe</h2>
                    <p className='text-sm'>Total de talentos encontrados: {totalUsuarios}</p>
                </div>
                <div className='gap-2 flex flex-row'>

                    <button
                        onClick={() => fetchUsers(genero)}
                        disabled={loading}
                        className="refresh-button"
                    >
                        {loading ? 'Buscando...' : '🔄 Gerar Novos'}
                    </button>
                    <button
                        onClick={() => setUsuarios([])}
                        className='bg-red-600 py-2 px-4 rounded-lg text-white font-bold cursor-pointer hover:bg-red-700 transition-all duration-300'
                    >
                        Limpar Lista
                    </button>
                </div>
            </header>

            <div className='flex flex-row gap-4 mt-4'>

                <button
                    onClick={() => setGenero("")}
                    className='rounded-lg bg-yellow-500 hover:bg-yellow-500/80 text-white font-medium py-2 px-3 cursor-pointer transition-all duration-300'
                >
                    Ambos
                </button>

                <button
                    onClick={() => setGenero("male")}
                    className='rounded-lg bg-blue-800 hover:bg-blue-800/80 text-white font-medium py-2 px-3 cursor-pointer transition-all duration-300'
                >
                    Apenas Homens
                </button>

                <button
                    onClick={() => setGenero("female")}
                    className='rounded-lg bg-pink-600  hover:bg-pink-600/80 text-white font-medium py-2 px-3 cursor-pointer transition-all duration-300'
                >
                    Apenas Mulheres
                </button>

            </div>

            <div className="user-grid">
                {usuarios.length === 0 && !loading ? (
                    <p className="loading-text">Nenhum usuário selecionado. Clique em Gerar Novos...</p>
                ) : loading ? (
                    <p className="loading-text">Carregando novos perfis...</p>
                ) : (
                    usuarios.map((user) => (
                        <div
                            key={user.login.uuid}
                            className={user.dob.age > 50 ? "user-card-senior" : "user-card"}
                        >
                            <img src={user.picture.medium} alt={user.name.first} />
                            <div className="user-info">
                                <strong>{user.name.first} {user.name.last}</strong>
                                <p>{user.email}</p>
                                <span>📍 {user.location.city}, {user.location.country}</span>

                                {user.dob.age > 50 ? (
                                    <p className="mt-3 p-1 text-sm rounded font-medium text-white bg-[#ffda03] w-25 text-center">
                                        Sênior
                                    </p>
                                ) : (
                                    <p className="mt-3 p-1 text-sm rounded font-medium text-white bg-gray-300 w-30 text-center">
                                        Jovem Talento
                                    </p>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}