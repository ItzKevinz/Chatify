import { HiPaperAirplane } from "react-icons/hi";

export default function AiPanel({
  aiMessages,
  aiTyping,
  aiInput,
  setAiInput,
  sendAiMessage,
  aiMessagesRef,
}) {
  return (
    <div
      className="
flex-1
flex
flex-col
min-h-0
bg-white/[0.03]
backdrop-blur-[60px]
"
    >
      {/* HEADER */}

      <div
        className="
h-[80px]
px-8
border-b
border-white/20
flex
items-center
gap-4
bg-white/[0.03]
backdrop-blur-[60px]
"
      >
        <div
          className="
w-14
h-14
rounded-full
bg-gradient-to-r
from-cyan-400
to-blue-600
flex
items-center
justify-center
text-white
text-2xl
shadow-[0_0_25px_rgba(59,130,246,0.45)]
"
        >
          ✨
        </div>

        <div>
          <h1
            className="
text-2xl
font-bold
text-white
"
          >
            Itz AI
          </h1>

          <p
            className="
text-white/60
text-sm
"
          >
            Your futuristic AI assistant
          </p>
        </div>
      </div>

      {/* CHAT */}

      <div
        ref={aiMessagesRef}
        className="
flex-1
min-h-0
overflow-y-auto
px-8
py-6
space-y-4
"
      >
        {aiMessages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`

max-w-[500px]
px-5
py-3
rounded-[30px]
backdrop-blur-[60px]
border
text-white

${
  msg.sender === "user"
    ? `
bg-gradient-to-r
from-cyan-400
to-blue-600
border-cyan-300/20
shadow-[0_0_25px_rgba(59,130,246,0.35)]
`
    : `
bg-white/[0.04]
border-white/20
shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_32px_rgba(31,38,135,0.37)]
`
}
`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {aiTyping && (
          <div className="flex justify-start">
            <div
              className="
px-5
py-3
rounded-[30px]
bg-white/[0.04]
border
border-white/20
text-white/60
"
            >
              Itz AI sedang mengetik...
            </div>
          </div>
        )}
      </div>

      {/* INPUT */}

      <div
        className="
p-5
border-t
border-white/20
bg-white/[0.03]
backdrop-blur-[60px]
"
      >
        <div
          className="
flex
items-center
gap-4
bg-white/[0.04]
backdrop-blur-[60px]
border
border-white/20
px-5
py-3
rounded-[35px]
"
        >
          <input
            value={aiInput}
            onChange={(e) =>
              setAiInput(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendAiMessage();
              }
            }}
            placeholder="Ask Itz AI..."
            className="
flex-1
bg-transparent
outline-none
text-white
"
          />

          <button
            onClick={sendAiMessage}
            className="
w-12
h-12
rounded-full
bg-gradient-to-r
from-cyan-400
to-blue-600
text-white
hover:scale-110
transition-all
"
          >
            <HiPaperAirplane size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}