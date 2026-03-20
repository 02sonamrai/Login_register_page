import { useState } from "react";

function Register({ setIsLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const validate = () => {
    let err = {};
    if (!formData.name) err.name = "Name required";
    if (!formData.email.includes("@")) err.email = "Enter valid format";
    if (formData.password.length < 6)
      err.password = "Password must be six character";
    return err;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate();
    setErrors(validationError);
    if (Object.keys(validationError).length > 0) return;

    localStorage.setItem("user", JSON.stringify(formData));

    alert("Register successfully");
  };
  return (
    <div className="bg-purple-400 flex items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-purple-600 p-10 rounded-2xl shadow-lg w-80 h-130"
      >
        <h2 className="text-3xl font-bold text-center mb-4">Register</h2>
        <input
          name="name"
          placeholder="Enter name"
          onChange={handleChange}
          className="w-full p-2 mb-5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        <p className="text-red-600">{error.name}</p>
        <input
          name="email"
          placeholder="Enter your Email"
          onChange={handleChange}
          className="w-full p-2 mb-5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        <p className="text-red-600">{error.email}</p>

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          onChange={handleChange}
          className="w-full p-2 mb-5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        <p className="text-red-600">{error.password}</p>
        <button
          type="submit"
          className="bg-purple-900 text-white p-3 mb-4 h-12 w-full rounded-2xl text-lg hover:cursor-pointer hover:bg-purple-700"
        >
          Register
        </button>
        <p className="text-center text-lg text-black font-semibold">
          Already have an account?{" "}
          <span
          
            className="text-black font-extrabold hover:cursor-pointer"
            onClick={() => setIsLogin(true)}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
export default Register;
