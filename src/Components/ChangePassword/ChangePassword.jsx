import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { LuLoaderCircle } from "react-icons/lu";
import { FaKey } from "react-icons/fa";
import { AuthContext } from "../../Context/AuthContext";

export default function ChangePassword() {
  const navigate = useNavigate();

  const { setuserTokenn } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();


  function changePassword(data) {
    return axios.patch(
      "https://route-posts.routemisr.com/users/change-password",
      data,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password Changed Successfully 🔑", {
        closeOnClick: true,
        autoClose: 2000,
      });
      localStorage.removeItem("userToken");
      setuserTokenn(null);
      navigate("/login");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message ?? "Can't Change Password right now!",
        { closeOnClick: true, autoClose: 2000 },
      );
    },
  });

  function onSubmit(values) {
    mutate({
      password: values.currentPassword,
      newPassword: values.newPassword,
    });
  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-md p-10 w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-3 rounded-full">
            <FaKey className="text-blue-500 text-xl" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Change Password</h2>
            <p className="text-gray-500 text-sm">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <label className="font-semibold text-sm">Current password</label>
            <input
              {...register("currentPassword", {
                required: "Current password is required",
              })}
              type="password"
              placeholder="Enter current password"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.currentPassword && (
              <p className="text-red-500 text-xs">
                {errors.currentPassword.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-semibold text-sm">New password</label>
            <input
              {...register("newPassword", {
                required: "New password is required",
                minLength: {
                  value: 8,
                  message: "At least 8 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
                  message:
                    "At least 8 characters with uppercase, lowercase, number, and special character.",
                },
              })}
              type="password"
              placeholder="Enter new password"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.newPassword ? (
              <p className="text-red-500 text-xs">
                {errors.newPassword.message}
              </p>
            ) : (
              <p className="text-gray-400 text-xs">
                At least 8 characters with uppercase, lowercase, number, and
                special character.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-semibold text-sm">
              Confirm new password
            </label>
            <input
              {...register("confirmPassword", {
                required: "Please confirm your new password",
                validate: (val) =>
                  val === watch("newPassword") || "Passwords do not match",
              })}
              type="password"
              placeholder="Re-enter new password"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="bg-blue-400 hover:bg-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex justify-center items-center gap-2"
          >
            {isPending ? (
              <LuLoaderCircle className="animate-spin" />
            ) : (
              "Update password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}