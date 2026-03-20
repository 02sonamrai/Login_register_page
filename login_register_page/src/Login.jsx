import { useState } from "react";

function Login({setIsLogin}) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      alert("Login successfully");
    } else {
      alert("Invalid credentials");
    }
  };
  return (
    <div className="bg-purple-400 h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-purple-600 w-80 h-120 rounded-2xl p-6" >
        <h2 className="text-3xl font-bold text-center mb-4">Login</h2>

        <input type="email" name="email"placeholder="Enter your Email" className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-black" onChange={handleChange}/>
        <input type="password" name="password" placeholder="Enter your password" className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-black" onChange={handleChange}/>
        <button type="submit" className="bg-purple-900 text-white p-3 mb-4 h-12 w-full rounded-2xl text-lg hover:cursor-pointer hover:bg-purple-700">Login</button>
        <p className="">
          Don't have an account{"  "}
          <button type="button"
            className="text-black hover:cursor-pointer text-lg font-bold"
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}
export default Login;
