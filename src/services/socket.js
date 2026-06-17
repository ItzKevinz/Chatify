import { io } from "socket.io-client";

const socket = io(
  "https://chatify-backend-production-fdfa.up.railway.app"
);

export default socket;