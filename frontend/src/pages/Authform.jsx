// import React, { useState } from "react";

// function Authform() {
//  const [isLogin, setIsLogin] = useState(true);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   return (
//     <div className="bg-pink-100 mt-20 h-full p-10 w-full flex justify-center items-start">
//       <div className="bg-white flex rounded-2xl gap-5 pl-11 pr-11 flex-col h-100 w-fit justify-center items-start m-10">
//         <h1 className="text-3xl font-bold">{isLogin ? "Sign In" : "Sign Up"}</h1>
//         <form className="flex flex-col gap-5">
//           {/* Show name input only for register */}
//           {!isLogin && (
//             <input
//               className="border rounded-xl w-xl p-2"
//               type="text"
//               placeholder="Your Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//           )}

//           <input
//             className="border rounded-xl w-xl p-2"
//             type="email"
//             placeholder="Email Address"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input
//             className="border rounded-xl w-xl p-2"
//             type="password"
//             placeholder="Enter Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           {/* Submit button (same for both) */}
//           <button className="bg-red-500 rounded-xl border w-xl p-2" type="submit">
//             {isLogin ? "Login" : "Register"}
//           </button>

//           {/* Switch between login/register */}
//           <p>
//             {isLogin ? "Don't have an account? " : "Already have an account? "}
//             <span
//               className="text-red-500 cursor-pointer"
//               onClick={() => setIsLogin(!isLogin)}
//             >
//               {isLogin ? "Register here" : "Login here"}
//             </span>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Authform;
import React, { useState } from "react";
import { login, register } from "../services/userservice.js";

function Authform() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let res;
      if (isLogin) {
        res = await login({ email, password });
        alert("Login successful!");
      } else {
        res = await register({ name, email, password });
        alert("Registration successful!");
      }

      // ✅ Save token & user separately
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user || res.User));

      // ✅ Redirect after login/register
      window.location.href = "/";
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-pink-100 mt-20 h-full p-10 w-full flex justify-center items-start">
      <div className="bg-white flex rounded-2xl gap-5 pl-11 pr-11 flex-col h-100 w-fit justify-center items-start m-10">
        <h1 className="text-3xl font-bold">{isLogin ? "Sign In" : "Sign Up"}</h1>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {/* Show name field only in Register */}
          {!isLogin && (
            <input
              className="border rounded-xl w-xl p-2"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            className="border rounded-xl w-xl p-2"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="border rounded-xl w-xl p-2"
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            className="bg-red-500 rounded-xl border w-xl p-2 text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
          </button>

          {error && <p className="text-red-500">{error}</p>}

          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span
              className="text-red-500 cursor-pointer"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Register here" : "Login here"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Authform;
