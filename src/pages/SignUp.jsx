import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { useRegister } from '../lib/auth.jsx';
import toast from 'react-hot-toast';

const SignUp = () => {
  const { mutateAsync: registerUser } = useRegister();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      role: "USER",
      username: "",
    },
  });

  const onSubmit = async (formData) => {
    try {
      await registerUser(formData);
      toast.success("Registration successful!");
    } catch (error) {
      toast.error("Registration failed!");
      console.error("Registration failed:", error);
    }
  };

  return (
    <>
      <div className="items-center justify-center flex mt-24">
        <div className=" border-4 rounded-2xl p-5 items-center justify-center w-auto h-auto bg-cyan-900">
        <h1 className="text-white text-2xl font-bold">Sign Up</h1>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Username */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text text-white">Username</span>
            </label>
            <input
              {...register("username", {
                required: "Username is required",
                pattern: {
                  value: /^[a-z]+$/,
                  message: "Username must be lowercase letters only",
                },
              })}
              type="text"
              placeholder="username"
              autoComplete="username"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            />
            {errors.username && (
              <span className="text-red-400 text-sm mt-1">{errors.username.message}</span>
            )}
          </div>
          {/* Role */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text text-white">Role</span>
            </label>
            <select
              {...register("role", { required: "Role is required" })}
              name="role"
              autoComplete="role"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            >
              <option value="USER">User</option>
              <option value="ADMIN">Teacher</option>
            </select>
            {errors.role && (
              <span className="text-red-400 text-sm mt-1">{errors.role.message}</span>
            )}
          </div>
          {/* Email */}
          <div className="form-control w-full max-w-xs">
            <label className="label">
              <span className="label-text text-white">Email</span>
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                  message: "Email must be a valid email address",
                },
              })}
              type="email"
              placeholder="Email"
              autoComplete="email"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            />
            {errors.email && (
              <span className="text-red-400 text-sm mt-1">{errors.email.message}</span>
            )}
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
              autoComplete="current-password"
              className="input input-bordered w-full max-w-xs bg-cyan-800 text-black"
            />
            {errors.password && (
              <span className="text-red-400 text-sm mt-1">{errors.password.message}</span>
            )}
          </div>
          <button
    type="submit"
    className="btn btn-primary w-full max-w-xs mt-4"
    disabled={isSubmitting}
  >
    {isSubmitting ? "Signing up..." : "Sign Up"}
  </button>
        </form>
        
        <div className="mt-4">
          <span className="text-white">Already have an account?</span>
          <button className="btn btn-link">
            <Link to="/login">Login</Link>
          </button>
        </div>
      </div>
      </div>
    </>
  );
};

export default SignUp