import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  StyleSheet,
  View,
} from "react-native";

import { Message } from "../../../api/domain/chat/chat.types";
import { DEFAULT_LIMIT, DEFAULT_OFFSET } from "../../../constants/pagination";
import { useGetEvents } from "../../../hooks/useGetEvents";
import { setChatPagination, setMergeChatEvents } from "../../../redux/chat";
import {
  getChatEvents,
  getChatPagination,
} from "../../../redux/chat/chat.selector";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import MessageRow from "./Message/Message";

type EventsById = Record<string, Message>;

function Body() {
  const dispatch = useAppDispatch();

  const eventsById = (useAppSelector(getChatEvents) ?? {}) as EventsById;
  const pagination = useAppSelector(getChatPagination);

  const { mutate: getEvents, isPending } = useGetEvents();
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  // ✅ ordenado (y memoizado)
  const data = useMemo(() => {
    const arr = Object.values(eventsById);
    arr.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
    return arr;
  }, [eventsById]);

  const offset = pagination?.offset ?? DEFAULT_OFFSET;
  const limit = pagination?.limit ?? DEFAULT_LIMIT;

  // El backend te manda totalMessages
  const totalMessages = (pagination as any)?.totalMessages ?? 0;
  const hasMore = offset + limit < totalMessages;

  const loadMore = useCallback(() => {
    if (isPending || isFetchingMore) return;
    if (!hasMore) return;

    setIsFetchingMore(true);

    const nextOffset = offset + limit;

    getEvents(
      { limit, offset: nextOffset },
      {
        onSuccess: (resp: any) => {
          dispatch(setMergeChatEvents(resp.elements as Message[]));
          dispatch(setChatPagination(resp.pagination));
        },
        onSettled: () => setIsFetchingMore(false),
      },
    );
  }, [isPending, isFetchingMore, hasMore, offset, limit, getEvents, dispatch]);

  const keyExtractor = useCallback((item: Message) => String(item.id), []);

  const renderItem = useCallback(({ item }: { item: Message }) => {
    return <MessageRow id={String(item.id)} />;
  }, []);

  const ListFooter = useCallback(() => {
    if (!isFetchingMore) return null;
    return (
      <View style={styles.loader}>
        <ActivityIndicator />
      </View>
    );
  }, [isFetchingMore]);

  return (
    <ImageBackground
      source={require("../../../assets/images/chat-bg-pattern.jpg")}
      style={styles.bodyContainer}
      resizeMode="repeat"
    >
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        inverted
        overScrollMode="never"
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={ListFooter}
        initialNumToRender={12}
        maxToRenderPerBatch={12}
        windowSize={7}
        removeClippedSubviews
        updateCellsBatchingPeriod={50}
      />
    </ImageBackground>
  );
}

export default React.memo(Body);

const styles = StyleSheet.create({
  bodyContainer: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    flexDirection: "column",
    gap: 8,
    flexGrow: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  loader: {
    paddingVertical: 12,
  },
});
