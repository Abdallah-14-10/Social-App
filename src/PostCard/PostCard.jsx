import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";
import Comment from "../Components/Comment/Comment";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import CommentCreation from "./../Components/CommentCreation/CommentCreation";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaPen } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const PLASHOLDER_IMAGE =
  "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function PostCard({ post, isPostDetails = false, onEdit }) {
  const { body, image, user, topComment, createdAt, _id } = post;
  const { name, photo } = user;
  const { userId: logedUserId } = useContext(AuthContext);
  const userId = user._id;

  const navigate = useNavigate();

  function getallapost() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${_id}/comments`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data } = useQuery({
    queryKey: ["getpostcomments", _id],
    queryFn: getallapost,
    enabled: isPostDetails,
  });

  if (!image && !body) return null;

  function deleteMyPost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }

  const qyer = useQueryClient();

  const { isPending, mutate } = useMutation({
    mutationFn: deleteMyPost,
    onSuccess: () => {
      toast.success("Post Delete Successfuly");
      qyer.invalidateQueries({ queryKey: ["getAllposte"] });
      navigate("/");
    },
    onError: () => {
      toast.error("Can`t Delete This Post Now......!!");
    },
  });

  return (
    <Card className="max-w-125 mx-auto mb-6">
      <CardHeader className="flex justify-between gap-3">
        <div className="flex gep-3">
          <img
            alt="user avatar"
            height={40}
            width={40}
            src={photo}
            onError={(e) => {
              e.target.src = PLASHOLDER_IMAGE;
            }}
          />
          <div className="flex flex-col">
            <p className="text-md">{name}</p>
            <p className="text-small text-default-500">{createdAt}</p>
          </div>
        </div>

        {logedUserId === userId && (
          <Dropdown>
            <DropdownTrigger>
              <BsThreeDotsVertical className="cursor-pointer" />
            </DropdownTrigger>

            <DropdownMenu aria-label="Post Actions">
              <DropdownItem
                key="edit"
                textValue="Edit"
                onClick={() => onEdit(post)}
              >
                <div className="flex items-center justify-between w-full">
                  Edit <FaPen />
                </div>
              </DropdownItem>

              <DropdownItem
                key="delete"
                textValue="Delete"
                onClick={() => mutate()}
                className="text-danger"
                color="danger"
              >
                <div className="flex items-center justify-between w-full">
                  Delete <FaTrash />
                </div>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </CardHeader>

      <Divider />
      <CardBody>
        {body && <p>{body}</p>}
        {image && <img src={image} alt={body} />}
      </CardBody>
      <Divider />

      <CardFooter>
        <div className="w-full flex justify-between">
          <div className="cursor-pointer">👍 Like</div>
          <div className="cursor-pointer">
            <Link to={`/postdetails/${_id}`}>💬 Comment</Link>
          </div>
          <div className="cursor-pointer">🔀 Share</div>
        </div>
      </CardFooter>

      <CommentCreation
        postId={_id}
        queryKey={isPostDetails ? ["getpostcomments"] : ["getAllposte"]}
      />

      {isPostDetails === false && topComment && (
        <Comment comment={topComment} postId={_id} />
      )}
      {isPostDetails &&
        data?.data.data.comments?.map((currentComment) => (
          <Comment key={currentComment._id} comment={currentComment} postId={_id} />
        ))}
    </Card>
  );
}