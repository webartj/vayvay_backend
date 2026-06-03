import { Box, Modal, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import Male from "../../assets/images/placeHolder.png";
import {
  addFilmCategory,
  editFilmCategory,
  getFilmCategory,
} from "../../store/filmSlice";
import { toast } from "react-toastify";
import Input from "../../extra/Input";
import Button from "../../extra/Button";

import { projectName } from "../../util/config";
import { uploadImage } from "../../store/filmListSlice";
const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // width: 600,
  width: "90%",          // 🔥 mobile friendly
  maxWidth: 480,
  backgroundColor: "background.paper",
  borderRadius: "5px",
  border: "1px solid #C9C9C9",
  boxShadow: "24px",
  // padding: '19px',
};
const FilmCategoryDialogue = ({ page, size }) => {
  const { dialogue: open, dialogueData } = useSelector(
    (state) => state.dialogue
  );

  const [name, setName] = useState("");
  // Separate state for poster and banner
  const [posterImagePath, setPosterImagePath] = useState(null);
  const [posterSelectedFile, setPosterSelectedFile] = useState(null);
  const [posterImagePreviewUrl, setPosterImagePreviewUrl] = useState(null);
  const [posterImageError, setPosterImageError] = useState(false);

  const dispatch = useDispatch();

  const handleCloseAds = () => {
    dispatch(closeDialog());
  };

  useEffect(() => {
    setName(dialogueData?.name);
    setPosterImagePath(dialogueData?.image || null);
  }, [dialogueData]);

  const [errors, setErrors] = useState({});

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPosterSelectedFile(file);
      setErrors({ ...errors, posterImage: "" });

      const localPreviewUrl = URL.createObjectURL(file);
      setPosterImagePreviewUrl(localPreviewUrl);
      setPosterImageError(false);
    }
  };

  const handleSubmit = async () => {


    if (!name) {
      setErrors({ name: "Please enter name" });
      return;
    }

    try {
      let finalImageUrl = posterImagePath; // existing image

      // ---------------------------------------
      // 1️⃣ Upload new image only if user selects one
      // ---------------------------------------
      if (posterSelectedFile) {
        const folderStructure = `${projectName}/admin/filmCategory`;

        const formData = new FormData();
        formData.append("folderStructure", folderStructure);
        formData.append("keyName", posterSelectedFile.name);
        formData.append("content", posterSelectedFile);

        const uploadResponse = await dispatch(uploadImage(formData)).unwrap();

        console.log("uploadResponse", uploadResponse);

        if (!uploadResponse?.data?.status) {
          toast.error("Failed to upload image");
          return;
        }

        finalImageUrl = uploadResponse.data.url;
      }

      // ---------------------------------------
      // 2️⃣ BUILD PAYLOAD
      // ---------------------------------------
      let requestBody = {};
      let categoryId = dialogueData?._id;

      // CREATE MODE → send all fields
      if (!dialogueData) {
        requestBody = {
          name,
          image: finalImageUrl,
        };
      }

      // EDIT MODE → send only updated fields
      else {
        // Compare with old values
        if (dialogueData.name !== name) {
          requestBody.name = name;
        }

        if (dialogueData.image !== finalImageUrl) {
          requestBody.image = finalImageUrl;
        }

        // If nothing changed → skip API
        if (Object.keys(requestBody).length === 0) {
          toast.info("No changes detected");
          handleCloseAds()
          return;
        }
      }

      // ---------------------------------------
      // 3️⃣ API CALL
      // ---------------------------------------
      let action;

      if (dialogueData) {
        action = editFilmCategory({
          categoryId,
          data: requestBody,
        });
      } else {
        action = addFilmCategory({ data: requestBody });
      }

      dispatch(action).then((res) => {
        if (res?.payload?.status) {
          toast.success(res.payload.message);
          handleCloseAds();
          dispatch(getFilmCategory({ page, size }));
        } else {
          toast.error(res.payload?.message || "Something went wrong");
        }
      });

    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };


  return (
    <div>
      <Modal
        open={open}
        onClose={handleCloseAds}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="">
          <div className="model-header">
            <p className="m-0">
              {dialogueData ? "Edit Film Category" : "Add Film Category"}
            </p>
          </div>
          <div className="model-body">
            <form>

              <div
                className="row sound-add-box"
                style={{ overflowX: "hidden" }}
              >
                <Input
                  type={"text"}
                  label={"Name"}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors({ ...errors, name: "" });
                  }}
                  name={"name"}
                  value={name}
                />
                {errors?.name && (
                  <span
                    className="error mb-2"
                    style={{ fontSize: "15px", color: "red" }}
                  >
                    {errors?.name}
                  </span>
                )}

                <div className="my-2 ">
                  <Input
                    type={"file"}
                    label={"Image"}
                    accept={"image/*"}
                    onChange={handleFileSelect}
                  />
                  <div className="col-12 d-flex justify-content-start">
                    {posterImageError ||
                      (!posterImagePath && !posterImagePreviewUrl) ? (
                      <img
                        src="/images/defaultImageGlobal.png"
                        width={150}
                        height={150}
                        alt="Fallback Image"
                        style={{ backgroundColor: '#e1e1e1', objectFit: 'cover' }}
                      />
                    ) : (
                      <img
                        src={posterImagePreviewUrl || posterImagePath}
                        width={150}
                        height={150}
                        alt="Image Thumbnail"
                        onError={() => setPosterImageError(true)}
                        style={{ backgroundColor: '#e1e1e1' }}
                      />
                    )}
                  </div>
                  {errors?.posterImage && (
                    <span
                      className="error mb-2"
                      style={{ fontSize: "15px", color: "red" }}
                    >
                      {errors?.posterImage}
                    </span>
                  )}
                </div>

              </div>
            </form>
          </div>
          <div className="model-footer">
            <div className="m-3 d-flex justify-content-end">
              <Button
                onClick={handleCloseAds}
                btnName={"Close"}
                newClass={"close-model-btn"}
              />
              <Button
                onClick={handleSubmit}
                btnName={"Submit"}
                type={"button"}
                newClass={"submit-btn"}
                style={{
                  borderRadius: "0.5rem",
                  width: "80px",
                  marginLeft: "10px",
                }}
              />
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};
export default FilmCategoryDialogue;
