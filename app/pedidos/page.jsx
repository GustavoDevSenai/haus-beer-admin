"use client"

import axios from "axios";
import { useEffect, useState } from "react";



export default function Pedidos(){

    const [pedidos, setPedidos] = useState([])


    async function buscarPedidos() {

        const response = await axios.get(
            "http://localhost:8080/pedidos"
        )
        setPedidos(response.data)
        console.log(response.data)
    }

    useEffect(()=>{
        buscarPedidos()
    },[])


    async function alterarStatus(id, status) {
        await axios.put(`http://localhost:8080/pedidos/${id}/status?status=${status}`)

        buscarPedidos()
    }


    return(

        <div className="min-h-screen bg-gray-100 p-8">


            <h1 className="text-4xl font-bold mb-8">
                Pedidos
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            { pedidos.map((pedido)=>(
                <div key={pedido.id}
                className="bg-white rounded-xl shadow-lg p-6"
                >

                    <h2 className="text-2xl font-bold mb-2">
                        Mesa {pedido.mesa}
                    </h2>

                    <p className="mb-4 text-gray-500">
                        {pedido.status}
                    </p>


                    <div className="space-y-2">

                        {pedido.itens.map((item)=>(
                            <div key={item.id} className="flex justify-between">
                                <span>
                                    {item.beer.nome}
                                </span>

                                <span>
                                    Quantidade:{item.quantidade}
                                </span>
                            </div>
                        ))}

                <div className="flex gap-2 mt-4">

                <button
                    onClick={()=> alterarStatus(pedido.id, "PREPARANDO")}
                    className="bg-blue-500 text-white px-3 pt-2 rounded"
                    >
                        Preparar
                    </button>

                    <button
                    onClick={()=> alterarStatus(pedido.id, "ENTREGUE")}
                    className="bg-green-500 text-white px-3 pt-2 rounded"
                    >
                        
                    Entregue
                    </button>
                </div>

                    </div>


                </div>

                

            ))}

            </div>


            

        </div>
    )
}