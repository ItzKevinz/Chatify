import { useState } from "react";
import { HiSearch } from "react-icons/hi";

export default function ChatSidebar({
  users,
  currentUser,
  selectedUser,
  setSelectedUser,
  messagesContainerRef,
  unreadCounts,
}) {

  const [search, setSearch] = useState("");

  const filteredUsers = users
  .filter(
    (user) =>
      user.id !== currentUser.id
  )
  .filter((user) =>
    user.name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      )
  );
  return (
    <div
      className="
w-[290px]
bg-white/[0.03]
backdrop-blur-[60px]
border-r
border-white/20
flex
flex-col
"
    >
      <div className="p-7">
        <div
          className="
flex
items-center
justify-between
"
        >
          <h1
            className="
text-2xl
font-bold
text-white
"
          >
            Chats
          </h1>

          <div
            className="
text-sm
px-3
py-1
rounded-[35px]
bg-blue-100
text-blue-600
font-medium
"
          >
            {
              users.filter(
                (user) =>
                  Number(user.is_online) === 1 &&
                  user.id !== currentUser.id
              ).length
            }{" "}
            Online
          </div>
        </div>

        <div
          className="
mt-6
flex
items-center
gap-3
bg-white/[0.04]
backdrop-blur-[60px]
border
border-white/20
px-5
py-3
rounded-[35px]
"
        >
          <HiSearch
            className="text-gray-300"
            size={22}
          />

<input
  type="text"
  placeholder="Search contacts..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  className="
bg-transparent
outline-none
flex-1
text-sm
"
/>
        </div>
      </div>

      <div
        ref={messagesContainerRef}
        className="
flex-1
overflow-y-auto
px-6
py-4
space-y-3
"
      >
{filteredUsers.map((user) => (
  
            <div
              key={user.id}
              onClick={() =>
                setSelectedUser(user)
              }
              className={`
p-3
rounded-2xl
cursor-pointer
transition-all

${
  selectedUser?.id === user.id
    ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-white"
    : "hover:bg-white/[0.04] hover:backdrop-blur-xl hover:scale-[1.02]"
}
`}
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
                    src={user.avatar}
                    className="
w-12
h-12
rounded-[35px]
object-cover
"
                  />

                  <div
                    className={`
absolute
bottom-0
right-0
w-3
h-3
border-2
border-white
rounded-[35px]

${
  Number(user.is_online) === 1
    ? "bg-green-500"
    : "bg-red-500"
}
`}
                  />
                </div>

                <div>
<div
  className="
    flex
    items-center
    gap-2
  "
>

  <h2 className="font-semibold">
    {user.name}
  </h2>

  {unreadCounts?.[user.id] > 0 && (

    <div
      className="
        min-w-[20px]
        h-[20px]
        px-1

        rounded-full

        bg-red-500

        text-white
        text-[11px]

        flex
        items-center
        justify-center
      "
    >
      {unreadCounts[user.id]}
    </div>

  )}

</div>

                  <p
                    className={`
text-sm

${
  Number(user.is_online) === 1
    ? "text-green-500"
    : "text-white/60"
}
`}
                  >
                    {Number(user.is_online) === 1
                      ? "Online"
                      : user.last_seen
                      ? `Last seen ${new Date(
                          user.last_seen
                        ).toLocaleString()}`
                      : "Offline"}
                  </p>
                </div>
              </div>
            </div>
          ))}

                            {filteredUsers.length === 0 && (
<div
  className="
    flex
    flex-col
    items-center
    justify-center
    py-10
    text-gray-400
  "
>
  <HiSearch size={40} />

  <p className="mt-3">
    User tidak ditemukan
  </p>
</div>
)}
      </div>
    </div>
  );
}