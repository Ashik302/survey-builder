import {
    useMutation,
} from "@tanstack/react-query"

import {
    loginUser,
    logoutUser,
    registerUser,
    verifyEmail,
} from "./auth-api"


export const useLoginMutation = () => {
  return useMutation({
    mutationFn: ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => loginUser(email, password),
  });
};

export const useRegisterMutation = () => {
  return useMutation({
    mutationFn: ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => registerUser(email, password),
  });
};

export const useVerifyEmailMutation = () => {
  return useMutation({
    mutationFn: (token: string) => verifyEmail(token),
  });
};

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: () => logoutUser(),
  });
};

