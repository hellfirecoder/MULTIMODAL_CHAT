import { requireUnAuth } from '@/modules/authentication/actions'
import React from 'react'

const AuthLayout = async({ children }: { children: React.ReactNode }) => {
  await requireUnAuth()
  return (
    <div className="min-h-screen bg-black">
      {children}
    </div>
  )
}

export default AuthLayout
