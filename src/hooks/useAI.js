import { useState, useEffect } from "react";
import axios from "axios";

export default function useAI() {
  const [aiInput, setAiInput] = useState("");

  const [aiMessages, setAiMessages] = useState(() => {
    const savedMessages =
      localStorage.getItem("itz_ai_messages");

    return savedMessages
      ? JSON.parse(savedMessages)
      : [
          {
            sender: "ai",
            text: "Halo 👋 Aku Itz AI. Ada yang bisa aku bantu?",
          },
        ];
  });

  const [aiTyping, setAiTyping] =
    useState(false);

  useEffect(() => {
    localStorage.setItem(
      "itz_ai_messages",
      JSON.stringify(aiMessages)
    );
  }, [aiMessages]);

  const sendAiMessage = async () => {
    if (!aiInput.trim()) return;

    const userMessage = {
      sender: "user",
      text: aiInput,
    };

    setAiMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const prompt = aiInput;

    setAiInput("");

    setAiTyping(true);

    try {
      const res = await axios.post(
        "https://chatify-backend-production-fdfa.up.railway.app/ask-ai",
        {
          prompt,
        }
      );

      const aiReply = {
        sender: "ai",
        text: res.data.reply,
      };

      setAiMessages((prev) => [
        ...prev,
        aiReply,
      ]);
    } catch (err) {
      console.log(err);
    }

    setAiTyping(false);
  };

  return {
    aiInput,
    setAiInput,

    aiMessages,
    setAiMessages,

    aiTyping,

    sendAiMessage,
  };
}