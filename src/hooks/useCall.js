import { useEffect, useRef, useState } from "react";
import socket from "../services/socket";

export default function useCall({
  currentUser,
  selectedUser,
}) {

  const [incomingCall, setIncomingCall] =
    useState(null);

  const [isCalling, setIsCalling] =
    useState(false);

  const [callAccepted, setCallAccepted] =
    useState(false);

  const peerConnection =
    useRef(null);

  const localStream =
    useRef(null);

  const remoteAudio =
    useRef(null);

  const ringtoneRef =
    useRef(
      new Audio(
        "/sounds/ringing.mp3"
      )
    );

    useEffect(() => {

  socket.on(
    "incoming-call",
    (data) => {

      ringtoneRef.current.loop =
        true;

      ringtoneRef.current.play();

      setIncomingCall(data);

    }
  );

  return () => {

    socket.off(
      "incoming-call"
    );

  };

}, []);

const acceptCall = async () => {

  alert("ACCEPT DIPENCET");

  ringtoneRef.current.pause();

  ringtoneRef.current.currentTime = 0;

  try {

    setCallAccepted(true);

    const stream =
      await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

    localStream.current = stream;

    console.log(
  "LOCAL TRACK ACCEPT",
  stream.getAudioTracks()
);

    peerConnection.current =
      new RTCPeerConnection();

      peerConnection.current.ontrack = (event) => {

  console.log(
    "TRACK MASUK",
    event.streams
  );

  console.log(
    "AUDIO TRACK",
    event.streams[0]
      ?.getAudioTracks()
  );

  if (remoteAudio.current) {

    remoteAudio.current.srcObject =
      event.streams[0];

    remoteAudio.current.muted = false;

    remoteAudio.current.volume = 1;

    remoteAudio.current.play()
      .then(() => {
        console.log(
          "AUDIO PLAY BERHASIL"
        );
      })
      .catch((err) => {
        console.log(
          "AUDIO PLAY GAGAL",
          err
        );
      });

  }

};

    stream.getTracks().forEach((track) => {

      peerConnection.current.addTrack(
        track,
        stream
      );

    });

    await peerConnection.current
      .setRemoteDescription(
        new RTCSessionDescription(
          incomingCall.offer
        )
      );

    const answer =
      await peerConnection.current.createAnswer();

    await peerConnection.current
      .setLocalDescription(
        answer
      );

    socket.emit(
      "answer-call",
      {
        to: incomingCall.from,
        answer,
      }
    );

    alert("SET INCOMING NULL");

    setIncomingCall(null);

  } catch (err) {

  console.log(err);

  alert(
    "ERROR ACCEPT: " +
    err.message
  );

}

};

const startCall = async () => {

  try {

    setIsCalling(true);

    const stream =
      await navigator.mediaDevices.getUserMedia({
        
        audio: true,
      });

    localStream.current =
      stream;

    peerConnection.current =
      new RTCPeerConnection();

      peerConnection.current.ontrack =
  (event) => {

    console.log(
      "TRACK MASUK",
      event.streams
    );

    console.log(
      "AUDIO TRACK START",
      event.streams[0]
        ?.getAudioTracks()
    );

    console.log(
      "STREAM 0 START",
      event.streams[0]
    );

    if (
      remoteAudio.current
    ) {

      remoteAudio.current.srcObject =
        event.streams[0];

      remoteAudio.current.muted = false;
      remoteAudio.current.volume = 1;

      remoteAudio.current.play()
        .then(() => {

          console.log(
            "AUDIO PLAY START BERHASIL"
          );

        })
        .catch((err) => {

          console.log(
            "AUDIO PLAY START GAGAL",
            err
          );

        });

    }

  };

    stream.getTracks().forEach((track) => {

      peerConnection.current.addTrack(
        track,
        stream
      );

    });

    const offer =
      await peerConnection.current.createOffer();

    await peerConnection.current.setLocalDescription(
      offer
    );

    socket.emit(
      "call-user",
      {
        to: selectedUser.id,
        from: currentUser.id,
        offer,
        callerName: currentUser.name,
      }
    );

  } catch (err) {

    console.log(err);

  }

};

useEffect(() => {

  socket.on(
    "call-answered",

    async (data) => {

      try {

        await peerConnection.current
          .setRemoteDescription(

            new RTCSessionDescription(
              data.answer
            )

          );

      } catch (err) {

        console.log(err);

      }

    }

  );

  return () => {

    socket.off(
      "call-answered"
    );

  };

}, []);

return {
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
};

}