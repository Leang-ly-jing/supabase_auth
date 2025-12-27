// "use client";
// import { loginWithGoogle } from "@/action/auth";
// import { Button } from "@/components/ui/button";

// export default function Home() {
//   async function handleLogin() {
//     const {url} = await loginWithGoogle("/dashboard")
//     if (url){
//       window.location.href = url
//     }

//   }
//   return (
//     <div className="h-screen w-full flex items-center justify-center bg-gray-50">
//       <div className="bg-white shadow-lg rounded-2xl p-8 sm:w-96 w-full flex flex-col items-center">
//         <header className="text-center mb-6">
//           <h1 className="text-3xl font-semibold text-gray-900">Login with Google</h1>
//           <p className="mt-2 text-gray-500 text-sm">
//             Sign in to access your account securely
//           </p>
//         </header>

//         <form className="w-full" action={handleLogin}>
//           <Button
//             className="flex w-full items-center justify-center gap-x-3 border border-gray-300 hover:bg-gray-100 transition-colors"
//             variant={"outline"}
//             type="submit"
//           >
//             <img
//               width="24"
//               height="24"
//               src="https://img.icons8.com/fluency/48/google-logo.png"
//               alt="google-logo"
//             />
//             Continue with Google
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { loginWithGoogle } from "@/action/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    // Email/password login logic (if any)
    console.log(email, password);

    // Google login
    const { url } = await loginWithGoogle("/dashboard");
    if (url) {
      window.location.href = url;
    }
  }

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 sm:w-96 w-full flex flex-col items-center">
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-gray-500 text-sm">
            Sign in to access your account securely
          </p>
        </header>

        <form className="w-full flex flex-col gap-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Sign in
          </Button>

          <div className="flex items-center justify-center my-2 text-gray-400 text-sm">OR</div>

          <Button
            type="button"
            onClick={handleLogin}
            className="flex w-full items-center justify-center gap-x-3 border border-gray-300 hover:bg-gray-100 transition-colors rounded-lg py-2"
            variant={"outline"}
          >
            <img
              width="24"
              height="24"
              src="https://img.icons8.com/fluency/48/google-logo.png"
              alt="google-logo"
            />
            Continue with Google
          </Button>
        </form>
      </div>
    </div>
  );
}
