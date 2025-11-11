import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);

  const signIn = () => {
    // TODO: Implement sign in
  };

  const isAdmin = () => {
    // TODO: Implement isAdmin
  };

  const signOut = () => {
    setUser(null);
    setUserProfile(null);
  };

  return {
    user,
    isAdmin: isAdmin(),
    userProfile,
    signIn,
    signOut,
  };
};
