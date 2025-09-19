import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useLogin } from "../lib/auth";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { mutateAsync: loginUser } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    try {
      const userData = await loginUser(formData);
      // try common response shapes to extract token and user
      const token =
        userData?.data?.token || userData?.token || userData?.accessToken;
      const returnedUser = userData?.data?.user || userData?.user || userData;
      if (token) {
        localStorage.setItem("token", token);
      }
      dispatch(setUser(returnedUser));
      toast.success("Login successful!");
      navigate("/course");
    } catch (error) {
      toast.error("Login failed!");
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="items-center justify-center flex mt-24">
      <div className=" border-4 rounded-2xl p-5 items-center justify-center w-auto h-auto bg-cyan-900">
        <h1 className="text-white text-2xl font-bold">Login</h1>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text text-white">Email</span>
            </label>
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              placeholder="Email"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            />
          </div>
          {/* Password */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text text-white">Password</span>
            </label>
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="Password"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full max-w-xs mt-4"
          >
            {isSubmitting ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="mt-4">
          <span className="text-white">Don't have an account?</span>
          <button className="btn btn-link">
            <Link to="/signup">Sign Up</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
