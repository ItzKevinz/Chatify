import { useEffect, useState, useRef } from "react";
import axios from "axios";
import ProfileModal from "../components/ProfileModal";
import IncomingCallModal from "../components/IncomingCallModal";
import AiPanel from "../components/AiPanel";
import ChatSidebar from "../components/ChatSidebar";
import SettingsPanel from "../components/SettingsPanel"; 
import ChatArea from "../components/ChatArea"; 
import socket from "../services/socket";
import useCall from "../hooks/useCall";
import useAI from "../hooks/useAI";
import useUsers from "../hooks/useUsers";
import useNotifications from "../hooks/useNotifications";
import useChat from "../hooks/useChat";

import {
  HiHome,
  HiChat,
  HiUserGroup,
  HiCog,
  HiSearch,
  HiBell,
  HiDotsVertical,
  HiPaperAirplane,
} from "react-icons/hi";


export default function Dashboard({ setIsLoggedIn }) {

  const aiMessagesRef = useRef(null);

  const [showChatMenu, setShowChatMenu] = useState(false);

const [selectedUser, setSelectedUser] = useState(
  JSON.parse(
    localStorage.getItem("selectedUser")
  ) || null
);
  const [activeMenu, setActiveMenu] = useState("chat");
  const [selectedChannel,
setSelectedChannel] =
  useState(null);
  const [channels,
setChannels] =
  useState([]);

const [channelName,
setChannelName] =
  useState("");

const [showCreateChannel,
setShowCreateChannel] =
  useState(false);
  const [channelPosts,
setChannelPosts] =
  useState([]);

const [channelInput,
setChannelInput] =
  useState("");

const [channelImage,
setChannelImage] =
  useState(null);

  const [typingUser, setTypingUser] = useState(null);
  const [unreadCounts,
setUnreadCounts] =
  useState({});
  const [replyMessage, setReplyMessage] =
  useState(null);

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("chatify_user")),
  );

  const {
  incomingCall,
  setIncomingCall,

  isCalling,
  setIsCalling,

  callAccepted,
  setCallAccepted,

  peerConnection,
  localStream,
  remoteAudio,

  ringtoneRef,

  acceptCall,
  startCall,

} = useCall({
  currentUser,
  selectedUser,
});

  const {
  notifSound,
  playNotification,
} = useNotifications();

    const {
  users,
  setUsers,
  fetchUsers,
} = useUsers();

  const selectedUserData = users.find((u) => u.id === selectedUser?.id);

  const myUserData = users.find((u) => u.id === currentUser.id);

  const [showProfileModal, setShowProfileModal] = useState(false);

  const [editName, setEditName] = useState(currentUser.name);

  const [editAvatar, setEditAvatar] = useState(currentUser.avatar);

  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("avatar", file);

    try {
      const res = await axios.post(
        "https://chatify-backend-production-fdfa.up.railway.app/upload-profile",

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setEditAvatar(res.data.imageUrl);
    } catch (err) {
      console.log(err);
    }
  };

  const saveProfile = async () => {
    try {
      await axios.put(
        `https://chatify-backend-production-fdfa.up.railway.app/users/${currentUser.id}`,

        {
          name: editName,

          avatar: editAvatar,
        },
      );

      const updatedUser = {
        ...currentUser,

        name: editName,

        avatar: editAvatar,
      };

      // UPDATE LOCAL STORAGE

      localStorage.setItem(
        "chatify_user",

        JSON.stringify(updatedUser),
      );

      // UPDATE STATE

      setCurrentUser(updatedUser);

      // CLOSE MODAL

      setShowProfileModal(false);
    } catch (err) {
      console.log(err);
    }
  };


  const {
  aiInput,
  setAiInput,

  aiMessages,

  aiTyping,

  sendAiMessage,
} = useAI();

const [statuses, setStatuses] =
  useState([]);

const [statusInput, setStatusInput] =
  useState("");
  
  const [statusImage, setStatusImage] =
  useState(null);

  const [selectedStatus, setSelectedStatus] =
  useState(null);

  const [selectedStatusIndex,
setSelectedStatusIndex] =
  useState(0);

  const [showStatusModal,
setShowStatusModal] =
  useState(false);

  useEffect(() => {

  axios
    .get(
      "https://chatify-backend-production-fdfa.up.railway.app/statuses"
    )
    .then((res) => {

      setStatuses(res.data);

    })
    .catch(console.log);

}, []);

