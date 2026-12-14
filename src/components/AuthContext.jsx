
import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "levelix_users";
const CURRENT_USER_KEY = "levelix_current_user";

// Default demo account
const defaultUsers = [
  {
    name: "Harshita",
    email: "harshita@levelix.demo",
    password: "2007",
    bio: "",
  },
];

// Safely get saved data from localStorage
const getSavedData = (key, defaultValue) => {
  try {
    const savedData = localStorage.getItem(key);

    return savedData ? JSON.parse(savedData) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return defaultValue;
  }
};

// Save data in localStorage
const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    throw new Error("Unable to save data. Please check browser storage.");
  }
};

export function AuthProvider({ children }) {
  // Store registered users
  const [accounts, setAccounts] = useState(() => {
    const savedUsers = getSavedData(USERS_KEY, null);

    if (Array.isArray(savedUsers)) {
      // Keep the demo account available
      const demoExists = savedUsers.some(
        (account) =>
          account.email === "harshita@levelix.demo"
      );

      return demoExists
        ? savedUsers
        : [...savedUsers, ...defaultUsers];
    }

    return defaultUsers;
  });

  // Restore logged-in user after page refresh
  const [user, setUser] = useState(() => {
    const savedUser = getSavedData(CURRENT_USER_KEY, null);

    if (!savedUser || !savedUser.email) {
      return null;
    }

    return savedUser;
  });

  // Register a new user
  const register = (details) => {
    const name = details.name?.trim();
    const email = details.email?.trim().toLowerCase();
    const password = details.password;

    if (!name || !email || !password) {
      throw new Error("Please fill in all required fields.");
    }

    if (password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    const existingUser = accounts.find(
      (account) => account.email.toLowerCase() === email
    );

    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    const newAccount = {
      name,
      email,
      password,
      bio: "",
    };

    const updatedAccounts = [...accounts, newAccount];

    const safeUser = {
      name: newAccount.name,
      email: newAccount.email,
      bio: newAccount.bio,
    };

    // Save accounts and logged-in user
    saveData(USERS_KEY, updatedAccounts);
    saveData(CURRENT_USER_KEY, safeUser);

    setAccounts(updatedAccounts);
    setUser(safeUser);

    return safeUser;
  };

  // Login an existing user
  const login = ({ name, email, password }) => {
    const identifier = (email || name || "")
      .trim()
      .toLowerCase();

    if (!identifier || !password) {
      throw new Error("Please enter your username/email and password.");
    }

    const account = accounts.find((item) => {
      const matchesEmail = item.email.toLowerCase() === identifier;
      const matchesName = item.name.toLowerCase() === identifier;

      return (matchesEmail || matchesName) &&
        item.password === password;
    });

    if (!account) {
      throw new Error("Invalid username/email or password.");
    }

    const safeUser = {
      name: account.name,
      email: account.email,
      bio: account.bio || "",
    };

    // Remember login after refresh
    saveData(CURRENT_USER_KEY, safeUser);

    setUser(safeUser);

    return safeUser;
  };

  // Update user profile
  const updateProfile = (updates) => {
    if (!user) {
      throw new Error("Please log in first.");
    }

    const updatedName = updates.name?.trim();
    const updatedEmail = updates.email?.trim().toLowerCase();

    if (!updatedName || !updatedEmail) {
      throw new Error("Name and email are required.");
    }

    // Check whether another account already uses this email
    const emailExists = accounts.some(
      (account) =>
        account.email.toLowerCase() === updatedEmail &&
        account.email.toLowerCase() !== user.email.toLowerCase()
    );

    if (emailExists) {
      throw new Error("This email is already registered.");
    }

    const updatedUser = {
      ...user,
      ...updates,
      name: updatedName,
      email: updatedEmail,
      bio: updates.bio?.trim() ?? user.bio,
    };

    const updatedAccounts = accounts.map((account) =>
      account.email.toLowerCase() === user.email.toLowerCase()
        ? {
            ...account,
            ...updatedUser,
          }
        : account
    );

    // Save updated profile
    saveData(USERS_KEY, updatedAccounts);
    saveData(CURRENT_USER_KEY, updatedUser);

    setAccounts(updatedAccounts);
    setUser(updatedUser);

    return updatedUser;
  };

  // Logout current user
  const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, accounts]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
