import { useCallback } from "react";
import ChatService from "../api/domain/chat/chat.service";
import useQuery from "./useQuery";

const chatService = new ChatService();

export const useSendImageMessage = () => {
  const post = useCallback(async (data: { uri: string; caption?: string }) => {
    return chatService.sendImageMessage(data.uri, data.caption);
  }, []);

  return useQuery({ fetchFn: post });
};
