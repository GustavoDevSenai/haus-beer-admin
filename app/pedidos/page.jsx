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

    return(

        <div className="min-h-screen bg-gray-100 p-8">


            <h1 className="text-4xl font-bold mb-8">
                Pedidos
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            { Array.isArray(pedidos) && pedidos.map((pedido)=>(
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

                    </div>


                </div>

            ))}

            </div>

        </div>
    )
}