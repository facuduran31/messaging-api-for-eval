import React, { useCallback, useEffect } from "react";
import { Message } from "../api/domain/chat/chat.types";
import { Socket } from "../api/sockets/Sockets";
import { SocketEvent } from "../api/types/socket";
import { setAddEvent } from "../redux/chat";
import { useAppDispatch } from "../redux/hooks";

interface SocketProviderProps {
  children: React.ReactNode;
}

function SocketProvider({ children }: SocketProviderProps) {
  const dispatch = useAppDispatch();

  const handleNewMessage = useCallback(
    (data: Message) => {
      dispatch(setAddEvent(data));
    },
    [dispatch],
  );

  useEffect(() => {
    Socket.listen(SocketEvent.NEW_MESSAGE, handleNewMessage);

    return () => {
      Socket.stop(SocketEvent.NEW_MESSAGE, handleNewMessage);
    };
  }, [handleNewMessage]);

  return <>{children}</>;
}

export default React.memo(SocketProvider);
