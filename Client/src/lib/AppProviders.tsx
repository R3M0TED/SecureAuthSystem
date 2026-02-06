"use client";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { ReactNode } from "react";
import { SnackbarProvider } from "@/lib/contexts/SnackbarProvider";
import { SessionProvider } from "next-auth/react";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders(props: AppProvidersProps) {
  return (
    <>
      <SessionProvider>
        <SnackbarProvider>
          {props.children}
        </SnackbarProvider>
      </SessionProvider>

    </>
  );
}
