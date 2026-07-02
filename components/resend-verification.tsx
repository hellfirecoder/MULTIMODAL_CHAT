"use client"

import { useState } from "react"
import { sendVerificationEmail } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"

export function ResendVerification({
  email,
}: {
  email: string
}) {
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")

  const resend = async () => {
    setLoading(true)
    setStatus("idle")

    const { error } = await sendVerificationEmail({
      email,
    })

    setLoading(false)
    setStatus(error ? "error" : "success")
  }

  return (
    <div className="space-y-2">
      <Button
        onClick={resend}
        disabled={loading}
      >
        {loading ? "Sending..." : "Resend Email"}
      </Button>
      {status === "success" && (
        <p className="text-sm text-emerald-500">Verification email sent.</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400">Failed to resend. Please try again.</p>
      )}
    </div>
  )
}