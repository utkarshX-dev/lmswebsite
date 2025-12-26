import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import axios from "axios";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";


function ForgetPassword() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOTP = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        serverUrl + "/auth/verifyotp",
        { email, otp },
        { withCredentials: true }
      );
      setStep(3);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const sendOTP = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        serverUrl + "/auth/sendotp",
        { email },
        { withCredentials: true }
      );
      setStep(2);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    setLoading(true);
    try {
      if (newPassword !== conPassword) {
        setLoading(false);
        return toast.error(
          "Retype your new password in confirm password correctly."
        );
      }

      const res = await axios.post(
        serverUrl + "/auth/resetpassword",
        { email, password: newPassword },
        { withCredentials: true }
      );

      toast.success(res.data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4">
      {step === 1 && (
        <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Forgot Password
          </h2>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <label className="block text-sm font-medium text-gray-700">
              Enter your Email address
            </label>
            <input
              type="email"
              className="mt-1 w-full px-4 py-2 border rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              className="w-full bg-black text-white py-2 rounded-md"
              onClick={sendOTP}
              disabled={loading}
            >
              {!loading ? "Send OTP" : <ClipLoader size={24} color="white" />}
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Enter OTP
          </h2>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="number"
              className="w-full px-4 py-2 border rounded-md"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />

            <button
              className="w-full bg-black text-white py-2 rounded-md"
              onClick={verifyOTP}
              disabled={loading}
            >
              {!loading ? "Verify OTP" : <ClipLoader size={24} color="white" />}
            </button>
          </form>
        </div>
      )}

      {step === 3 && (
        <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
            Reset Password
          </h2>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="password"
              placeholder="New Password"
              className="w-full px-4 py-2 border rounded-md"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border rounded-md"
              value={conPassword}
              onChange={(e) => setConPassword(e.target.value)}
              required
            />

            <button
              className="w-full bg-black text-white py-2 rounded-md"
              onClick={resetPassword}
              disabled={loading}
            >
              {!loading ? "Reset your password" : <ClipLoader size={24} color="white" />}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default ForgetPassword;
