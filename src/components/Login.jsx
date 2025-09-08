import React, { useState } from "react";

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (email === "admin@store.com" && password === "12345"){
            onLogin("admin");
        }else if (email === "shop@store.com" && password === "12345") {
            onLogin("shop")
        }
    }

    return (
        <div className="border-2 rounded shadow-xl text-center w-96 m-auto p-5 mt-10" >
            <h1 className="text-2xl my-5 font-extrabold text-blue-800">Login</h1>
            <form className="grid grid-cols-1 gap-5" onSubmit={submit}>
                <div>
                    <span>Email :  </span>
                    <input className="border p-2 rounded" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email " required />
                </div>
                <div>
                    <span>Password : </span>
                    <input className="border p-2 rounded" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password" required />
                </div>
                <div>
                    <button className="bg-orange-600 rounded font-bold text-white p-2 w-full" type="submit">Sign in</button>
                </div>
            </form>
        </div>
    )
}
export default Login;