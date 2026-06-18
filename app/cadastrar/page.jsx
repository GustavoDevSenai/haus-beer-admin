"use client"

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";



export default function Cadastrar(){

    const [nome,setNome] = useState("")
    const [preco, setPreco] = useState("")
    const [quantidade,setQuantidade] = useState("")
    const [imagem, setImagem] = useState("")

    const router = useRouter()

    async function salvar() {
        
        try {
            await axios.post("http://localhost:8080/beers",{
                nome,
                preco: Number(preco),
                quantidade:Number(quantidade),
                imagem
            })

            alert("Cerveja cadastrada com sucesso!")

            router.push("/beers")

        } catch (error) {
            console.log(error)
            alert("Erro ao cadastrar")
        }


    }

    return(

       <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-amber-700">
                🍺 Nova Cerveja
            </h1>

            <p className="text-gray-500 mt-2">
                Cadastre uma nova cerveja no estoque
            </p>
        </div>

        {imagem && (
            <div className="flex justify-center mb-6">
                <img
                    src={imagem}
                    alt="Preview"
                    className="w-36 h-36 object-contain bg-gray-50 p-2 rounded-xl border"
                />
            </div>
        )}

        <div className="flex flex-col gap-4">

            <input
                type="text"
                placeholder="🍺 Nome da cerveja"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
                type="number"
                placeholder="💰 Preço"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
                type="number"
                placeholder="📦 Quantidade"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <input
                type="text"
                placeholder="🖼 URL da imagem"
                value={imagem}
                onChange={(e) => setImagem(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <button
                onClick={salvar}
                className="bg-amber-600 hover:bg-amber-700 text-white font-semibold p-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            >
                Salvar Cerveja
            </button>

        </div>

    </div>

</div>
    )



}