import { ResendVerification } from "@/components/resend-verification"

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>
}) {
  const params = await searchParams

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold">
          Check your email
        </h1>

        <p className="text-muted-foreground">
          We&apos;ve sent a verification link to your inbox.
          Click it to activate your account.
          If you don&apos;t see it, check your spam folder.
        </p>

        {params.email && (
          <div className="pt-4">
            <ResendVerification email={params.email} />
          </div>
        )}
      </div>
    </div>
  )
}