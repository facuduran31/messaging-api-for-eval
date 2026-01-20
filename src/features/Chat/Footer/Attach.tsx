import { useActionSheet } from "@expo/react-native-action-sheet";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";

import { SendMessageResponse } from "../../../api/domain/chat/chat.types";
import { Icon } from "../../../components/Icon/Icon";
import { Color } from "../../../constants/colors";
import { useSendImageMessage } from "../../../hooks/useSendImageMessage";
import { setAddEvent } from "../../../redux/chat";
import { getMessageInput } from "../../../redux/chat/chat.selector";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import CameraModal from "./CameraModal";

function Attach() {
  const { showActionSheetWithOptions } = useActionSheet();

  const dispatch = useAppDispatch();
  const caption = useAppSelector(getMessageInput);

  const { mutate: sendImage, isPending } = useSendImageMessage();

  const [cameraOpen, setCameraOpen] = useState(false);

  const openSheet = useCallback(() => {
    const options = [
      "Cámara",
      "Fototeca (deshabilitada)",
      "Archivo (deshabilitada)",
      "Audio (deshabilitada)",
      "Cancelar",
    ];

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex: 4,
        disabledButtonIndices: [1, 2, 3],
      },
      (selectedIndex) => {
        if (selectedIndex === 0) setCameraOpen(true);
      },
    );
  }, [showActionSheetWithOptions]);

  const onCaptured = useCallback(
    (uri: string) => {
      setCameraOpen(false);

      const cap = (caption ?? "").trim();
      sendImage(
        { uri, caption: cap.length > 0 ? cap : undefined },
        { onSuccess },
      );
    },
    [caption, sendImage],
  );

  const onSuccess = useCallback(
    (r: SendMessageResponse) => {
      dispatch(setAddEvent(r.data));
    },
    [dispatch],
  );

  return (
    <>
      <TouchableOpacity
        onPress={openSheet}
        style={styles.button}
        disabled={isPending}
      >
        {isPending ? (
          <ActivityIndicator />
        ) : (
          <Icon name="plus.circle" size={22} color={Color.PRIMARY_500} />
        )}
      </TouchableOpacity>

      <CameraModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCaptured={onCaptured}
      />
    </>
  );
}

export default React.memo(Attach);

const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
