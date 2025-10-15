import { logout } from "@/app/actions/auth";

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button type="submit" id="logout">
        Log Out
      </button>
    </form>
  );
}
