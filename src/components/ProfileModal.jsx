export default function ProfileModal({
  showProfileModal,
  setShowProfileModal,
  editName,
  setEditName,
  editAvatar,
  handleProfileUpload,
  saveProfile,
}) {

  if (!showProfileModal) return null;

  return (
    <div
      className="
fixed
inset-0
bg-black/30
backdrop-blur-[12px]
flex
items-center
justify-center
z-[99999]
"
    >
      <div
        className="
w-[420px]
rounded-[35px]
bg-white/10
backdrop-blur-[80px]
border
border-white/20
shadow-[0_8px_40px_rgba(0,0,0,0.4)]
p-8
"
      >
        <h2
          className="
text-3xl
font-bold
text-white
mb-6
"
        >
          Edit Profile
        </h2>

        <div
          className="
flex
flex-col
gap-5
"
        >
          <img
            src={editAvatar}
            alt=""
            className="
w-[100px]
h-[100px]
rounded-full
object-cover
border
border-cyan-300
mx-auto
"
          />

          <input
            type="file"
            accept="image/*"
            id="profile-upload"
            className="hidden"
            onChange={handleProfileUpload}
          />

          <button
            onClick={() =>
              document
                .getElementById("profile-upload")
                .click()
            }
            className="
h-[55px]
rounded-[18px]
bg-white/10
border
border-white/20
text-white
hover:bg-white/20
transition-all
"
          >
            Change Photo
          </button>

          <input
            type="text"
            value={editName}
            onChange={(e) =>
              setEditName(e.target.value)
            }
            className="
h-[55px]
rounded-[18px]
bg-white/10
border
border-white/20
px-5
text-white
outline-none
"
          />

          <div className="flex gap-3">
            <button
              onClick={() =>
                setShowProfileModal(false)
              }
              className="
flex-1
h-[52px]
rounded-[18px]
bg-white/10
text-white
"
            >
              Cancel
            </button>

            <button
              onClick={saveProfile}
              className="
flex-1
h-[52px]
rounded-[18px]
bg-gradient-to-r
from-cyan-400
to-blue-500
text-white
font-semibold
"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}