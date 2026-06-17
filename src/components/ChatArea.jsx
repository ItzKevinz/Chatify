import { useState } from "react";

import {
  HiSearch,
  HiDotsVertical,
  HiPaperAirplane,
} from "react-icons/hi";

export default function ChatArea({

    replyMessage,
  setReplyMessage,
  selectedUser,
  selectedUserData,
  currentUser,

  typingUser,

  messages,
  input,
  setInput,

  sendMessage,
  deleteChat,
  startCall,

  showChatMenu,
  setShowChatMenu,

  messagesContainerRef,

  socket,
  deleteMessage,
}) {
  const [selectedMessageId,
setSelectedMessageId] =
  useState(null);

  return (

            <div
              className="
  flex-1
  flex
  flex-col
  bg-white/[0.03]
  backdrop-blur-[60px]
  relative
"
            >
              {selectedUser ? (
                <>
                  {/* TOPBAR */}

                  <div
                    className="
                  h-[72px]
                  px-6
                  border-b
                  border-white/20
                  flex
                  items-center
                  justify-between
                  bg-white/[0.04]
backdrop-blur-[60px]
relative z-50
                "
                  >
                    <div
                      className="
                    flex
                    items-center
                    gap-4
                  "
                    >
                      <div className="relative">
                        <img
                          src={selectedUserData?.avatar}
                          className="
                          w-14
                          h-14
                          rounded-full
                          object-cover
                        "
                        />

                        <div
                          className={`
                          absolute
                          bottom-0
                          right-0
                          w-4
                          h-4
                          border-2
                          border-white
                          rounded-[35px]

                          ${
                            Number(selectedUserData?.is_online) === 1
                              ? "bg-green-500"
                              : "bg-red-500"
                          }
                        `}
                        />
                      </div>

                      <div>
                        <h2
                          className="
  text-xl
  font-semibold
  text-[#E2E8F0]
"
                        >
                          {selectedUserData?.name}
                        </h2>

                        <p
                          className={`
                          text-sm

                          ${
                            Number(selectedUserData?.is_online) === 1
                              ? "text-emerald-300"
                              : "text-red-500"
                          }
                        `}
                        >
                          {Number(selectedUserData?.is_online) === 1
                            ? "Online"
                            : selectedUserData?.last_seen
                              ? `Last seen ${new Date(
                                  selectedUserData.last_seen,
                                ).toLocaleString()}`
                              : "Offline"}
                        </p>
                        {typingUser &&
                          selectedUserData?.id === selectedUser?.id && (
                            <p
                              className="
      text-sm
      text-blue-500
      animate-pulse
    "
                            >
                              sedang mengetik...
                            </p>
                          )}
                      </div>
                    </div>

                    <div
                      className="
                    flex
                    items-center
                    gap-5
                    text-gray-300
                  "
                    >
                      <HiSearch size={23} />

                      <button
                        onClick={startCall}
                        className="
text-white/70
hover:text-green-400
transition-all
"
                      >
                        📞
                      </button>

                      <div className="relative">
                        <button
                          onClick={() => setShowChatMenu(!showChatMenu)}
                          className="
      text-white/70
      hover:text-white
      transition-all
    "
                        >
                          <HiDotsVertical size={24} />
                        </button>

                        {showChatMenu && (
                          <div
                            className="
      absolute
      right-0
      top-12
      w-[190px]
      rounded-[22px]
      bg-white/10
      backdrop-blur-[40px]
      border
      border-white/20
      shadow-[0_8px_32px_rgba(0,0,0,0.35)]
      overflow-hidden
      z-[9999]
    "
                          >
                            <button
                              onClick={deleteChat}
                              className="
          w-full
          px-5
          py-4
          text-left
          text-red-300
          hover:bg-red-500/10
          transition-all
        "
                            >
                              🗑 Delete Chat
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* MESSAGES */}

                  <div
                    ref={messagesContainerRef}
                    className="
    flex-1
    min-h-0
    overflow-y-auto
    px-6
    py-4
    space-y-3
    relative z-0
  "
                  >
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`
                          flex

                          ${
                            msg.sender_id === currentUser.id
                              ? "justify-end"
                              : "justify-start"
                          }
                        `}
                      >
                        <div

onClick={() => {

  if (
    msg.text ===
    "🚫 Pesan ini dihapus"
  )
    return;

  setReplyMessage({

    ...msg,

    text: msg.text.includes("\n\n")
      ? msg.text.split("\n\n")[1]
      : msg.text,

  });

}}
onDoubleClick={() => {

  setSelectedMessageId(

    selectedMessageId === msg.id
      ? null
      : msg.id

  );

}}
                          className={`
                            max-w-[280px]
                            px-4
                            py-2
                            rounded-2xl
                            text-sm
                            shadow-[0_8px_40px_rgba(59,130,246,0.18)]
                            relative
                            overflow-hidden

                            ${
                              msg.sender_id === currentUser.id
                                ? "bg-white/[0.04] backdrop-blur-[60px] border border-cyan-300/30 text-white rounded-[28px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_8px_32px_rgba(31,38,135,0.37)]"
                                : "bg-white/[0.04] text-white rounded-[28px] border border-white/20 backdrop-blur-[60px]"
                            }
                          `}
                        >
                          <div
                            className="
                            absolute
                            top-0
                            left-0
                            w-full
                            h-1/2
                            bg-gradient-to-b
                            from-white/20
                            to-transparent
                            rounded-t-[30px]
                            pointer-events-none
                          "
                          ></div>

                          {msg.text === "🚫 Pesan ini dihapus" ? (

  <i className="text-gray-400">
    🚫 Pesan ini dihapus
  </i>

) : msg.text.includes("↩") ? (

  <div>

    <div
      className="
        mb-2
        p-2
        rounded-lg
        bg-white/10
        border-l-4
        border-blue-400
        text-xs
        text-blue-300
      "
    >
      {msg.text.split("\n\n")[0]}
    </div>

    <div>
      {msg.text.split("\n\n")[1]}
    </div>

  </div>

) : (

  msg.text

)}
                          {msg.sender_id === currentUser.id && (
                            <div
                              className="
      text-[11px]
      mt-1
      text-right
    "
                            >
                              {msg.is_seen === 1
                                ? "✔✔ Seen"
                                : msg.is_delivered === 1
                                  ? "✔✔"
                                  : "✔"}
                            </div>
                          )}

{selectedMessageId === msg.id &&
 msg.sender_id === currentUser.id &&
 msg.text !== "🚫 Pesan ini dihapus" && (

  <button
    onClick={(e) => {

      e.preventDefault();

      e.stopPropagation();

      deleteMessage(msg.id);

    }}
    className="
      text-red-400
      text-xs
      mt-2
      block
    "
  >
    🗑 Hapus
  </button>

)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* INPUT */}

                  <div
                    className="
                  p-4
                  bg-white/[0.03]
                  backdrop-blur-[60px]
                  border-t
                  border-white/20
                "
                  >

                    {replyMessage && (

  <div
    className="
      mb-3
      p-3
      rounded-xl
      bg-blue-500/10
      border
      border-blue-400/20
    "
  >

    <div
      className="
        flex
        justify-between
        items-center
      "
    >

      <div>

        <p className="text-xs text-blue-300">
          ↩ Membalas
        </p>

        <p className="text-sm text-white">
          {replyMessage.text}
        </p>

      </div>

      <button
  onClick={() =>
    setReplyMessage(null)
  }
  className="text-red-400"
>
  ✕
</button>

    </div>

  </div>

)}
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
                    shadow-[0_0_25px_rgba(96,165,250,0.15)]
                  "
                    >
                      <input
                        value={input}
                        onChange={(e) => {
                          setInput(e.target.value);

                          socket.emit("typing", {
                            sender_id: currentUser.id,
                            sender_name: currentUser.name,
                            receiver_id: selectedUser?.id,
                          });
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            sendMessage();
                          }
                        }}
                        placeholder="Write a message..."
                        className="
                      flex-1
                      bg-transparent
                      outline-none
                    "
                      />

                      <button
                        onClick={sendMessage}
                        className="
                        w-12
                        h-12
                        rounded-[35px]
                        bg-gradient-to-r
                        from-blue-500
                        to-indigo-500
                        text-white
                        flex
                        items-center
                        justify-center
                        hover:scale-110 active:scale-95 transition-all duration-300
                        transition
                      "
                      >
                        <HiPaperAirplane size={22} />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div
                  className="
                flex-1
                flex
                flex-col
                items-center
                justify-center
                text-center
              "
                >
                  <div
                    className="
                  w-28
                  h-28
                  rounded-[35px]
                  bg-gradient-to-r
                  from-blue-500
                  to-indigo-500
                  flex
                  items-center
                  justify-center
                  text-white
                  text-5xl
                  mb-6
                "
                  >
                    💬
                  </div>

                  <h2
                    className="
                  text-3xl
                  font-bold
                  text-white
                  mb-3
                "
                  >
                    Welcome to Chatify
                  </h2>

                  <p
                    className="
                  text-gray-300
                  text-lg
                "
                  >
                    Select a conversation to start chatting
                  </p>
                </div>
              )}
            </div>
    );
}