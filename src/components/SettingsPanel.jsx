export default function SettingsPanel({
  currentUser,
  logout,
}) {
  return (
    <div
      className="
flex-1
bg-white/[0.03]
backdrop-blur-[60px]
p-10
overflow-y-auto
"
    >
      <h1
        className="
text-4xl
font-bold
text-white
mb-10
"
      >
        Pengaturan
      </h1>

      <div
        className="
bg-white/[0.04]
backdrop-blur-[60px]
border
border-white/20
max-w-2xl
"
      >
        <div
          className="
flex
items-center
gap-5
mb-8
"
        >
          <img
            src={currentUser.avatar}
            className="
w-24
h-24
rounded-full
object-cover
"
          />

          <div>
            <h2
              className="
text-2xl
font-bold
text-white
"
            >
              {currentUser.name}
            </h2>

            <p className="text-gray-300 mt-1">
              {currentUser.email}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={logout}
            className="
w-full
text-left
px-6
py-5
rounded-2xl
bg-red-500/10
hover:bg-red-500/20
backdrop-blur-[40px]
border
border-red-400/20
"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}