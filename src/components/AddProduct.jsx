import React from "react";

const AddProduct = ()=>{
    return(
        <div  className="border-2 rounded shadow-xl text-center max-w-xl m-auto p-5 mt-10">
            <h1 className="text-2xl my-5 font-extrabold text-blue-800">Add Product</h1>
            <form  className="grid grid-cols-1 gap-5">
                <div>
                    <span>Name :  </span>
                    <input className="border p-2 rounded"  placeholder="Enter Name " required />
                </div>
                <div>
                    <span>Price :  </span>
                    <input className="border p-2 rounded"  placeholder="Enter Price " required />
                </div>
                <div>
                    <span>Quantity :  </span>
                    <input className="border p-2 rounded"  placeholder="Enter Quantity " required />
                </div>
                <div>
                    <button className="bg-orange-600 rounded font-bold text-white p-2 w-full" type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default AddProduct;