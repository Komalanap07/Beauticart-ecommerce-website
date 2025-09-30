import React, { useState } from "react";
import { login } from "../services/userservice.js";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, seterror] = useState("");
  const [loading, setLoading] = useState(false);
  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    seterror("");
    try {
      const user = await Login({ email, password });
      console.log("user logged:", user);
      alert("Login Successful");
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "/";
    } catch (e) {
      seterror(e.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-pink-100 mt-20 h-full p-10  w-full flex justify-center items-start ">
      <div className=" bg-white flex rounded-2xl gap-5 pl-11 pr-11 flex-col  h-100 w-fit flex justify-center items-start m-10">
        <h1 className="text-3xl font-bold">Sign In</h1>
        <form action="" className="flex flex-col gap-5">
          <input
            className=" border rounded-xl w-xl p-2"
            type="email"
            value={email}
            required
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Email Address"
          />
          <input
            className=" border rounded-xl w-xl p-2"
            type="password"
            value={password}
            required
            onChange={(e)=>setPassword(e.target.value)}
            name=""
            id=""
            placeholder="enter password"
          />
          <button className="bg-red-500 rounded-xl border w-xl p-2">
            Submit
          </button>
          <p>
            Don't have an account? <a className="text-red-500">Register here</a>{" "}
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