useEffect(() => {

  axios
    .get(
      "https://chatify-backend-production-fdfa.up.railway.app/channels"
    )
    .then((res) => {

      setChannels(
        res.data
      );

    })
    .catch(console.log);

}, []);

const createChannel = async () => {

  if (!channelName.trim())
    return;

  try {

    await axios.post(
      "https://chatify-backend-production-fdfa.up.railway.app/channels",
      {

        name: channelName,

        owner_id:
          currentUser.id,

        owner_name:
          currentUser.name,

      }
    );

    const res =
      await axios.get(
        "https://chatify-backend-production-fdfa.up.railway.app/channels"
      );

    setChannels(
      res.data
    );

    setChannelName("");

    setShowCreateChannel(
      false
    );

  } catch (err) {

    console.log(err);

  }

};

const addStatus = async () => {

  if (!statusInput.trim())
    return;

  try {

await axios.post(
  "https://chatify-backend-production-fdfa.up.railway.app/statuses",
  {
    user_id: currentUser.id,
    content: statusInput,
    image: statusImage,
  }
);



    const res =
      await axios.get(
        "https://chatify-backend-production-fdfa.up.railway.app/statuses"
      );

    setStatuses(res.data);

    setStatusInput("");

    setStatusImage(null);

  } catch (err) {

    console.log(err);

  }

};

const handleStatusImage = async (e) => {

  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();

  formData.append(
    "image",
    file
  );

  try {

    const res = await axios.post(
      "https://chatify-backend-production-fdfa.up.railway.app/upload-status",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );
console.log(res.data);
    setStatusImage(
      res.data.imageUrl
    );

  } catch (err) {

    console.log(err);

  }

};

const handleChannelImage = async (e) => {

  const file = e.target.files[0];

  if (!file) return;

  const formData =
    new FormData();

  formData.append(
    "image",
    file
  );

  try {

    const res =
      await axios.post(
        "https://chatify-backend-production-fdfa.up.railway.app/upload-status",
        formData
      );

    setChannelImage(
      res.data.imageUrl
    );

  } catch (err) {

    console.log(err);

  }

};

const addChannelPost = async () => {

  if (
    !channelInput.trim() &&
    !channelImage
  )
    return;

  try {

    await axios.post(
      "https://chatify-backend-production-fdfa.up.railway.app/channel-posts",
      {

        channel_id:
          selectedChannel.id,

        user_id:
          currentUser.id,

        content:
          channelInput,

        image:
          channelImage,

      }
    );

    const res =
      await axios.get(
        `https://chatify-backend-production-fdfa.up.railway.app/channel-posts/${selectedChannel.id}`
      );

    setChannelPosts(
      res.data
    );

    setChannelInput("");
    setChannelImage(null);

  } catch (err) {

    console.log(err);

  }

};

useEffect(() => {

  if (selectedUser) {

    localStorage.setItem(
      "selectedUser",
      JSON.stringify(selectedUser)
    );

  }

}, [selectedUser]);

  useEffect(() => {
    setTimeout(() => {
      if (aiMessagesRef.current) {
        aiMessagesRef.current.scrollTop = aiMessagesRef.current.scrollHeight;
      }
    }, 100);
  }, [aiMessages, aiTyping]);

const {
  messages,
  setMessages,

  input,
  setInput,

  deleteChat,
  deleteMessage,

  sendMessage,
} = useChat({

  unreadCounts,
setUnreadCounts,

  replyMessage,
  setReplyMessage,

  currentUser,
  selectedUser,
  playNotification,
  setTypingUser,
});

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("chatify_user");

    localStorage.removeItem(
  "selectedUser"
);

    setIsLoggedIn(false);
  };

  // =========================
  // USER STATUS REALTIME
  // =================

  // =========================
  // USER ONLINE
  // =========================

  useEffect(() => {
    socket.emit("user_online", currentUser.id);
  }, []);


  // =========================
  // AUTO SCROLL
  // =========================

  const messagesContainerRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTo({
          top: messagesContainerRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    });
  }, [messages]);

  const uniqueStatuses =
  statuses.filter(
    (status, index, self) =>
      index ===
      self.findIndex(
        (s) =>
          s.user_id ===
          status.user_id
      )
  );

  const myStatus =
  uniqueStatuses.find(
    (status) =>
      status.user_id === currentUser.id
  );

