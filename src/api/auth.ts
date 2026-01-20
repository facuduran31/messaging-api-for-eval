import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { config } from "../api/config";

export interface LoginData {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    username: string;
  };
}

async function loginRequest(data: LoginData): Promise<LoginResponse> {
  const resp = await fetch(`${config.apiUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!resp.ok) {
    throw new Error("Credenciales inválidas");
  }

  const json = await resp.json();

  await AsyncStorage.setItem("token", json.token);
  await AsyncStorage.setItem("username", json.user.username);

  return json;
}

export function useLogin(): UseMutationResult<LoginResponse, Error, LoginData> {
  return useMutation<LoginResponse, Error, LoginData>({
    mutationFn: loginRequest,
  });
}
