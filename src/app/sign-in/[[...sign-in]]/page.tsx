import { SignIn } from "@clerk/nextjs";
import { configured } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default function Page() {
  if (!configured) redirect("/");
  return (
    <div className="flex justify-center py-14">
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
