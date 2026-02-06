"use client";
import { Flex, Stack, Text, Title } from "@mantine/core";
import { AppLogo } from "../components/generic/Logo";
import { RegisterForm } from "../components/forms/RegisterForm";

export default function RegisterPage() {
  return (
        <Flex justify="center" align="center" h={"100%"} className="shadow">
          <Stack align="center" gap={25} p="sm">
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
            <RegisterForm />
          </Stack>
        </Flex>
  );
}
