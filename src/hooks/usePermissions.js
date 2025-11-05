import { useAuth } from "@/hooks/useAuth";

export const usePermissions = () => {
  const { userProfile } = useAuth();

  const isAdmin = () => {
    // TODO: Implement isAdmin
  };

  return {
    isAdmin: isAdmin,
    userProfile: userProfile,
  };
};
