import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import EmailIcon from "@mui/icons-material/Email";
import toast from "react-hot-toast";
import { loginUser } from "../../../api/login";
import { setToken, setUser } from "../../../utils/Storage";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    if (!username || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await loginUser({
        username: username.trim(),
        password: password.trim(),
      });

      const data = res?.data;

      if (data?.token) {
        setToken(data.token);
        setUser(data.user || {});
        localStorage.setItem("role", data.user.role);

        toast.success("Login Successful 🎉");

        const role = data.user?.role;

        if (role === "superadmin" || role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/employee/dashboard");
        }

      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };



  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-page">
      <div className="login-right">
        <div className="login-card">
          <h2>Welcome to Red Cloud</h2>
          <p className="subtitle">Login to your account</p>

          <div className="input-box">
            <EmailIcon className="icon" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />

          </div>

          <div className="input-box">
            <LockIcon className="icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </span>
          </div>

          <div className="forgot" onClick={() => navigate("/forget")}>
            Forgot Password?
          </div>

          <button
            className="login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="register-text">
            New Employee?{" "}
            <span onClick={() => navigate("/register")}>Register Here</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
