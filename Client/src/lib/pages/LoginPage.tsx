"use client";
import { Stack, Text, Title } from "@mantine/core";
import { AppLogo } from "../components/generic/Logo";
import { LoginForm } from "../components/forms/LoginForm";

export default function LoginPage() {
  return (
        <Stack justify="center"  gap={30} p="sm" align="center" h={"100%"} className="shadow">
            <Stack align="center">
              <AppLogo size={70} />
              <Stack align="center" gap={5}>
                <Title fw={600} order={2} ta="center">
                  Welcome back to PROJECT_NAME
                </Title>
                <Text c="dimmed" size="xs" maw={300} ta="center">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry
                </Text>
              </Stack>
            </Stack>
            <LoginForm />
        </Stack>
  );
}
