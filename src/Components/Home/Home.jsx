import React, { useState } from "react";
import axios from "axios";
import PostCard from "../../PostCard/PostCard";
import Loader from "../Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import PostCeartion from "../Postcreation/PostCeartion";

export default function Home() {
  const [postToEdit, setPostToEdit] = useState(null);

  function getAllpost() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getAllposte"],
    queryFn: getAllpost,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <h1>{error.message}</h1>;
  }

  return (
    <>
      <PostCeartion
        editPost={postToEdit}
        onEditDone={() => setPostToEdit(null)}
      />

      {data?.data.data.posts?.map((post) => (
        <PostCard key={post._id} post={post} onEdit={(p) => setPostToEdit(p)} />
      ))}
    </>
  );
}