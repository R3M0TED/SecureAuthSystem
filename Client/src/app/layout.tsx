import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import '@/app/globals.css'
import { Poppins } from "next/font/google";
import { AppProviders } from "@/lib/AppProviders";
import { Metadata } from "next";
import { theme } from "@/lib/theme";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";

const font = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "Authentication System",
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-mantine-color-scheme="light">
      <body className={font.className}>
        <ColorSchemeScript defaultColorScheme={"light"} />
        <MantineProvider theme={theme} defaultColorScheme="light">
          <AppProviders>{children}</AppProviders>
        </MantineProvider>
      </body>
    </html>
  );
}
