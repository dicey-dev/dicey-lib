import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { configured } from "./lib/auth";

export default configured ? clerkMiddleware() : () => NextResponse.next();
export const config = { matcher: ["/((?!_next|.*\\..*).*)"] };
