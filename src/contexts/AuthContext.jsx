import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true); // true during first localStorage check
  const [loading, setLoading] = useState(false);           // true during login/register async calls
  const [error, setError] = useState(null);

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("ziid-session");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("Failed to load session", err);
    } finally {
      setInitializing(false); // done checking — routes can now render
    }
  }, []);

  const clearError = () => setError(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const accounts = JSON.parse(localStorage.getItem('ziid-accounts') || '[]');
      const foundUser = accounts.find(acc => acc.email === email && acc.password === password);

      if (foundUser) {
        // Don't save password in session
        const { password: _pw, ...safeUser } = foundUser;
        setUser(safeUser);
        localStorage.setItem("ziid-session", JSON.stringify(safeUser));
        setLoading(false);
        return true;
      } else {
        setError("Email atau password salah.");
        setLoading(false);
        return false;
      }
    } catch (err) {
      setError("Terjadi kesalahan pada sistem.");
      setLoading(false);
      return false;
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    try {
      const accounts = JSON.parse(localStorage.getItem('ziid-accounts') || '[]');

      // Check if email already exists
      if (accounts.some(acc => acc.email === userData.email)) {
        setError("Email sudah terdaftar.");
        setLoading(false);
        return false;
      }

      const newUser = {
        ...userData,
        id: Date.now()
      };

      accounts.push(newUser);
      localStorage.setItem('ziid-accounts', JSON.stringify(accounts));

      // Auto login after register
      const { password: _pw, ...safeUser } = newUser;
      setUser(safeUser);
      localStorage.setItem("ziid-session", JSON.stringify(safeUser));

      setLoading(false);
      return true;
    } catch (err) {
      setError("Terjadi kesalahan saat mendaftar.");
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ziid-session");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        initializing, // used by route guards to wait for first load
        loading,      // used by login/register buttons
        error,
        clearError,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);