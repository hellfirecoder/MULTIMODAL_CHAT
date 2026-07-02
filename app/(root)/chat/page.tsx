import { currentUser } from "@/modules/authentication/actions";

export default async function NewChatPage() {
  const user = await currentUser();

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">
        Welcome back{user?.name ? `, ${user.name}` : ""}
      </h1>
      <p className="text-muted-foreground">
        New chat view will be implemented here.
      </p>
    </div>
  );
}
