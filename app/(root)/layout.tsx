import { requireAuth, currentUser } from "@/modules/authentication/actions";
import { getAllChats } from "@/modules/chat/actions";
import ChatSidebar from "@/modules/chat/components/chat-sidebar";
import Header from "@/modules/chat/components/header";
import React from "react";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  await requireAuth();
  const user = await currentUser();
  const { data: chats = [] } = await getAllChats();

  return (
    <div className="flex h-screen overflow-hidden">
      <ChatSidebar user={user} chats={chats} />
      <main className="flex flex-1 flex-col overflow-hidden">
        <Header />
        {children}
      </main>
    </div>
  );
};

export default Layout;
