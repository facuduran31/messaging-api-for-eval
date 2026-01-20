import { createSlice } from "@reduxjs/toolkit";
import { chatReducers } from "./chat.reducer";
import { ChatsSlice } from "./chat.types";

const initialState: ChatsSlice = {
  chatEvents: undefined,
  pagination: undefined,
  messageInput: undefined,
};

export const chatsSlice = createSlice({
  name: "chatStatus",
  initialState,
  reducers: chatReducers,
});

export const {
  setChatEvents,
  setMergeChatEvents, // ✅ NUEVO
  setChatPagination,
  setMessageInput,
  setAddEvent,
} = chatsSlice.actions;