const friendStatuses =
  uniqueStatuses.filter(
    (status) =>
      status.user_id !== currentUser?.id
  );
  useEffect(() => {

  if (!selectedChannel)
    return;

  axios
    .get(
      `https://chatify-backend-production-fdfa.up.railway.app/channel-posts/${selectedChannel.id}`
    )
    .then((res) => {

      setChannelPosts(
        res.data
      );

    })
    .catch(console.log);

}, [selectedChannel]);


  return (
    <div className="h-[100vh] overflow-hidden bg-[radial-gradient(circle_at_top_left,_#bfdbfe,_#60a5fa_15%,_#0f172a_45%,_#020617_100%)] p-4">
      <div
        className="
        absolute
        top-[-200px]
        left-[-200px]
        w-[350px]
        h-[350px]
        bg-cyan-400/30
        blur-[160px]
        rounded-[35px]
        h-full
        pointer-events-none
      "
      ></div>

      <div
        className="
        absolute
        bottom-[-250px]
        right-[-250px]
        w-[350px]
        h-[350px]
        bg-blue-600/30
        blur-[180px]
        rounded-[35px]
        pointer-events-none
      "
      ></div>

      <div
        className="
  h-full
  bg-white/[0.04]
  backdrop-blur-[80px]
  border
  border-white/20
  rounded-[35px]
  overflow-visible
        flex
        w-full
        shadow-[0_8px_60px_rgba(59,130,246,0.18)]
        relative
      "
      >
        {/* ========================= */}
        {/* LEFT SIDEBAR */}
        {/* ========================= */}

        <div
          className="
          w-[220px]
          bg-white/[0.03]
          backdrop-blur-[60px]
          border-r
          border-white/20
          flex
          flex-col
          justify-between
        "
        >
          <div>
            {/* LOGO */}

            <div
              className="
              px-8
              pt-8
              flex
              items-center
              gap-3
            "
            >
              <div
                className="
                w-10
                h-10
                rounded-2xl
                bg-gradient-to-br
                from-cyan-400
                to-blue-600
                flex
                items-center
                justify-center
                text-white
                text-2xl
                font-bold
              "
              >
                C
              </div>

              <h1
                className="
                text-2xl
                font-bold
                text-white
              "
              >
                Chatify
              </h1>
            </div>

            {/* MENU */}

            <div
              className="
              mt-12
              px-5
              space-y-3
            "
            >
              <div
                onClick={() => setActiveMenu("ai")}
                className={`
    flex
    items-center
    gap-4
    px-5
    py-4
    rounded-2xl
    cursor-pointer
    transition-all
    duration-300

    ${
      activeMenu === "ai"
        ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow-[0_8px_32px_rgba(59,130,246,0.35)]"
        : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02] text-white/70"
    }
  `}
              >
                <HiHome size={22} />
                Itz AI
              </div>

              <div
                onClick={() => setActiveMenu("chat")}
                className={`
    flex
    items-center
    gap-4
    px-5
    py-4
    rounded-2xl
    cursor-pointer
    transition

    ${
      activeMenu === "chat"
        ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white"
        : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02] text-gray-300"
    }
  `}
              >
                <HiChat size={22} />
                Chats
              </div>

<div
  onClick={() => setActiveMenu("contacts")}
  className={`
    flex
    items-center
    gap-4
    px-5
    py-4
    rounded-2xl
    cursor-pointer
    transition

    ${
      activeMenu === "contacts"
        ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white"
        : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02] text-gray-300"
    }
  `}
>
  <HiUserGroup size={22} />
  Kontak
</div>

<div
  onClick={() =>
    setActiveMenu("status")
  }
  className={`
    flex
    items-center
    gap-4
    px-5
    py-4
    rounded-2xl
    cursor-pointer
    transition

    ${
      activeMenu === "status"
        ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white"
        : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02] text-gray-300"
    }
  `}
>
  📸
  Status
</div>

              <div className="relative">
                <div
                  onClick={() => setActiveMenu("settings")}
                  className={`
    flex
    items-center
    gap-4
    px-5
    py-4
    rounded-2xl
    cursor-pointer
    transition

    ${
      activeMenu === "settings"
        ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white"
        : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02] text-gray-300"
    }
  `}
                >
                  <HiCog size={22} />
                  Pengaturan
                </div>
              </div>
            </div>
          </div>

          {/* PROFILE */}

          <div
            onClick={() => setShowProfileModal(true)}
            className="
    cursor-pointer
    transition-all
    hover:scale-[1.02]
  "
          >
            <div
              className="
              flex
              items-center
              gap-4
              bg-white/[0.03] backdrop-blur-[60px] border border-white/20
              p-3
              rounded-xl
            "
            >
              <img
                src={currentUser.avatar}
                className="
                  w-12
                  h-12
                  rounded-full
                  object-cover
                "
              />

              <div className="flex-1">
                <h2
                  className="
                  font-semibold
                  text-[#E2E8F0]
                "
                >
                  {currentUser.name}
                </h2>

                <p className="text-sm">
                  {Number(myUserData?.is_online) === 1
                    ? "🟢 Online"
                    : myUserData?.last_seen
                      ? `Last seen ${new Date(
                          myUserData.last_seen,
                        ).toLocaleString()}`
                      : "🔴 Offline"}
                </p>
              </div>
            </div>
          </div>
        </div>
{activeMenu === "ai" && (
  <AiPanel
    aiMessages={aiMessages}
    aiTyping={aiTyping}
    aiInput={aiInput}
    setAiInput={setAiInput}
    sendAiMessage={sendAiMessage}
    aiMessagesRef={aiMessagesRef}
  />
)}
  
{activeMenu === "status" && (

  <div
    className="
      flex-1
      p-8
      overflow-y-auto
    "
  >

    <h1
      className="
        text-3xl
        font-bold
        text-white
        mb-6
      "
    >
      📸 Status
    </h1>

    {/* LIST STATUS */}

    <div
  className="
    flex
    gap-4
    overflow-x-auto
    pb-4
  "
>

<div
  className="
    min-w-[140px]
    h-[220px]
    rounded-3xl
    overflow-hidden
    relative
    border
    border-white/20
    bg-white/[0.04]
    cursor-pointer
  "
>

  {myStatus ? (

    <>

{myStatus ? (

  <div
    onClick={() => {

  const myStatuses =
    statuses.filter(
      (s) =>
        s.user_id ===
        currentUser.id
    );

  setSelectedStatus(
    myStatuses
  );

  setSelectedStatusIndex(0);

}}
    className="
      h-full
      flex
      flex-col
      items-center
      justify-center
      relative
      p-4
    "
  >

    <div className="relative">

      <img
        src={currentUser.avatar}
        className="
          w-16
          h-16
          rounded-full
          border-4
          border-cyan-400
          object-cover
        "
      />

      <button
        onClick={(e) => {

          e.stopPropagation();

          setShowStatusModal(true);

        }}
        className="
          absolute
          -bottom-1
          -right-1

          w-7
          h-7

          rounded-full

          bg-cyan-500

          text-white
          font-bold

          flex
          items-center
          justify-center
        "
      >
        +
      </button>

    </div>

    <h3
      className="
        text-white
        font-semibold
        mt-4
      "
    >
      Status Saya
    </h3>

    <p
      className="
        text-gray-300
        text-sm
        text-center
        mt-2
        line-clamp-2
      "
    >
      {myStatus.content || "Foto Status"}
    </p>

  </div>

) : (

        <div
          className="
            w-full
            h-full
            flex
            items-center
            justify-center
            text-white
            text-center
            p-4
          "
        >
          {myStatus.content}
        </div>

      )}

      <div className="relative">

  <img
    src={currentUser.avatar}
    className="
      w-12
      h-12
      rounded-full
      border-2
      border-cyan-400
    "
  />

  <button
    onClick={(e) => {

      e.stopPropagation();

      setShowStatusModal(true);

    }}
    className="
      absolute
      -bottom-1
      -right-1

      w-6
      h-6

      rounded-full

      bg-cyan-500

      text-white
      text-sm

      flex
      items-center
      justify-center
    "
  >
    +
  </button>

</div>

    </>

  ) : (

    <div
      className="
        h-full
        flex
        flex-col
        items-center
        justify-center
      "
    >

      <div
        className="
          w-16
          h-16
          rounded-full
          bg-gradient-to-r
          from-cyan-400
          to-blue-600
          flex
          items-center
          justify-center
          text-3xl
          mb-3
        "
      >
        +
      </div>

      <p 
      onClick={() =>
  setShowStatusModal(true)
}
className="text-white font-semibold">
        Tambah Status
      </p>

    </div>

  )}

</div>

      {friendStatuses.map((status) => (

<div
  key={status.id}

  onClick={() => {

    const userStatuses =
      statuses.filter(
        (s) =>
          s.user_id ===
          status.user_id
      );

    setSelectedStatus(
      userStatuses
    );

    setSelectedStatusIndex(0);

  }}

  className="
    min-w-[140px]
    h-[220px]
    rounded-3xl
    overflow-hidden
    relative
    border
    border-white/20
    bg-white/[0.04]
  "
>

    {status.image ? (

      <img
        src={status.image}
        className="
          w-full
          h-full
          object-cover
        "
      />

    ) : (

      <div
        className="
          w-full
          h-full
          flex
          items-center
          justify-center
          text-white
          text-center
          p-4
        "
      >
        {status.content}
      </div>

    )}

    <div
      className="
        absolute
        top-3
        left-3
        flex
        items-center
        gap-2
      "
    >

      <img
        src={status.avatar}
        className="
          w-10
          h-10
          rounded-full
          border-2
          border-green-400
        "
      />

      <span
        className="
          text-white
          text-sm
          font-semibold
        "
      >
        {status.name}
      </span>

    </div>

  </div>

))}

    </div>

    {/* SALURAN */}

    {selectedChannel && (

  <div
    className="
      mt-10
      bg-white/[0.04]
      border
      border-white/20
      rounded-3xl
      p-6
    "
  >

    <button
      onClick={() =>
        setSelectedChannel(null)
      }
      className="
        text-cyan-400
        mb-4
      "
    >
      ← Kembali
    </button>

    <h2
      className="
        text-2xl
        font-bold
        text-white
        mb-5
      "
    >
      {selectedChannel.name}
    </h2>
    
    <p
  className="
    text-gray-400
    mb-5
  "
>
  Dibuat oleh {selectedChannel.owner_name}
</p>

{selectedChannel?.owner_id === currentUser.id ? (

  <div
    className="
      mb-5
      text-yellow-400
      font-semibold
    "
  >
    👑 Kamu adalah pemilik saluran
  </div>

) : (

  <div
    className="
      mb-5
      text-cyan-400
      font-semibold
    "
  >
    👀 View Only
  </div>

)}
{selectedChannel?.owner_id === currentUser.id && (
    <div
  className="
    bg-white/5
    rounded-2xl
    p-4
    mb-6
  "
>

  <textarea
    value={channelInput}
    onChange={(e) =>
      setChannelInput(
        e.target.value
      )
    }
    placeholder="Tulis postingan..."
    className="
      w-full
      h-24
      bg-transparent
      text-white
      outline-none
      resize-none
    "
  />

  <input
    type="file"
    accept="image/*"
    onChange={handleChannelImage}
    className="
      text-white
      mt-3
    "
  />

  {channelImage && (

    <img
      src={channelImage}
      className="
        mt-4
        rounded-xl
        max-h-[200px]
      "
    />

  )}

  <button
    onClick={addChannelPost}
    className="
      mt-4
      px-5
      py-2
      rounded-xl
      bg-gradient-to-r
      from-cyan-400
      to-blue-600
      text-white
    "
  >
    Upload Postingan
  </button>

</div>
)}

    <div
  className="
    space-y-4
  "
>

  {channelPosts
    .filter(
      (post) =>
        post.channel_id ===
        selectedChannel.id
    )
    .map((post) => (

      <div
        key={post.id}
        className="
          p-4
          rounded-2xl
          bg-white/5
          border
          border-white/10
        "
      >

        {post.image && (

          <img
            src={post.image}
            className="
              w-full
              rounded-xl
              mb-4
            "
          />

        )}

        <p className="text-white">
          {post.content}
        </p>

        <p
          className="
            text-xs
            text-gray-400
            mt-3
          "
        >
          {new Date(
            post.created_at
          ).toLocaleString()}
        </p>

      </div>

    ))}

</div>

  </div>

)}
{!selectedChannel && (
<div className="mt-12">

  <div
  className="
    flex
    justify-between
    items-center
    mb-4
  "
>

  <h2
    className="
      text-2xl
      font-bold
      text-white
    "
  >
    📢 Saluran
  </h2>

  <button
    onClick={() =>
      setShowCreateChannel(true)
    }
    className="
      px-4
      py-2
      rounded-xl
      bg-gradient-to-r
      from-cyan-400
      to-blue-600
      text-white
      font-semibold
    "
  >
    + Buat Saluran
  </button>

</div>

  <div className="space-y-3">

  <div
  onClick={() =>
    setSelectedChannel({
      id: 1,
      name: "Chatify News",
    })
  }

  className="
    p-5
    rounded-3xl
    bg-white/[0.04]
    border
    border-white/20
    cursor-pointer
    hover:bg-white/[0.08]
    transition
  "
>

  <div className="flex items-center gap-4">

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

        text-2xl
      "
    >
      📢
    </div>

    <div>

      <h3
        className="
          text-white
          font-bold
          text-lg
        "
      >
        Chatify News
      </h3>

      <p
        className="
          text-gray-400
          text-sm
        "
      >
        120 Pengikut
      </p>

    </div>

  </div>

  <p
    className="
      text-gray-300
      mt-3
      text-sm
    "
  >
    Update fitur terbaru Chatify 🚀
  </p>

</div>

  <div
  onClick={() =>
    setSelectedChannel({
      id: 2,
      name: "KuroCoffee",
    })
  }

  className="
    p-5
    rounded-3xl
    bg-white/[0.04]
    border
    border-white/20
    cursor-pointer
    hover:bg-white/[0.08]
    transition
  "
>

  <div className="flex items-center gap-4">

    <div
      className="
        w-14
        h-14
        rounded-full
        bg-gradient-to-r
        from-amber-500
        to-orange-600

        flex
        items-center
        justify-center

        text-2xl
      "
    >
      ☕
    </div>

    <div>

      <h3
        className="
          text-white
          font-bold
          text-lg
        "
      >
        KuroCoffee
      </h3>

      <p
        className="
          text-gray-400
          text-sm
        "
      >
        230 Pengikut
      </p>

    </div>

  </div>

  <p
    className="
      text-gray-300
      mt-3
      text-sm
    "
  >
    Promo kopi dan pastry terbaru ☕
  </p>

</div>

  <div
  onClick={() =>
    setSelectedChannel({
      id: 3,
      name: "SMK Medikacom",
    })
  }

  className="
    p-5
    rounded-3xl
    bg-white/[0.04]
    border
    border-white/20
    cursor-pointer
    hover:bg-white/[0.08]
    transition
  "
>

  <div className="flex items-center gap-4">

    <div
      className="
        w-14
        h-14
        rounded-full
        bg-gradient-to-r
        from-amber-500
        to-orange-600

        flex
        items-center
        justify-center

        text-2xl
      "
    >
      🏫
    </div>

    <div>

      <h3
        className="
          text-white
          font-bold
          text-lg
        "
      >
        SMK Medikacom
      </h3>

      <p
        className="
          text-gray-400
          text-sm
        "
      >
        230 Pengikut
      </p>

    </div>

  </div>

  <p
    className="
      text-gray-300
      mt-3
      text-sm
    "
  >
    Info dan pengumuman seputar SMK Medikacom  🏫
  </p>

</div>
{channels.map((channel) => (

  <div
    key={channel.id}

    onClick={() =>
      setSelectedChannel(channel)
    }

    className="
      p-5
      rounded-3xl
      bg-white/[0.04]
      border
      border-white/20
      cursor-pointer
      hover:bg-white/[0.08]
      transition
      mt-3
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

        <h3
          className="
            text-white
            font-bold
          "
        >
          {channel.name}
        </h3>

        <p
          className="
            text-gray-400
            text-sm
          "
        >
          Dibuat oleh
          {" "}
          {channel.owner_name}
        </p>

      </div>

      <div
        className="
          text-cyan-400
        "
      >
        📢
      </div>

    </div>

  </div>

))}

</div>

</div>
)}
  </div>

)}

        {activeMenu === "chat" && (
  <>
    <ChatSidebar
    unreadCounts={unreadCounts}
      users={users}
      currentUser={currentUser}
      selectedUser={selectedUser}
      setSelectedUser={setSelectedUser}
      messagesContainerRef={messagesContainerRef}
    />

    <ChatArea
      replyMessage={replyMessage}
  setReplyMessage={setReplyMessage}
      selectedUser={selectedUser}
      selectedUserData={selectedUserData}
      currentUser={currentUser}
      typingUser={typingUser}
      messages={messages}
      input={input}
      setInput={setInput}
      sendMessage={sendMessage}
      deleteChat={deleteChat}
      startCall={startCall}
      showChatMenu={showChatMenu}
      setShowChatMenu={setShowChatMenu}
      messagesContainerRef={messagesContainerRef}
      socket={socket}
      deleteMessage={deleteMessage}
    />
  </>
)}

{activeMenu === "contacts" && (
  <div className="flex-1 p-8 overflow-y-auto">

<div className="mb-6">

  <h1 className="text-3xl font-bold text-white">
    Kontak
  </h1>

  <div className="flex gap-3 mt-3">

    <div
      className="
        px-4
        py-2
        rounded-xl
        bg-white/[0.04]
        border
        border-white/10
        text-white
      "
    >
      👥 {users.length - 1} Users
    </div>

    <div
      className="
        px-4
        py-2
        rounded-xl
        bg-white/[0.04]
        border
        border-white/10
        text-green-400
      "
    >
      🟢 {
        users.filter(
          (user) =>
            Number(user.is_online) === 1 &&
            user.id !== currentUser.id
        ).length
      } Online
    </div>

  </div>

</div>

    <div className="grid gap-4">

      {users.map((user) => (
        user.id !== currentUser.id && (

          <div
  key={user.id}

  onClick={() => {

    setSelectedUser(user);

    setActiveMenu("chat");

  }}

  className="
    flex
    items-center
    gap-4
    bg-white/[0.04]
    border
    border-white/10
    rounded-2xl
    p-4
    cursor-pointer
    hover:bg-white/[0.08]
    transition
  "
>
            <img
              src={user.avatar}
              className="w-14 h-14 rounded-full object-cover"
            />

            <div>
              <h2 className="text-white font-semibold">
                {user.name}
              </h2>

              <p className="text-gray-400 text-sm">
                {user.email}
              </p>
            </div>

          </div>

        )
      ))}

    </div>

  </div>
)}

        {activeMenu === "settings" && (
  <SettingsPanel
    currentUser={currentUser}
    logout={logout}
  />
)}
      </div>
      <ProfileModal
  showProfileModal={showProfileModal}
  setShowProfileModal={setShowProfileModal}
  editName={editName}
  setEditName={setEditName}
  editAvatar={editAvatar}
  handleProfileUpload={handleProfileUpload}
  saveProfile={saveProfile}
/>
      <IncomingCallModal
  incomingCall={incomingCall}
  acceptCall={acceptCall}
  setIncomingCall={setIncomingCall}
  ringtoneRef={ringtoneRef}
  currentUser={currentUser}
  selectedUserData={selectedUserData}
/>

{selectedStatus && (

  <div
    onClick={() =>
      setSelectedStatus(null)
    }
    className="
      fixed
      inset-0
      bg-black/90
      z-[9999]
      flex
      items-center
      justify-center
      p-6
    "
  >

    <div
      onClick={(e) =>
        e.stopPropagation()
      }
      className="
        relative
        w-full
        max-w-md
        h-[80vh]
        rounded-3xl
        overflow-hidden
        bg-black
      "
    >

      {selectedStatus[
  selectedStatusIndex
].image ? (

        <img
          src={selectedStatus[selectedStatusIndex].image}
          className="
            w-full
            h-full
            object-cover
          "
        />

      ) : (

        <div
          className="
            w-full
            h-full
            flex
            items-center
            justify-center
            text-white
            text-3xl
            text-center
            p-8
          "
        >
          {selectedStatus[selectedStatusIndex].content}
        </div>

      )}

      {/* USER */}

      <div
        className="
          absolute
          top-5
          left-5
          flex
          items-center
          gap-3
        "
      >

        <img
          src={selectedStatus[selectedStatusIndex].avatar}
          className="
            w-12
            h-12
            rounded-full
            border-2
            border-white
          "
        />

        <div>

          <h2
            className="
              text-white
              font-semibold
            "
          >
            {selectedStatus[selectedStatusIndex].name}
          </h2>

          <p
            className="
              text-gray-300
              text-sm
            "
          >
            {new Date(
              selectedStatus[selectedStatusIndex].created_at
            ).toLocaleString()}
          </p>

        </div>

      </div>

      {/* CAPTION */}

      {selectedStatus[
  selectedStatusIndex
]?.content && ( 

        <div
          className="
            absolute
            bottom-0
            left-0
            w-full
            p-5
            bg-gradient-to-t
            from-black
            to-transparent
          "
        >

          <p
            className="
              text-white
              text-lg
            "
          >
                  {selectedStatus[
        selectedStatusIndex
      ]?.content}
          </p>

        </div>

      )}
      

      {/* CLOSE */}

{/* PREV */}

<button
  onClick={() => {

    if (
      selectedStatusIndex > 0
    ) {

      setSelectedStatusIndex(
        selectedStatusIndex - 1
      );

    }

  }}
  className="
    absolute
    left-3
    top-1/2
    -translate-y-1/2
    text-white
    text-5xl
    z-50
  "
>
  ‹
</button>

{/* NEXT */}

<button
  onClick={() => {

    if (
      selectedStatusIndex <
      selectedStatus.length - 1
    ) {

      setSelectedStatusIndex(
        selectedStatusIndex + 1
      );

    }

  }}
  className="
    absolute
    right-3
    top-1/2
    -translate-y-1/2
    text-white
    text-5xl
    z-50
  "
>
  ›
</button>

{/* CLOSE */}

<button
  onClick={() =>
    setSelectedStatus(null)
  }
  className="
    absolute
    top-5
    right-5
    text-white
    text-3xl
    z-50
  "
>
  ×
</button>

    </div>

  </div>

)}

{showStatusModal && (

  

  <div
    className="
      fixed
      inset-0
      bg-black/70
      z-[9999]
      flex
      items-center
      justify-center
    "
  >

    <div
      className="
        w-[500px]
        bg-[#0f172a]
        border
        border-white/20
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-2xl
          font-bold
          mb-5
        "
      >
        📸 Buat Status
      </h2>

      <textarea
        value={statusInput}
        onChange={(e) =>
          setStatusInput(
            e.target.value
          )
        }
        placeholder="Tulis caption..."
        className="
          w-full
          h-28
          rounded-xl
          bg-white/5
          text-white
          p-4
          outline-none
          mb-4
        "
      />

      <input
        type="file"
        accept="image/*"
        onChange={handleStatusImage}
        className="text-white"
      />

      {statusImage && (

        <img
          src={statusImage}
          className="
            mt-4
            rounded-xl
            max-h-[250px]
          "
        />

      )}

      <div
        className="
          flex
          justify-end
          gap-3
          mt-5
        "
      >

        <button
          onClick={() =>
            setShowStatusModal(false)
          }
          className="
            px-4
            py-2
            rounded-xl
            bg-gray-700
            text-white
          "
        >
          Batal
        </button>

        <button
          onClick={() => {

            addStatus();

            setShowStatusModal(false);

          }}
          className="
            px-5
            py-2
            rounded-xl
            bg-gradient-to-r
            from-cyan-400
            to-blue-600
            text-white
          "
        >
          Upload
        </button>

      </div>

    </div>

  </div>

)}
{showCreateChannel && (

  <div
    className="
      fixed
      inset-0
      bg-black/70
      z-[9999]
      flex
      items-center
      justify-center
    "
  >

    <div
      className="
        w-[450px]
        bg-[#0f172a]
        border
        border-white/20
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-2xl
          font-bold
          mb-5
        "
      >
        📢 Buat Saluran
      </h2>

      <input
        value={channelName}
        onChange={(e) =>
          setChannelName(
            e.target.value
          )
        }
        placeholder="Nama Saluran"
        className="
          w-full
          p-4
          rounded-xl
          bg-white/5
          text-white
          outline-none
        "
      />

      <div
        className="
          flex
          justify-end
          gap-3
          mt-5
        "
      >

        <button
          onClick={() =>
            setShowCreateChannel(false)
          }
          className="
            px-4
            py-2
            rounded-xl
            bg-gray-700
            text-white
          "
        >
          Batal
        </button>

        <button
          onClick={createChannel}
          className="
            px-5
            py-2
            rounded-xl
            bg-gradient-to-r
            from-cyan-400
            to-blue-600
            text-white
          "
        >
          Buat
        </button>

      </div>

    </div>

  </div>

)}

<audio
  ref={remoteAudio}
  autoPlay
  playsInline
/>
    </div>
  );
}
