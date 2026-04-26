import {
  Avatar,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
import React, { useRef, useState, useEffect } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaImage } from "react-icons/fa";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

export default function PostCeartion({ editPost = null, onEditDone }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isUploaded, setisUploaded] = useState(false);
  const [bodyText, setBodyText] = useState("");

  const query = useQueryClient();
  const Inputimage = useRef(null);

  const isEditMode = Boolean(editPost);

  useEffect(() => {
    if (editPost) {
      onOpen();
    }
  }, [editPost]);

  useEffect(() => {
    if (isOpen && editPost) {
      setBodyText(editPost?.body ?? "");
      setisUploaded(editPost?.image ?? false);
    }
    if (!isOpen) {
      setBodyText("");
      setisUploaded(false);
    }
  }, [isOpen, editPost]);

  function preparpost() {
    const formData = new FormData();
    if (bodyText) {
      formData.append("body", bodyText);
    }
    if (Inputimage.current?.files[0]) {
      formData.append("image", Inputimage.current.files[0]);
    }
    return formData;
  }


  function createPost() {
    return axios.post("https://route-posts.routemisr.com/posts", preparpost(), {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }

  const { mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      setisUploaded(null);
      query.invalidateQueries({ queryKey: ["getAllposte"] });
      toast.success("Post Created Successfuiiy 👍", {
        closeOnClick: true,
        autoClose: 2000,
      });
      setisUploaded(null);
    },
    onError: () => {
      toast.error("Can`t Creat Post right now......!!", {
        closeOnClick: true,
        autoClose: 2000,
      });
    },
  });


  function updatePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${editPost?._id}`,
      preparpost(),
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: mutateUpdate, isPending: isUpdating } = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllposte"] });
      toast.success("Post Updated Successfully ✏️", {
        closeOnClick: true,
        autoClose: 2000,
      });
      onEditDone?.();
    },
    onError: () => {
      toast.error("Can't Update Post right now......!!", {
        closeOnClick: true,
        autoClose: 2000,
      });
    },
  });


  function handelImagePreviwe(e) {
    const path = URL.createObjectURL(e.target.files[0]);
    setisUploaded(path);
  }

  function handelRemovImage() {
    setisUploaded(false);
    if (Inputimage.current) Inputimage.current.value = "";
  }


  return (
    <>
      {!isEditMode && (
        <div className="max-w-125 mx-auto mb-6 bg-slate-400 rounded-sm p-2">
          <div className="flex gap-2">
            <Avatar
              isBordered
              size="md"
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
            />
            <input
              onClick={onOpen}
              type="text"
              className="w-full bg-slate-300 rounded-sm text-center"
              placeholder="What`s in Your Mind ...!"
              readOnly
            />
          </div>
        </div>
      )}

      <div className="model">
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  {isEditMode ? "Edit Your Post ✏️" : "Creat Yor Post"}
                </ModalHeader>

                <ModalBody>
                  <textarea
                    value={bodyText}
                    onChange={(e) => setBodyText(e.target.value)}
                    className="w-full bg-slate-300 rounded-sm p-2"
                    placeholder="Creat Post"
                  ></textarea>

                  {isUploaded && (
                    <div className="relative">
                      <img
                        alt="Card background"
                        className="object-cover rounded-xl"
                        src={isUploaded}
                      />
                      <IoIosCloseCircleOutline
                        onClick={handelRemovImage}
                        className="absolute top-2.5 end-2.5 text-white cursor-pointer size-7 bg-slate-900"
                      />
                    </div>
                  )}
                </ModalBody>

                <ModalFooter className="flex items-center">
                  <label>
                    <FaImage className="size-8 cursor-pointer" />
                    <input
                      ref={Inputimage}
                      type="file"
                      hidden
                      onChange={handelImagePreviwe}
                    />
                  </label>

                  <Button
                    color="danger"
                    variant="light"
                    onPress={() => {
                      onClose();
                      onEditDone?.();
                    }}
                  >
                    Close
                  </Button>

                  <Button
                    color="primary"
                    isLoading={isUpdating}
                    onClick={() => {
                      isEditMode ? mutateUpdate() : mutate();
                      onClose();
                    }}
                  >
                    {isEditMode ? "Update" : "Creat"}
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </>
  );
}