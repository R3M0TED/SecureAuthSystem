"use client";

import { Stack, TextInput, PasswordInput, Button, Text, Anchor } from "@mantine/core";
import { useForm } from "@mantine/form";
import { signIn } from "next-auth/react";
import { redirect } from "next/navigation";
import { useSnackbar } from "@/lib/contexts/SnackbarProvider";
export function LoginForm() {
  const { notify } = useSnackbar();

  const form = useForm({
    initialValues: {
      username: "",
      password: "",
    },
    validate: {
      username: (v) => (v.trim() ? null : "Username is required."),
      password: (v) => (v.trim() ? null : "Password is required."),
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    const result = await signIn("credentials", {
      redirect: false,
      username: values.username,
      password: values.password,
    });


    if (result?.ok) {
      notify("success", `Welcome back, ${values.username}!`);
      redirect("/home");
    } else {
      notify("error", "Login failed. Please check your credentials and try again.");
    }
  });

  return (
    <Stack w="100%" maw={350} gap={"xl"}>
      <form onSubmit={handleSubmit}>
        <Stack >
          <TextInput
            placeholder="Username"
            variant="filled"
            autoComplete="username"
            {...form.getInputProps("username")}
          />
          <PasswordInput
            placeholder="Password"
            autoComplete="current-password"
            variant="filled"
            {...form.getInputProps("password")}
          />
          <Button type="submit" >
            Log in
          </Button>
        </Stack>
      </form>



      <Text size="sm" c="dimmed" ta="center">
        {"Don't have an account? "}
        <Anchor size="sm" fw={600} component="span" onClick={() => redirect("/register")}>
          Sign Up
        </Anchor>
      </Text>
    </Stack>
  );
}
