
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import {prisma} from "./db"
import {sendEmail} from "./email"

export const auth = betterAuth({
    trustHost: true,
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        autoSignInAfterVerification: true,
    },
    emailVerification: {
        sendOnSignUp: true,
        callbackURL: "/chat",
        sendVerificationEmail: async ({ user, url }) => {
    await sendEmail({
      to: user.email,
      subject: "Verify your email address",
      html: `Click the link to verify your email: <a href="${url}">${url}</a>`,
    });

  },
    },
    
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        },
    },
    plugins: [nextCookies()],
});