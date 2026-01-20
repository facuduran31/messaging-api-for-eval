import { PayloadAction } from "@reduxjs/toolkit";

import { Message } from "../../api/domain/chat/chat.types";
import { Pagination } from "../../api/types/paginated";
import { ChatsSlice } from "./chat.types";

export const chatReducers = {
  // ✅ Carga inicial: reemplaza todo (array -> record)
  setChatEvents: (
    state: ChatsSlice,
    action: PayloadAction<Message[] | undefined>,
  ) => {
    if (!action.payload) {
      state.chatEvents = undefined;
      return;
    }

    state.chatEvents = action.payload.reduce(
      (acc, message) => {
        acc[String(message.id)] = message;
        return acc;
      },
      {} as Record<string, Message>,
    );
  },

  // ✅ Paginación: mergea un array dentro del record existente
  setMergeChatEvents: (state: ChatsSlice, action: PayloadAction<Message[]>) => {
    if (!state.chatEvents) state.chatEvents = {};

    for (const m of action.payload) {
      state.chatEvents[String(m.id)] = m;
    }
  },

  setChatPagination: (
    state: ChatsSlice,
    action: PayloadAction<Pagination | undefined>,
  ) => {
    state.pagination = action.payload;
  },

  setMessageInput: (
    state: ChatsSlice,
    action: PayloadAction<string | undefined>,
  ) => {
    state.messageInput = action.payload;
  },

  setAddEvent: (state: ChatsSlice, action: PayloadAction<Message>) => {
    if (!state.chatEvents) state.chatEvents = {};
    state.chatEvents[String(action.payload.id)] = action.payload;
  },
};
