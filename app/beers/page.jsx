"use client"

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";



export default function Beers(){

    const [beers, setBeers] = useState([])
    const [pesquisa, setPesquisa] = useState("")

    
    async function carregarCervejas() {
        try {
            const response = await axios.get('http://localhost:8080/beers')

        setBeers(response.data)
        
        } catch (error) {
            console.log(error)
        }
    }

    async function excluir(id) {
        
        const confirmar = confirm("Deseja realmente excluir esta cerveja?")

        if(!confirmar) return 

        try {
            await axios.delete(`http://localhost:8080/beers/${id}`)

            carregarCervejas()
        } catch (error) {
            console.log(error)
            alert("Erro ao excluir!")
        }

    }

    useEffect(()=>{
        carregarCervejas()
    },[])


    //funcao pra filtrar as bebidas
    const beersFiltradas = beers.filter((beer)=>(
        beer.nome.toLowerCase().includes(pesquisa.toLowerCase())
    ))

    return(
       <div className="min-h-screen bg-gray-100">

    {/* Header */}
    <header className="bg-gradient-to-r from-amber-700 to-yellow-500 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
            <div>
                <h1 className="text-4xl font-bold">
                    🍺 HAUS BEER ADMIN
                </h1>
                <p className="text-sm opacity-90">
                    Gerenciamento de estoque e produtos
                </p>
            </div>

            <Link
                href="/cadastrar"
                className="bg-white text-amber-700 font-semibold px-5 py-3 rounded-lg shadow hover:scale-105 transition"
            >
                + Nova Cerveja
            </Link>
        </div>
    </header>

    {/* Conteúdo */}
    <div className="max-w-7xl mx-auto p-6">

    <div className="my-6">
        <input
        type="text"
        placeholder="🔍 Pesquisar cerveja..."
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
        className="w-full md:w-96 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
    </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Estoque de Cervejas
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {beersFiltradas.map((beer) => (

                <div
                    key={beer.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                >

                    <div className="flex justify-center mb-4">
                     <img
                        src={beer.imagem}
                        alt={beer.nome}
                        className="w-28 h-28 object-cover rounded-lg shadow"
                    />
                    </div>

                    <div className="p-5">

                        <h2 className="text-xl font-bold text-gray-800">
                            {beer.nome}
                        </h2>

                        <p className="text-green-600 text-2xl font-bold mt-2">
                            R$ {beer.preco}
                        </p>

                        <div className="mt-3">
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                Estoque: {beer.quantidade}
                            </span>
                        </div>

                        <div className="flex gap-3 mt-6">

                            <Link
                                href={`/editar/${beer.id}`}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition text-center"
                            >
                                ✏️ Editar
                            </Link>

                            <button
                                onClick={() => excluir(beer.id)}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                            >
                                🗑 Excluir
                            </button>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    </div>

</div>
    )

}