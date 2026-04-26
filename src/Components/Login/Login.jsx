import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as zod from "zod";
import { AuthContext } from './../../Context/AuthContext';


const schema = zod.object({
  email: zod
    .email("invaild email")
    .regex(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "not match with pattern",
    )
    .nonempty("email is required"),

  password: zod
    .string()
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "password should contains at least 1 spical chars 1 number",
    )
    .nonempty("password is required"),
});

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setapiError] = useState(null);
  const [Loading, setLoading] = useState(false);
  const { userTokenn, setuserTokenn } = useContext(AuthContext);

  const form = useForm({
    defaultValue: {
      email: "",
      password: "",
    },

    mode: "onChange",

    resolver: zodResolver(schema),
  });

  const { register, handleSubmit, formState } = form;

  function handlRegister(values) {
    setLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signin", values)
      .then((res) => {
        if (res.data.message === "signed in successfully") {
          navigate("/home");
          localStorage.setItem("userToken", res.data.data.token);
          setuserTokenn(res.data.data.token);
        }
      })
      .catch((err) => {
        setapiError(err.response.data.message);
        
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <>
    

      <div className="text-center">
        <h1 className="text-5xl font-bold text-cyan-500">Login Now</h1>

        {apiError && (
          <p className="bg-red-600 text-white font-bold p-2 m-5 w-100 mx-auto rounded-sm">
            {apiError}
          </p>
        )}

        <form
          onSubmit={handleSubmit(handlRegister)}
          className="max-w-md mx-auto my-16"
        >
          <div className="relative z-0 w-full mb-5 group">
            <input
              {...register("email")}
              type="email"
              name="email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="email"
              className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your Email
            </label>
            {formState.errors.email && formState.touchedFields.email && (
              <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                {formState.errors.email?.message}
              </p>
            )}
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <input
              {...register("password")}
              type="password"
              name="password"
              id="password"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="password"
              className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your Password
            </label>
            {formState.errors.password && formState.touchedFields.password && (
              <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                {formState.errors.password?.message}
              </p>
            )}
          </div>

          <button
            disabled={Loading}
            type="submit"
            className="disabled:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-300 text-white bg-blue-900 w-full hover:bg-blue-950 cursor-pointer rounded-lg box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            {Loading ? "Loading....." : "Login"}
          </button>
        </form>
      </div>
    </>
  );
}
