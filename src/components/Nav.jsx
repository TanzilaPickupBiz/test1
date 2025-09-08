import React from "react";
import { useNavigate } from "react-router-dom";

const Nav = ({ onLogout, role }) => {
    const navigate = useNavigate()
    return (
        <div className="text-end font-bold p-5 space-x-3">
            {role === "admin" && (
                <div className="space-x-3 text-start">
                    <button className="bg-blue-400 text-white text-lg p-2  rounded " onClick={() => navigate("/stock")}>Stock</button>
                    <button className="bg-blue-400 text-white text-lg p-2  rounded " onClick={() => navigate("/addProd")}>Add Product</button>
                </div>
            )}
            <button className="bg-red-500 text-white text-lg p-2  rounded " onClick={onLogout}>Logout</button>
        </div>
    )
}

export default Nav;