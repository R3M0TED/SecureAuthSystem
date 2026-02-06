"use client";

import { useState } from "react";
import {
  Stack,
  TextInput,
  PasswordInput,
  Button,
  Text,
  Anchor,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { redirect } from "next/navigation";
import { FadeTransition } from "../../framer-transitions/FadeTransition";
import { useSnackbar } from "../../contexts/SnackbarProvider";
import { signIn } from "next-auth/react";
import { isEmailTaken, isUsernameTaken, registerUser } from "@/lib/api/clients/authentication-client";

interface StageField {
  name: keyof FormValues;
  placeholder: string;
  max?: number;
  type?: "text" | "password";
  autoComplete?: string;
}

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  username: "",
  password: "",
  verifyPassword: "",
};
type FormValues = typeof initialValues;

const stageFields: Record<number, StageField[]> = {
  0: [],
  1: [
    {
      name: "firstName",
      placeholder: "First Name",
      max: 15,
      autoComplete: "given-name",
    },
    {
      name: "lastName",
      placeholder: "Last Name",
      max: 15,
      autoComplete: "family-name",
    },
  ],
  2: [
    { name: "email", placeholder: "Email", max: 40, autoComplete: "username" }, // use username for email
  ],
  3: [
    {
      name: "username",
      placeholder: "Username",
      max: 35,
      autoComplete: "username",
    },
  ],
  4: [
    {
      name: "password",
      placeholder: "Password",
      type: "password",
      autoComplete: "new-password",
    },
    {
      name: "verifyPassword",
      placeholder: "Verify Password",
      type: "password",
      autoComplete: "new-password",
    },
  ],
};

const validationRules = {
  firstName: (v: string) => (v.trim() ? null : "First name is required."),
  lastName: (v: string) => (v.trim() ? null : "Last name is required."),
  email: (v: string) => {
    if (!v.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(v) ? null : "Invalid email address";
  },
  username: (v: string) => {
    if (!v.trim()) return "Username is required.";
    if (/\s/.test(v)) return "Username cannot contain spaces.";
    if (/[^a-zA-Z0-9_-]/.test(v))
      return "Username can only contain letters, numbers, hyphens, and underscores.";
    return null;
  },
  password: (v: string) => {
    if (!v) return "Password is required.";
    if (v.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(v)) return "Include at least one uppercase letter.";
    if (!/[a-z]/.test(v)) return "Include at least one lowercase letter.";
    if (!/\d/.test(v)) return "Include at least one number.";
    if (!/[^\w\s]/.test(v)) return "Include at least one special character.";
    if (/\s/.test(v)) return "Password cannot contain spaces.";
    return null;
  },
  verifyPassword: (v: string, values: FormValues) =>
    v !== values.password ? "Passwords do not match." : null,
};

export function RegisterForm() {
  const { notify } = useSnackbar();
  const [stage, setStage] = useState(0);

  const form = useForm({
    initialValues,
    validate: validationRules,
  });

  const signInClicked = () => {
    redirect("/login");
  };

  const nextStage = async () => {
    if (stage === 0) {
      setStage(1);
      return;
    }

    const fields = stageFields[stage]?.map((f) => f.name) || [];
    const { errors } = form.validate();
    const stageHasErrors = fields.some((f) => errors[f]);
    if (stageHasErrors) return;

    form.clearErrors();

    if (stage === 2) {
      const response = await isEmailTaken(form.values.email);
      if (response.status === 200 && response.exists) {
        form.setFieldError("email", "This email is already taken.");
        notify(
          "info",
          <>
            If you already have an account, you can{" "}
            <Anchor onClick={signInClicked} size="sm">
              login here
            </Anchor>
            .
          </>
        );
        return;
      } else if (response.status !== 200) {
        notify("error", "We were unable to verify your email.");
        return;
      }
    }

    if (stage === 3) {
      const response = await isUsernameTaken(form.values.username);
      if (response.status === 200 && response.exists) {
        form.setFieldError("username", "This username is already taken.");
        return;
      } else if (response.status !== 200) {
        notify("error", "We were unable to verify your username.");
        return;
      }
    }

    setStage((prev) => prev + 1);
  };

  const submitRegistration = async (values: FormValues) => {
    const registerResult = await registerUser({
      username: values.username,
      password: values.verifyPassword,
      email: values.email,
    });

    if (registerResult.status == 200) {
      const authenticationResult = await signIn("credentials", {
        redirect: false,
        username: values.username,
        password: values.password,
      });

      if (authenticationResult?.ok) {
        // Optionally, you could create a user profile here if your system has split services for authentication and user data. For example:
        // const profileResult = await createUserProfile({
        //   username: values.username,
        //   firstName: values.firstName,
        //   lastName: values.lastName,
        //   email: values.email,
        // });
        // if (profileResult.status == 200) {
          notify("success", "Your account was created!");
          redirect("/login");
        // }
      }
    }

    notify("error", "Something went wrong...");
  };

  const buttonLabel =
    stage === 0 ? "Get Started" : stage === 4 ? "Create Account" : "Next";

  const buttonHandler = stage === 4 ? undefined : nextStage;

  return (
    <Stack w="100%" maw={350}>
      <form onSubmit={form.onSubmit(submitRegistration)}>
        <FadeTransition fadeKey={stage}>
          <Stack gap="lg">
            <Stack gap="xs">
              {stageFields[stage]?.map((field) =>
                field.type === "password" ? (
                  <PasswordInput
                    key={field.name}
                    name={field.name}
                    variant="filled"
                    autoComplete={field.autoComplete}
                    placeholder={field.placeholder}
                    {...form.getInputProps(field.name)}
                  />
                ) : (
                  <TextInput
                    key={field.name}
                    name={field.name}
                    autoComplete={field.autoComplete}
                    variant="filled"
                    placeholder={field.placeholder}
                    maxLength={field.max}
                    {...form.getInputProps(field.name)}
                  />
                )
              )}
            </Stack>

            <Button
              type={stage === 4 ? "submit" : "button"}
              onClick={buttonHandler}
              fullWidth
            >
              {buttonLabel}
            </Button>

            {stage === 0 && (
              <Text size="sm" c="dimmed" ta="center">
                Already have an account?{" "}
                <Anchor size="sm" fw={600} onClick={signInClicked}>
                  Sign In
                </Anchor>
              </Text>
            )}
          </Stack>
        </FadeTransition>
      </form>
    </Stack>
  );
}
