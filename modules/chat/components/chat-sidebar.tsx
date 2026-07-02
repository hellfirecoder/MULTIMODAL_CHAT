"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserButton } from "@/modules/authentication/components/user-button";
import { PlusIcon, SearchIcon } from "lucide-react";

type ChatSidebarUser = {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  createdAt?: Date | string;
};

type Chat = {
  id: string;
  title: string;
  createdAt?: Date | string;
};

type ChatSidebarProps = {
  user: ChatSidebarUser | null;
  chats?: Chat[];
};

const ChatSidebar = ({ user, chats = [] }: ChatSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="flex h-full w-64 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Image src="/vercel.svg" alt="Logo" width={100} height={100} />
        </div>
      </div>

      <div className="p-4">
        <Link href="/chat">
          <Button className="w-full">
            <PlusIcon className="mr-2 h-4 w-4" />
            New Chat
          </Button>
        </Link>
      </div>

      <div className="px-4 pb-4">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search your chat..."
            className="border-sidebar-border bg-sidebar-accent pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        {filteredChats.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            {searchQuery ? "No chats found" : "No chats yet"}
          </div>
        ) : (
          <div className="space-y-1">
            {filteredChats.map((chat) => (
              <Link
                key={chat.id}
                href={`/chat/${chat.id}`}
                className="block rounded-lg px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
              >
                <span className="block truncate">{chat.title}</span>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-sidebar-border p-4">
        <UserButton user={user} />
        <span className="flex-1 truncate text-sm text-sidebar-foreground">
          {user?.email}
        </span>
      </div>
    </aside>
  );
};

export default ChatSidebar;
