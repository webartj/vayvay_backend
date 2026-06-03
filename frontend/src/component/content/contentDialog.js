'use client'

import Button from "@/extra/Button";
import ExInput from "@/extra/Input";
import Title from "@/extra/Title";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { closeDialog } from "@/store/dialogueSlice";
import "react-quill/dist/quill.snow.css";
import dynamic from "next/dynamic";
import { createContent, updateContent } from "@/store/contentSlice";
import { useDispatch } from "react-redux";
import { uploadImageNotification } from "@/store/adminSlice";
import { projectName } from "@/util/config";
import hashtagbanner from "@/assets/images/hashtagbanner.png";
import { Box, Modal, Typography } from "@mui/material";
import { setToast } from "@/util/toastServices";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  maxWidth: 800,
  maxHeight: "90vh",
  bgcolor: "background.paper",
  borderRadius: "5px",
  border: "1px solid #C9C9C9",
  boxShadow: 24,
  // p: "19px",
  overflowY: "auto",
};

const ContentDialog = () => {
  const { dialogueData, dialogue } = useSelector((state) => state.dialogue);
  const [addPostOpen, setAddPostOpen] = useState(false);

  const dispatch = useDispatch();
  const [value, setValue] = useState();
  const [name, setName] = useState();
  const [title, setTitle] = useState();
  const [imagePath, setImagePath] = useState();
  const [image, setImage] = useState();
  const [isNewImage, setIsNewImage] = useState(false);

  const [error, setError] = useState({
    name: "",
    title: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    setName(dialogueData?.name);
    setTitle(dialogueData?.title || "");
    setValue(dialogueData?.description);
    setImage(dialogueData?.icon);
    setImagePath(dialogueData?.icon);
    setIsNewImage(false);
  }, [dialogueData]);

  useEffect(() => {
    setAddPostOpen(dialogue);
  }, [dialogue]);

  const handleInputImage = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];

      if (file instanceof Blob) {
        if (imagePath && imagePath.startsWith("blob:")) {
          URL.revokeObjectURL(imagePath);
        }

        const imageUrl = URL.createObjectURL(file);

        setImage(file);
        setImagePath(imageUrl);
        setIsNewImage(true);
        setError((prev) => ({ ...prev, image: "" }));
      } else {
        console.error("Invalid file format.");
      }
    } else {
      console.error("No file selected.");
    }
  };

  const handleChange = (content) => {
    setValue(content);
    if (!content || content === "<p><br></p>") {
      return setError({
        ...error,
        description: `Description is required`,
      });
    } else {
      return setError({
        ...error,
        description: "",
      });
    }
  };

  const handleCloseDialog = () => {
    setAddPostOpen(false);
    dispatch(closeDialog());
    if (imagePath && imagePath.startsWith("blob:")) {
      URL.revokeObjectURL(imagePath);
    }
    setName("");
    setTitle("");
    setValue("");
    setImage(null);
    setImagePath("");
    setIsNewImage(false);
    setError({
      name: "",
      title: "",
      image: "",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();



    if (!name || !title || !value) {
      setError({
        ...error,
        name: !name ? "Name is required" : "",
        title: !title ? "Title is required" : "",
        description: !value ? "Description is required" : "",
      });
      return;
    }

    let finalImageURL = imagePath;

    if (isNewImage && image instanceof File) {

      const folderStructure = `${projectName}/admin/contentImage`;
      const formData = new FormData();
      formData.append("folderStructure", folderStructure);
      formData.append("keyName", `${image.name}`);
      formData.append("content", image);

      try {
        const uploadResponse = await dispatch(
          uploadImageNotification(formData)
        ).unwrap();

        finalImageURL = uploadResponse?.data?.url;

        if (!finalImageURL) {
          throw new Error("No image URL returned from upload");
        }

      } catch (err) {
        console.error("Image upload failed:", err);
        setError({
          ...error,
          image: "Image upload failed. Please try again.",
        });
        return;
      }
    } else if (!isNewImage && dialogueData?.icon) {
      finalImageURL = dialogueData.icon;
    }

    let payload = {};

    if (dialogueData) {
      if (name !== dialogueData.name) payload.name = name;
      if (title !== dialogueData.title) payload.title = title;
      if (value !== dialogueData.description) payload.description = value;
      if (isNewImage) {
        payload.icon = finalImageURL;
      }

      if (Object.keys(payload).length === 0) {
        setToast("info", "No changes made");
        handleCloseDialog();
        return;
      }
    } else {
      payload = {
        name,
        title,
        icon: finalImageURL,
        description: value,
      };
    }

    try {
      if (dialogueData) {
        await dispatch(updateContent({ id: dialogueData._id, data: payload })).unwrap();
      } else {
        await dispatch(createContent(payload)).unwrap();
      }
      handleCloseDialog();
    } catch (err) {
      console.error("Content submission failed:", err);
      setError({
        ...error,
        image: "Content submission failed. Please try again.",
      });
    }
  };

  return (
    <div>
      <Modal
        open={addPostOpen}
        onClose={handleCloseDialog}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="">
          <div className="model-header">
            <p className="m-0">
              {dialogueData ? "Update Content" : "Add Content"}
            </p>
          </div>

          <div className="model-body">
            <div className="row align-items-start formBody">
              <div className="col-12 col-md-6 col-lg-12">
                <ExInput
                  type={`text`}
                  id={`name`}
                  name={`name`}
                  value={name}
                  label={`Name`}
                  defaultValue={dialogueData && dialogueData?.name}
                  disabled={dialogueData?.name ? true : false}
                  placeholder={`Name`}
                  errorMessage={error?.name && error?.name}
                  onChange={(e) => {
                    const value = e.target.value;
                    setName(value);

                    const nameRegex = /^[a-zA-Z0-9_-]*$/;

                    if (!value) {
                      setError({
                        ...error,
                        name: `Name is required`,
                      });
                    } else if (!nameRegex.test(value)) {
                      setError({
                        ...error,
                        name: `Name must not contain spaces or special characters`,
                      });
                    } else {
                      setError({
                        ...error,
                        name: "",
                      });
                    }
                  }}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-12">
                <ExInput
                  type={`text`}
                  id={`title`}
                  name={`title`}
                  value={title}
                  label={`Title`}
                  defaultValue={dialogueData && dialogueData?.title}
                  placeholder={`Title`}
                  errorMessage={error?.title && error?.title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!e.target.value) {
                      return setError({
                        ...error,
                        title: `Title is required`,
                      });
                    } else {
                      return setError({
                        ...error,
                        title: "",
                      });
                    }
                  }}
                />
              </div>

              <div className="col-12 col-md-6 col-lg-12">
                <ExInput
                  type={"file"}
                  label={`Icon`}
                  accept={"image/png, image/jpeg , image/jpg"}
                  errorMessage={error?.image && error?.image}
                  onChange={handleInputImage}
                />
                {imagePath && (
                  <div className="mt-3">
                    <img
                      src={imagePath}
                      className="rounded mb-2"
                      alt={name ? `${name} icon` : "Preview image"}
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                        border: "1px solid #ddd",
                      }}
                      onError={(e) => {
                        console.error("Image load error for:", imagePath);
                        e.target.onerror = null;
                        e.target.src = hashtagbanner.src;
                      }}
                      onLoad={() => {
                        console.log("Image loaded successfully:", imagePath);
                      }}
                    />
                    {isNewImage && (
                      <div className="text-success small">
                        New image selected
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="col-12 mt-3">
                <div className="inputData">
                  <label>{`Description`}</label>
                  <div className="mt-2">
                    <ReactQuill
                      value={value}
                      onChange={handleChange}
                      theme="snow"
                      placeholder={`Write something amazing...`}
                      style={{ minHeight: "150px" }}
                      modules={{
                        toolbar: [
                          [
                            {
                              header: [1, 2, 3, false],
                            },
                          ],
                          [
                            "bold",
                            "italic",
                            "underline",
                            "strike",
                            "blockquote",
                          ],
                          [{ list: "ordered" }, { list: "bullet" }],
                          ["link", "image"],
                          ["clean"],
                        ],
                      }}
                    />
                    <p className="fs-16" style={{ color: "red" }}>
                      {error?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>


          </div>

          <div className="model-footer">
            <div className="m-3 d-flex gap-2 justify-content-end">
              <Button
                btnName={`Cancel`}
                type={`button`}
                newClass={"close-model-btn"}
                onClick={handleCloseDialog}
              />
              <Button
                type={`submit`}
                btnName={`Submit`}
                newClass={"submit-btn"}
                onClick={(e) => handleSubmit(e)}
              />
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default ContentDialog;
