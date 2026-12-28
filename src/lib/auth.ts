import { auth } from "@clerk/nextjs/server";

export const configured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);
export async function readerId() {
  return configured ? (await auth()).userId : null;
}
