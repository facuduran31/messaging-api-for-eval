import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import SplashScreen from "../components/Splash/SplashScreen";
import Chat from "../features/Chat/Chat";
import Login from "../features/Login/Login";

export default function HomeScreen() {
  const [checkingToken, setCheckingToken] = useState(true);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) setHasToken(true);
      setCheckingToken(false);
    };
    checkToken();
  }, []);

  if (checkingToken) return <SplashScreen />;

  return hasToken ? (
    <Chat />
  ) : (
    <Login onLoginSuccess={() => setHasToken(true)} />
  );
}
