import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as zod from "zod"; 



const schema = zod
  .object(
    {
      name: zod
        .string()
        .nonempty("name is required")
        .min(3, "min lenght is 3 chars")
        .max(10, "max lenght is 10 chars"),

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

      rePassword: zod.string().nonempty("password is required"),

      // dateOfBirth: zod.coerce.date().refine((dateValue) => {
      //   const userDate = dateValue.getFullYear();
      //   const currentDate = new Date();

      //   return userDate - currentDate >= 10;

      //   // if (userDate - currentDate >= 10) {
      //   //   return true;
      //   // } else {
      //   //   return false;
      //   // }
      // }, "invalid date ...."),

      dateOfBirth: zod.coerce.date().refine((dateValue) => {
        const userDate = dateValue.getFullYear();
        const currentDate = new Date().getFullYear();

        return currentDate - userDate >= 10;
      }),

      gender: zod.enum(["male", "female"]),
    },"invalid date ....",)

  .refine(
    (object) => {
      if (object.password === object.rePassword) {
        return true;
      } else {
        return false;
      }
    },
    {
      message: "password & confirmation password not matched !",
      path: ["rePassword"],
    },
  );



export default function Register() {

  const navigate = useNavigate()
  const [apiError, setapiError] = useState(null)
  const [Loading, setLoading] = useState(false)

  const form = useForm({
    defaultValue: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },

    mode: "onChange",

    resolver: zodResolver(schema),
  });

  const {register , handleSubmit , formState} = form;  

  function handlRegister (values){
    setLoading(true)
    console.log(values);

    axios
      .post("https://route-posts.routemisr.com/users/signup", values)
      .then((res) => {
        if (res.data.message == "account created") {
          navigate("/login");
        }
      })
      .catch((err) => {
        setapiError(err.response.data.message);
      })
      .finally(() => {
        setLoading(false);
      })
  }

  return (
    <>
      <div className="text-center">
        <h1 className="text-5xl font-bold text-cyan-500">Register Now</h1>

        {apiError && (
          <p className="bg-red-600 text-white font-bold p-2 m-5 w-[400px] mx-auto rounded-sm">
            {apiError}
          </p>
        )}

        <form
          onSubmit={handleSubmit(handlRegister)}
          className="max-w-md mx-auto my-16"
        >
          <div className="relative z-0 w-full mb-5 group">
            <input
              {...register("name")}
              type="text"
              name="name"
              id="name"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="name"
              className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your Name
            </label>

            {formState.errors.name && formState.touchedFields.name && (
              <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                {formState.errors.name?.message}
              </p>
            )}
          </div>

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

          <div className="relative z-0 w-full mb-5 group">
            <input
              {...register("rePassword")}
              type="password"
              name="rePassword"
              id="rePassword"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="rePassword"
              className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your rePassword
            </label>
            {formState.errors.rePassword && formState.errors.rePassword && (
              <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                {formState.errors.rePassword?.message}
              </p>
            )}
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <input
              {...register("dateOfBirth")}
              type="date"
              name="dateOfBirth"
              id="date"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
            />
            <label
              htmlFor="date"
              className="absolute start-[5px] top-[5px] text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Enter Your dateOfBirth
            </label>
            {formState.errors.dateOfBirth &&
              formState.touchedFields.dateOfBirth && (
                <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                  {formState.errors.dateOfBirth?.message}
                </p>
              )}
          </div>

          <div className="flex gap-4">
            <div className="flex items-center mb-4">
              <input
                {...register("gender")}
                id="male"
                type="radio"
                name="gender"
                defaultValue="male"
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
                defaultChecked
              />
              <label
                htmlFor="male"
                className="select-none ms-2 text-sm font-medium text-heading"
              >
                Male
              </label>
            </div>

            <div className="flex items-center mb-4">
              <input
                {...register("gender")}
                id="female"
                type="radio"
                name="gender"
                defaultValue="female"
                className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
                defaultChecked
              />
              <label
                htmlFor="female"
                className="select-none ms-2 text-sm font-medium text-heading"
              >
                FeMale
              </label>
            </div>

            {formState.errors.gender && formState.touchedFields.gender && (
              <p className="bg-slate-300 text-red-600 p-1 m-2 rounded-sm font-bold">
                {formState.errors.gender?.message}
              </p>
            )}
          </div>

          <button
            disabled={Loading}
            type="submit"
            className="disabled:bg-slate-900 disabled:cursor-not-allowed disabled:text-slate-300 text-white bg-blue-900 w-full hover:bg-blue-950 cursor-pointer rounded-lg box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
          >
            {Loading ? "Loading....." : "Register"}
          </button>
        </form>
      </div>
    </>
  );
}
