export default async function ChatDetailPage({
  params,
}: {
  params: Promise<{ chatId: string }>;
}) {
  const { chatId } = await params;

  return (
    <div className="flex min-h-full items-center justify-center">
      <p className="text-muted-foreground">
        Chat detail for <code className="rounded bg-muted px-1 py-0.5 text-xs">{chatId}</code> will be implemented here.
      </p>
    </div>
  );
}
