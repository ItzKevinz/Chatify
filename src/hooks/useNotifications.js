import { useEffect, useRef } from "react";

export default function useNotifications() {

  const notifSound = useRef(
    new Audio("/sounds/notif.mp3")
  );

  useEffect(() => {

    if (
      Notification.permission !==
      "granted"
    ) {

      Notification.requestPermission();

    }

  }, []);

  const playNotification = (
    title,
    body
  ) => {

    notifSound.current.currentTime = 0;

    notifSound.current.play();

    if (
      Notification.permission ===
      "granted"
    ) {

      new Notification(
        title,
        {
          body,
        }
      );

    }

  };

  return {
    notifSound,
    playNotification,
  };

}