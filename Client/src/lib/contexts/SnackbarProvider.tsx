import { createContext, useContext, ReactNode } from "react";
import { Notifications, notifications } from "@mantine/notifications";
import WarningIcon from '@mui/icons-material/Warning';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckIcon from '@mui/icons-material/Check';
import InfoOutlineIcon from '@mui/icons-material/InfoOutline';
type NotificationType = "success" | "error" | "warning" | "info";

interface NotificationContextType {
  notify: (type: NotificationType, message?: string | ReactNode) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  const notify = (type: NotificationType, message?: string | ReactNode) => {
    const colorMap: Record<NotificationType, string> = {
      success: "green",
      error: "red",
      warning: "orange",
      info: "blue"
    };

    const titleMap: Record<NotificationType, string> = {
        success: "Success!",
        error: "Uh oh!",
        warning: "Be careful!",
        info: "Just to let you know"
      };

    const iconMap: Record<NotificationType, ReactNode> = {
        success: <CheckIcon />,
        error: <ErrorOutlineIcon />,
        warning: <WarningIcon />,
        info: <InfoOutlineIcon/>
      };

    const defaultMessageMap: Record<NotificationType, ReactNode> = {
        success: "Your action was completed successfully.",
        error: "Something went wrong... Please try again later.",
        warning: "This action may be destructive.",
        info: "Default info message"
    };

    notifications.show({
        icon: iconMap[type],
      title: titleMap[type],
      message: message ?? defaultMessageMap[type],
      color: colorMap[type],
      autoClose: 3000,
      withBorder: true
    });
  };

  return (
      <NotificationContext.Provider value={{ notify }}>
        <Notifications position="bottom-right" />
        {children}
      </NotificationContext.Provider>
  );
};

export const useSnackbar = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useSnackbar must be used within SnackbarProvider");
  return context;
};
