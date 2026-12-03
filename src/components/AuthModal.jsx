import { useState } from "react";
import { useStore } from "react-redux";
import { Eye, EyeOff, LogOut } from "lucide-react";
import Modal from "./Modal";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  signup,
  login,
  logout,
  clearAuthError,
  selectCurrentUser,
  selectAuthError,
} from "../features/auth/authSlice";
import { showToast } from "../features/toast/toastSlice";

const emptyForm = { name: "", email: "", password: "", confirmPassword: "" };
const inputClass =
  "w-full rounded-lg border border-[#e5e2eb] bg-[#fdfcff] px-4 py-2.5 text-sm text-[#25252c] outline-none transition placeholder:text-[#a19ba8] focus:border-[#7349b5] focus:ring-2 focus:ring-[#7349b5]/20";

// Label + input + error ek jagah (component ke BAHAR define, warna har key press par dobara ban kar focus kho jata hai)
const Field = ({ label, error, children }) => (
  <div>
    <label className="mb-1.5 block text-xs font-semibold text-[#25252c]">
      {label}
    </label>
    {children}
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
  </div>
);

const AuthModal = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const store = useStore(); // submit ke foran baad store ka result check karne ke liye
  const currentUser = useAppSelector(selectCurrentUser);
  const authError = useAppSelector(selectAuthError);

  const [mode, setMode] = useState("login"); // "login" ya "signup"
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const resetForm = () => {
    setForm(emptyForm);
    setFieldErrors({});
    setShowPassword(false);
    dispatch(clearAuthError());
  };

  const handleClose = () => {
    resetForm();
    setMode("login");
    onClose();
  };

  const switchMode = (newMode) => {
    resetForm();
    setMode(newMode);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  // Form ki checking. Khali object wapas aaye => sab theek hai
  const validate = () => {
    const errors = {};
    if (mode === "signup" && form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 letters).";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    if (mode === "signup" && form.confirmPassword !== form.password) {
      errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // page reload na ho

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return; // pehle ghaltiyan theek karo

    if (mode === "login") {
      dispatch(login({ email: form.email, password: form.password }));
    } else {
      dispatch(
        signup({ name: form.name, email: form.email, password: form.password }),
      );
    }

    // Reducer ne error rakha (jaise "email already exists")? to popup khula rakho
    const { error, currentUser: loggedInUser } = store.getState().auth;
    if (error || !loggedInUser) return;

    dispatch(
      showToast(
        mode === "login"
          ? `Welcome back, ${loggedInUser.name}!`
          : `Account created. Welcome, ${loggedInUser.name}!`,
      ),
    );
    handleClose();
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(showToast("You have been logged out"));
    handleClose();
  };

  const modalNote =
    "Demo only: accounts are saved in this browser, not on a server.";

  // ---------- Login ho chuka hai: account ka view ----------
  if (currentUser) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="My account"
        maxWidth="max-w-md"
        note={modalNote}
      >
        <div className="my-auto flex flex-col items-center py-8 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7349b5] text-2xl font-bold text-white">
            {currentUser.name.charAt(0).toUpperCase()}
          </span>
          <h3 className="mt-4 text-lg font-bold text-[#1D1B20]">
            {currentUser.name}
          </h3>
          <p className="text-sm text-[#7D7787]">{currentUser.email}</p>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#e5e2eb] px-5 py-2.5 text-xs font-semibold text-[#25252c] hover:bg-[#f5f3f8]"
          >
            <LogOut size={15} />
            Log out
          </button>
        </div>
      </Modal>
    );
  }

  // ---------- Login / Sign up form ----------
  const isLogin = mode === "login";

  const tabClass = (active) =>
    `flex-1 cursor-pointer border-b-2 pb-3 text-sm font-semibold transition ${
      active
        ? "border-[#7349b5] text-[#7349b5]"
        : "border-transparent text-[#8a8394] hover:text-[#25252c]"
    }`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isLogin ? "Welcome back" : "Create your account"}
      maxWidth="max-w-md"
      note={modalNote}
    >
      {/* Tabs */}
      <div className="mt-2 flex border-b border-[#ece8f2]">
        <button
          type="button"
          onClick={() => switchMode("login")}
          className={tabClass(isLogin)}
        >
          Log in
        </button>
        <button
          type="button"
          onClick={() => switchMode("signup")}
          className={tabClass(!isLogin)}
        >
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {!isLogin && (
          <Field label="Full name" error={fieldErrors.name}>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
            />
          </Field>
        )}

        <Field label="Email" error={fieldErrors.email}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </Field>

        <Field label="Password" error={fieldErrors.password}>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              autoComplete={isLogin ? "current-password" : "new-password"}
              placeholder="At least 6 characters"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#8a8394] hover:text-[#25252c]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </Field>

        {!isLogin && (
          <Field label="Confirm password" error={fieldErrors.confirmPassword}>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              className={inputClass}
            />
          </Field>
        )}

        {/* Reducer ka error (email already exists / galat password) */}
        {authError && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
          >
            {authError}
          </p>
        )}

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-[#7349b5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5f3a98]"
        >
          {isLogin ? "Log in" : "Create account"}
        </button>

        <p className="text-center text-xs text-[#77717e]">
          {isLogin ? "New here? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => switchMode(isLogin ? "signup" : "login")}
            className="cursor-pointer font-semibold text-[#7349b5] hover:underline"
          >
            {isLogin ? "Create an account" : "Log in"}
          </button>
        </p>
      </form>
    </Modal>
  );
};

export default AuthModal;