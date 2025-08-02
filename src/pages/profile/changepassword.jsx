
import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { changePassword } from '../../services/changePassword.';

const ChangePassword = () => {
  const [oldPassword, setOld]      = useState("");
  const [newPassword, setNew]      = useState("");
  const [confirmPassword, setConf] = useState("");
  const [error, setError]          = useState("");
  const [success, setSuccess]      = useState("");

  
  const [showOld, setShowOld]   = useState(false);
  const [showNew, setShowNew]   = useState(false);
  const [showConf, setShowConf] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    try {
      const result = await changePassword({ oldPassword, newPassword, confirmPassword });
      setSuccess(result.message || "Password changed successfully");
      setOld(""); setNew(""); setConf("");
    } catch (err) {
      setError(err.message);
    }
  };

  const renderPasswordField = (type, value, onChange, placeholder, show, toggleShow) => (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 bg-[#DDDDDD] text-black rounded-sm focus:outline-none"
        required
      />
      {show
        ? <FiEyeOff
            size={20}
            onClick={() => toggleShow(v => !v)}
            className="absolute inset-y-0 right-3 my-auto cursor-pointer text-gray-600"
            role="button"
            aria-label="Hide password"
            tabIndex={0}
            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && toggleShow(v => !v)}
          />
        : <FiEye
            size={20}
            onClick={() => toggleShow(v => !v)}
            className="absolute inset-y-0 right-3 my-auto cursor-pointer text-gray-600"
            role="button"
            aria-label="Show password"
            tabIndex={0}
            onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && toggleShow(v => !v)}
          />
      }
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative font-inter">
      <div
      className="absolute inset-0 bg-cover bg-center filter brightness-50"
      style={{
        backgroundImage:
          "url('https://storage.googleapis.com/a1aa/image/6578d0ed-822d-4f40-014e-e4067f87fe7a.jpg')",
      }}
    />

      <form 
        onSubmit={handleSubmit}
        autoComplete="off"
        className="relative bg-[#1e1f25] border-t-2 border-[#c14a4a] p-8 w-80 sm:w-96 flex flex-col space-y-4  "
      >
        {error && <div className="text-red-400 text-sm text-center">{error}</div>}
        {success && <div className="text-green-400 text-sm text-center">{success}</div>}

        {renderPasswordField(
          "old",
          oldPassword,
          e => setOld(e.target.value),
          "Old password",
          showOld,
          setShowOld
        )}
        {renderPasswordField(
          "new",
          newPassword,
          e => setNew(e.target.value),
          "New password",
          showNew,
          setShowNew
        )}
        {renderPasswordField(
          "conf",
          confirmPassword,
          e => setConf(e.target.value),
          "Re-enter password",
          showConf,
          setShowConf
        )}

        <button
          type="submit"
          className="bg-[#c14a4a] text-black font-semibold text-xs uppercase py-3 rounded-sm tracking-wider hover:bg-[#a03f3f] transition-colors"
        >
          CHANGE PASSWORD
        </button>

        <a
          href="/forgot-password"
          className="text-[#c14a4a] text-center text-sm mt-2 hover:underline"
        >
          Forgot password?
        </a>
      </form>
    </div>
  );
};

export default ChangePassword;