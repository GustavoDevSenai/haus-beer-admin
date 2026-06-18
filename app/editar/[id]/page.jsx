"use client"

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";


export default function EditarBeer(){

    const {id} = useParams()

    const router = useRouter()

    const [nome,setNome] = useState("")
    const [preco, setPreco] = useState("")
    const [quantidade,setQuantidade] = useState("")
    const [imagem, setImagem] = useState("")

    async function carregarBeer() {
        try {
            const response = await axios.get(
                `http://localhost:8080/beers/${id}`
            )

            setNome(response.data.nome)
            setPreco(response.data.preco)
            setQuantidade(response.data.quantidade)
            setImagem(response.data.imagem)
        } catch (error) {
            console.log(error)
        }
    }

    async function atualizar() {
        try {
            await axios.put(`http://localhost:8080/beers/${id}`,
                {
                    nome,
                    preco: Number(preco),
                    quantidade: Number(quantidade),
                    imagem
                }
            )

            alert("Cerveja atualizada!")

            router.push("/beers")

        } catch (error) {
            console.log(error)
            alert("Erro ao atualizar")
        }
    }


    useEffect(()=>{
        carregarBeer()
    },[])

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

    <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-700">
                ✏️ Editar Cerveja
            </h1>

            <p className="text-gray-500 mt-2">
                Atualize as informações da cerveja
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
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
                type="number"
                placeholder="💰 Preço"
                value={preco ?? ""}
                onChange={(e) => setPreco(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
                type="number"
                placeholder="📦 Quantidade"
                value={quantidade ?? ""}
                onChange={(e) => setQuantidade(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
                type="text"
                placeholder="🖼 URL da imagem"
                value={imagem}
                onChange={(e) => setImagem(e.target.value)}
                className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
                onClick={atualizar}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            >
                Atualizar Cerveja
            </button>

        </div>

    </div>

</div>
    )
    
}