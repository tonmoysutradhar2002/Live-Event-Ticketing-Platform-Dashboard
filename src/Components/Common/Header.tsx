"use client";
import { useDispatch } from "react-redux";
import { apiSlice } from "@/redux/api/apiSlice";
import { useGetProfileQuery, useLogoutMutation } from "@/redux/features/auth/authApi";
import { clearSession, getRefreshToken, useIsSignedIn } from "@/utils/session";
import Logo from "./Logo";

const Header = () => {
  const isSignedIn = useIsSignedIn();
  const { data: user } = useGetProfileQuery(undefined, { skip: !isSignedIn });
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
      await logout({ refreshToken }); // log out here too when the server does not answer
    }
    clearSession();
    dispatch(apiSlice.util.resetApiState()); // the next user must not see this user's data
  };

  return (
    <header className="bg-brand text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Logo />
        {isSignedIn && (
          <div className="flex items-center gap-4">
            <span className="max-w-40 truncate">{user?.fullName ?? user?.email}</span>
            <button type="button" onClick={handleLogout} className="rounded-md border border-white px-3 py-1.5">
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
