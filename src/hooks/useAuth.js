import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session }}) => {
      setUser(session?.user ?? null);
      if(session?.user) {
        fetchUserProfile(session.user.id);
        setLoading(false);
      }
    });

    const { data: { subscription }} = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if(session?.user) {
        fetchUserProfile(session.user.id);
        setLoading(false);
      }

      return () => subscription.unsubscribe;
    })
  }, []);

  const fetchUserProfile = async(userId) => {
    // Try é uma forma para lidar com tratamento de erros
    try {
      const { data, error } = await 
      supabase.from("profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

      if(error) throw error;
      if(!data) return null;

      setUserProfile(data);
    }
  }

  const isAdmin = () => {
    if(!userProfile) return false;

    const hasAdminPosition = userProfile.position === "chief";
    const hasAdminDepartment = userProfile.department === "hr" || "manager";

    return hasAdminPosition && hasAdminDepartment;
  }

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
