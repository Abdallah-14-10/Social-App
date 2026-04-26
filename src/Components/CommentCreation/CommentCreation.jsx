import { Input } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { FaCommentAlt } from "react-icons/fa";
import { FaFileImage } from "react-icons/fa";
import { LuLoaderCircle } from "react-icons/lu";
import { toast } from "react-toastify";



export default function CommentCreation({ postId , queryKey}) {
  const form = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
  });

  const query = useQueryClient();

  const { register, handleSubmit, reset } = form;

  function CreateComment(data) {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${data.postId}/comments`,
      data.formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: CreateComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: queryKey });
      reset();
      toast.success("Comment Created Successfuiiy 👍");
    },
    onError: () =>{
      toast.error("Can`t Creat Comment......!!")
    }
  });

  function handleCreatComment(values) {
    if (!values.body && !values.image?.[0]) return;

    const formData = new FormData();

    if (values.body) {
      formData.append("content", values.body);
    }

    if (values.image?.[0]) {
      formData.append("image", values.image[0]);
    }

    mutate({ postId, formData });
  }

  return (
    <div className="w-[90%] mx-auto my-2">
      <form onSubmit={handleSubmit(handleCreatComment)}>
        <Input
          {...register("body")}
          placeholder="Enter Your Comment Here...."
          endContent={
            <button
              type="submit"
              disabled={isPending}
              className="bg-blue-600 disabled:bg-slate-900 disabled:cursor-not-allowed text-white cursor-pointer p-2 rounded-sm flex justify-center items-center"
            >
              {isPending ? (
                <LuLoaderCircle className="animate-spin" />
              ) : (
                <FaCommentAlt />
              )}
            </button>
          }
          type="text"
        />

        <label htmlFor="test">
          <div className="bg-blue-500 cursor-pointer p-2 my-2 w-full rounded-sm flex justify-center text-white">
            <FaFileImage />
          </div>
        </label>

        <input {...register("image")} type="file" id="test" hidden />
      </form>
    </div>
  );
}
