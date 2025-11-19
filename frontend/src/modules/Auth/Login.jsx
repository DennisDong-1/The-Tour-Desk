import { useState } from "react";
import { loginUser } from "../../api/auth";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginUser(form);
    localStorage.setItem("access", res.data.access);
    alert("Logged in!");
  };

  return (
    <form onSubmit={submit} className="p-6 max-w-sm mx-auto space-y-4">
      <input
        type="text"
        placeholder="Username"
        className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 w-full"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="bg-blue-600 text-white p-2 w-full">Login</button>
    </form>
  );
}
