"use client";

import { Button, Card, Flex, Stack, Text } from "@mantine/core";
import { signOut } from "next-auth/react";

export default function Home() {
  return (
    <Flex w={"100%"} h={"100%"} justify={"center"} align={"center"}>

    <Card miw={600}  p={"xl"}>
      <Stack align="center">
        <Text fw={600}>You are authenticated</Text>
        <Button onClick={() => signOut({ callbackUrl: "/" })}>Logout</Button>
      </Stack>
    </Card>
    </Flex>

  );
}
