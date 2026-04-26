// import axios from "axios";
// import React from "react";
// import { useParams } from "react-router-dom";
// import Loader from "../Loader/Loader";
// import { useQuery } from "@tanstack/react-query";
// import PostCard from "../../PostCard/PostCard";

// export default function PostDetails() {
//   const { id } = useParams();

//   function GetAllComment() {
//     return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//       },
//     });
//   }

//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["getSinglPost", id],
//     queryFn: GetAllComment,
//   });

//   if (isLoading) {
//     return <Loader />;
//   }

//   if (isError) {
//     return <h1>{error.message}</h1>;
//   }

//   return (
//     <>
//       <PostCard post={data?.data.data.post} isPostDetails={true} />
//     </>
//   );
// }

import axios from "axios";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";
import { useQuery } from "@tanstack/react-query";
import PostCard from "../../PostCard/PostCard";
import PostCeartion from "../Postcreation/PostCeartion";

export default function PostDetails() {
  const { id } = useParams();

  const [postToEdit, setPostToEdit] = useState(null);

  function GetAllComment() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getSinglPost", id],
    queryFn: GetAllComment,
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

      <PostCard
        post={data?.data.data.post}
        isPostDetails={true}
        onEdit={(p) => setPostToEdit(p)}
      />
    </>
  );
}