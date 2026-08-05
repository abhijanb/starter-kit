import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser, clearUser } from "@/features/auth/auth.slice";
import type { User } from "@/features/auth/auth.types";

export function useAuth() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const token = useAppSelector((s) => s.auth.token);

  const login = (user: User, token: string) => {
    localStorage.setItem("token", token);
    dispatch(setUser({ user, token }));
  };

  const logout = () => {
    localStorage.removeItem("token");
    dispatch(clearUser());
  };

  return {
    user,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };
}

/**
 * Usage:
 *
 * const { user, isAuthenticated, login, logout } = useAuth();
 *
 * if (!isAuthenticated) return <Login />;
 *
 * login({ id: 1, name: "John" }, "jwt-token");
 * logout();
 */
