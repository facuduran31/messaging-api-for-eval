import Constants from "expo-constants";
import { Platform } from "react-native";

const LAN_IP = "192.168.100.18";

const isWeb = Platform.OS === "web";
const isDevice = Constants.isDevice;

const getHost = () => {
  if (isWeb) return "localhost";

  if (Platform.OS === "ios" && !isDevice) return LAN_IP;

  if (Platform.OS === "android" && !isDevice) return "10.0.2.2";

  return LAN_IP;
};

const host = getHost();

export const config = {
  apiUrl: `http://${host}:3000/api`,
  socketUrl: `http://${host}:3000`,
};
