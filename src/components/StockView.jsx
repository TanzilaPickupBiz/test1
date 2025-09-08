import React from "react";

const StockView = ({role})=>{

    const stock = [
        {
            id: 1,
            name : "shoes",
            quantity : 50,
            price: 100
        },
        {
            id:2,
            name:"T-shirt",
            quantity: 30,
            price: 150
        },
        {
            id:3,
            name : "Watch",
            quantity: 20,
            price: 200
        }
    ]
if (role === "admin"){
    return(
        <div className="max-w-4xl border-2 text-center m-auto  p-5">
            <h1 className=" text-blue-600 font-bold text-2xl">Stock Product</h1>
            <div className="border shadow-lg my-5">
                <div className="grid grid-cols-4 font-bold border p-2 gap-5">
                    <h1>Sr.No</h1>
                    <h1>Item</h1>
                    <h1>Quantity</h1>
                    <h1>Price</h1>
                </div>
                <div>
                    {
                        stock.map((item)=>{
                            return(
                                <div className="grid grid-cols-4 p-2 gap-5" key={item.id}>
                                    <h1>{item.id}</h1>
                                    <h1>{item.name}</h1>
                                    <h1>{item.quantity}</h1>
                                    <h1>{item.price}</h1>
                                </div>
                            )
                        })
                    }
                </div>
                {/* <table className="">
                    <thead className="max-w-5xl bg-blue-400 grid grid-cols-3" >
                        <tr className="grid grid-cols-3 ">
                            <th>Item</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            stock.map((item)=>{
                                return(
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.quantity}</td>
                                        <td>{item.price}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table> */}
            </div>
        </div>
    )
}

return (
    <div>
        <h1>Shop </h1>
        <h2>Welcome Shop Owner</h2>
    </div>
)
}

export default StockView;