"use client"
import { useSnackbar } from "@/lib/contexts/SnackbarProvider";
import { Anchor } from "@mantine/core";
import { getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthGroup({ children }: { children: React.ReactNode }) {
  const { notify } = useSnackbar();
  const router = useRouter();

  useEffect(() => {
    async function checkSession() {
      const session = await getSession();
      if (session) {
        notify(
          "info", 
          <>
            {"It looks like you're already authenticated,"}{" "}
            <Anchor onClick={() => router.push('/home')} size="sm">
              visit the home page here.
            </Anchor>
          </>
        );
      }
    }
    checkSession();
  }, [notify, router]);

  return <>{children}</>;
}
