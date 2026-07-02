"use server";

import { currentUser } from "@/modules/authentication/actions";

export const getAllChats = async () => {
  const user = await currentUser();

  if (!user) {
    return {
      success: false,
      message: "Unauthorized user",
      data: [],
    };
  }

  return {
    success: true,
    message: "Chats fetched successfully",
    data: [] as { id: string; title: string; createdAt: Date }[],
  };
};
