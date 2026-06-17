import { useState } from "react";

// FIREBASE
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

// AXIOS
import axios from "axios";

export default function Login({ onLogin }) {
  const [phone, setPhone] = useState("");

  // 🔥 GOOGLE LOGIN
  const loginGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      // SIMPAN USER KE DATABASE
      const res = await axios.post("http://https://chatify-backend-production-fdfa.up.railway.app/users", {
        google_id: user.uid,
        name: user.displayName,
        email: user.email,
        avatar: user.photoURL,
      });

      // SIMPAN SESSION
      localStorage.setItem(
        "chatify_user",
        JSON.stringify(res.data)
      );

      // MASUK DASHBOARD
      onLogin();

    } catch (err) {
  console.log("FULL ERROR", err);

  alert("MESSAGE: " + err.message);
  alert("CODE: " + err.code);

  if (err.config) {
    alert("URL: " + err.config.url);
  }

  if (err.response) {
    alert("STATUS: " + err.response.status);
  }
}
  };

  return (
  <div
    className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-[#0b141a]
      via-[#111b21]
      to-[#202c33]
      p-5
    "
  >

    <div
      className="
        w-full
        max-w-md
        bg-white/5
        backdrop-blur-xl
        border
        border-white/10
        rounded-3xl
        p-10
        shadow-2xl
      "
    >

      <div className="text-center">

        <div
          className="
            w-20
            h-20
            mx-auto
            rounded-3xl
            bg-gradient-to-r
            from-cyan-400
            to-blue-600
            flex
            items-center
            justify-center
            text-4xl
            font-bold
            text-white
            mb-5
          "
        >
          C
        </div>

        <h1
          className="
            text-4xl
            font-bold
            text-white
            mb-2
          "
        >
          Chatify
        </h1>

        <p
          className="
            text-gray-400
            mb-8
          "
        >
          Connect faster, chat smarter, by ItzKevinz18
        </p>

      </div>

      <button
        onClick={loginGoogle}
        className="
          w-full
          py-4
          rounded-2xl
          bg-white
          flex
          items-center
          justify-center
          gap-3
          text-lg
          font-semibold
          hover:scale-[1.02]
          transition
        "
      >

        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          className="w-6 h-6"
        />

        Continue with Google

      </button>

      <p
        className="
          text-center
          text-gray-500
          text-sm
          mt-6
        "
      >
        Secure login powered by Google
      </p>

    </div>

  </div>
);
}