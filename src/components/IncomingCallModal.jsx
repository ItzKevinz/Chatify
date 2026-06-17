export default function IncomingCallModal({
  incomingCall,
  acceptCall,
  setIncomingCall,
  ringtoneRef,
  currentUser,
  selectedUserData,
}) {
  if (!incomingCall) return null;

  return (
    <div
      className="
fixed
inset-0
z-[999999]
bg-black/40
backdrop-blur-[12px]
flex
items-center
justify-center
"
    >
      <div
        className="
w-[420px]
rounded-[40px]
bg-white/10
border
border-white/20
backdrop-blur-[80px]
p-8
flex
flex-col
items-center
gap-5
shadow-[0_0_50px_rgba(0,0,0,0.4)]
"
      >
        <div
          className="
w-[120px]
h-[120px]
rounded-full
overflow-hidden
border
border-cyan-300
animate-pulse
"
        >
          <img
            src={
              selectedUserData?.avatar ||
              currentUser?.avatar
            }
            alt=""
            className="
w-full
h-full
object-cover
"
          />
        </div>

        <h2
          className="
text-3xl
font-bold
text-white
"
        >
          {incomingCall.callerName}
        </h2>

        <p
          className="
text-white/70
text-lg
"
        >
          Incoming voice call...
        </p>

        <div
          className="
flex
gap-4
mt-4
"
        >
          <button
            onClick={acceptCall}
            className="
w-[140px]
h-[55px]
rounded-full
bg-green-500
text-white
font-semibold
hover:scale-105
transition-all
"
          >
            Accept
          </button>

          <button
            onClick={() => {
              ringtoneRef.current.pause();
              ringtoneRef.current.currentTime = 0;

              setIncomingCall(null);
            }}
            className="
w-[140px]
h-[55px]
rounded-full
bg-red-500
text-white
font-semibold
hover:scale-105
transition-all
"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}