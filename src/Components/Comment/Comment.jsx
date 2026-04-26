import {
  CardFooter,
  CardHeader,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaPen } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";


const PLASHOLDER_IMAGE =
  "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";

export default function Comment({ comment, postId }) {
  const { _id, commentCreator, createdAt, content, image } = comment;
  const { userId: logedUserId } = useContext(AuthContext);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [editText, setEditText] = useState("");

  const query = useQueryClient();


  function deleteComment() {
    return axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${_id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: mutateDelete } = useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getpostcomments"] });
      toast.success("Comment Deleted Successfully 🗑️", {
        closeOnClick: true,
        autoClose: 2000,
      });
    },
    onError: () => {
      toast.error("Can't Delete Comment right now......!!", {
        closeOnClick: true,
        autoClose: 2000,
      });
    },
  });


  function updateComment() {
    const formData = new FormData();
    if (editText) formData.append("content", editText);
    return axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/comments/${_id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: mutateUpdate, isPending: isUpdating } = useMutation({
    mutationFn: updateComment,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getpostcomments"] });
      toast.success("Comment Updated Successfully ✏️", {
        closeOnClick: true,
        autoClose: 2000,
      });
      onOpenChange(false);
    },
    onError: () => {
      toast.error("Can't Update Comment right now......!!", {
        closeOnClick: true,
        autoClose: 2000,
      });
    },
  });


  return (
    <>
      <CardFooter>
        <CardHeader className="flex justify-between gap-3">
          <div className="flex gap-3">
            <img
              alt="heroui logo"
              height={40}
              width={40}
              src={commentCreator.photo}
              onError={(e) => {
                e.target.src = PLASHOLDER_IMAGE;
              }}
            />
            <div className="flex flex-col">
              <p className="text-md">{commentCreator.name}</p>
              <p className="text-small text-default-500">{createdAt}</p>
              {content && <p>{content}</p>}
              {image && <img src={image} alt="comment" />}
            </div>
          </div>

          {logedUserId === commentCreator._id && (
            <Dropdown>
              <DropdownTrigger>
                <BsThreeDotsVertical className="cursor-pointer" />
              </DropdownTrigger>

              <DropdownMenu aria-label="Comment Actions">
                <DropdownItem
                  key="edit"
                  textValue="Edit"
                  onClick={() => {
                    setEditText(content ?? "");
                    onOpen();
                  }}
                >
                  <div className="flex items-center justify-between w-full">
                    Edit <FaPen />
                  </div>
                </DropdownItem>

                <DropdownItem
                  key="delete"
                  textValue="Delete"
                  onClick={() => mutateDelete()}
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
      </CardFooter>

      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Edit Your Comment ✏️</ModalHeader>
              <ModalBody>
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-full bg-slate-300 rounded-sm p-2"
                  placeholder="Edit Comment"
                  rows={3}
                />
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button
                  color="primary"
                  isLoading={isUpdating}
                  onClick={() => mutateUpdate()}
                >
                  Update
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}