import { useAuth } from "../context/AuthContext";

const Auth = () => {
  const { user, login, logout } = useAuth();

  return (
    <div>
      {user ? (
        <div className="flex items-center gap-2">
          <span>👋 {user.name}</span>
          <button
            onClick={logout}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={() => login("User")}
          className="px-3 py-1 bg-green-600 text-white rounded"
        >
          Login
        </button>
      )}
    </div>
  );
};

export default Auth;
