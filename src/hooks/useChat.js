import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

export default function useChat({

  unreadCounts,
setUnreadCounts,

  replyMessage,
  setReplyMessage,

  currentUser,
  selectedUser,
  playNotification,
  setTypingUser,
}) {

  const [messages, setMessages] =
    useState([]);

  const [input, setInput] =
    useState("");

      const deleteChat = async () => {

  if (!selectedUser) return;

  try {

    await axios.delete(
      `https://chatify-backend-production-fdfa.up.railway.app/messages/${selectedUser.id}/${currentUser.id}`
    );

    setMessages([]);

  } catch (err) {

    console.log(err);

  }

};

const deleteMessage = async (messageId) => {

  try {

    await axios.put(
      `https://chatify-backend-production-fdfa.up.railway.app/messages/delete/${messageId}`
    );

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? {
              ...msg,
              text: "🚫 Pesan ini dihapus",
            }
          : msg
      )
    );

  } catch (err) {

    console.log(err);

  }

};

const sendMessage = async () => {

  if (!input.trim() || !selectedUser)
    return;

  try {

    await axios.post(
      "https://chatify-backend-production-fdfa.up.railway.app/messages",
      {
        text: replyMessage
  ? `↩ ${replyMessage.text}

${input}`
  : input,
        sender_id: currentUser.id,
        receiver_id: selectedUser.id,
        sender_name: currentUser.name,
      }
    );

    setInput("");
    setReplyMessage(null);

  } catch (err) {

    console.log(err);

  }

};

useEffect(() => {

  if (!selectedUser) return;
    setUnreadCounts((prev) => ({

  ...prev,

  [selectedUser.id]: 0,

}));

  axios
    .get(
      `https://chatify-backend-production-fdfa.up.railway.app/messages/${currentUser.id}/${selectedUser.id}`
    )
    .then((res) => {

      res.data.forEach((msg) => {

        if (
          msg.receiver_id === currentUser.id &&
          msg.is_delivered === 0
        ) {

          axios.put(
            `https://chatify-backend-production-fdfa.up.railway.app/messages/delivered/${msg.id}`
          );

          msg.is_delivered = 1;
        }

      });

      setMessages(res.data);

    })
    .catch((err) => {

      console.log(err);

    });

}, [selectedUser]);

useEffect(() => {

  const handleReceiveMessage = (data) => {

    const isCurrentChat =
      (data.sender_id === currentUser.id &&
        data.receiver_id === selectedUser?.id) ||

      (data.sender_id === selectedUser?.id &&
        data.receiver_id === currentUser.id);

if (data.sender_id !== currentUser.id) {

  playNotification(
    data.sender_name,
    data.text
  );

  if (
    data.sender_id !==
    selectedUser?.id
  ) {

    setUnreadCounts((prev) => ({
      ...prev,

      [data.sender_id]:
        (prev[data.sender_id] || 0) + 1,

    }));

  }

}

    if (isCurrentChat) {

      if (
        data.receiver_id === currentUser.id
      ) {

axios.put(
  `https://chatify-backend-production-fdfa.up.railway.app/messages/delivered/${data.id}`
);

        data.is_delivered = 1;

      }

      setMessages((prev) => {

        const exists =
          prev.some(
            (msg) =>
              msg.id === data.id
          );

        if (exists) {

          return prev.map((msg) =>
            msg.id === data.id
              ? {
                  ...msg,
                  ...data,
                }
              : msg
          );

        }

        return [
          ...prev,
          data,
        ];

      });

    }

  };

  socket.on(
    "receive_message",
    handleReceiveMessage
  );

  socket.on(
    "message_delivered",
    (data) => {

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id == data.id
            ? {
                ...msg,
                is_delivered: 1,
              }
            : msg
        )
      );

    }
  );

  socket.on(
    "user_typing",
    (data) => {

      if (
        data.sender_id === selectedUser?.id &&
        data.receiver_id === currentUser.id
      ) {

        setTypingUser(
          data.sender_name
        );

        setTimeout(() => {
          setTypingUser(null);
        }, 1500);

      }

    }
  );

  return () => {

    socket.off(
      "receive_message",
      handleReceiveMessage
    );

  };

}, [
  selectedUser,
  currentUser,
]);

return {
  messages,
  setMessages,

  input,
  setInput,

  deleteChat,
  deleteMessage,

  sendMessage,
};

}