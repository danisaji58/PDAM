"use client";

import { BASE_API_URL } from "@/global";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

type responseRegister = {
  success: boolean;
  message: string;
  token?: string;
  role?: string;
};

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${BASE_API_URL}/adminis/`,
        { name, phone, username, password },
        {
          headers: {
            "Content-Type": "application/json",
            "app-key": "664f0786900d002d9a67e11aebc58a9efd5939a1",
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message, { containerId: "toastRegister" });
        setTimeout(() => router.replace("/admin/login"), 1000);
      } else {
        toast.warning(response.data.message, { containerId: "toastRegister" });
      }
    } catch (error) {
      toast.error("Register gagal", { containerId: "toastRegister" });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ToastContainer containerId="toastRegister" />
      <div className="w-3/6 p-8 bg-white rounded shadow-md">
        <h1 className="text-2xl text-black font-bold mb-4">Admin Register</h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Name</label>
            <input
              className="w-full p-2 border rounded"
              type="text"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Phone</label>
            <input
              className="w-full p-2 border rounded"
              type="tel"
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Username</label>
            <input
              className="w-full p-2 border rounded"
              type="text"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              className="w-full p-2 border rounded"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/admin/login" className="text-blue-500 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
