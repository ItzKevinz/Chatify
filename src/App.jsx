import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const savedUser = localStorage.getItem("chatify_user");

const [isLoggedIn, setIsLoggedIn] = useState(!!savedUser);

  return (
    <AnimatePresence mode="wait">
      {!isLoggedIn ? (
        <motion.div
          key="login"
          initial={{ x: 0, opacity: 1 }}
          exit={{ x: "-100%", opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Login onLogin={() => setIsLoggedIn(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Dashboard setIsLoggedIn={setIsLoggedIn} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;