import React, { useEffect, useState } from "react";
import { Box, Modal } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import { createLanguage, updateLanguage } from "../../store/languageSlice";
import { uploadImage } from "../../store/filmListSlice";
import Input from "../../extra/Input";
import Button from "../../extra/Button";
import { style } from "../../util/commonData";
import { setToast } from "../../util/toastServices";
import { projectName } from "../../util/config";

const LanguageDialogue = () => {
    const dispatch = useDispatch();
    const { dialogueData } = useSelector((state) => state.dialogue);
    const { isLoading } = useSelector((state) => state.language);

    const [languageTitle, setLanguageTitle] = useState("");
    const [languageCode, setLanguageCode] = useState("");
    const [localLanguageTitle, setLocalLanguageTitle] = useState("");
    const [languageIcon, setLanguageIcon] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (dialogueData) {
            setLanguageTitle(dialogueData.languageTitle || "");
            setLanguageCode(dialogueData.languageCode || "");
            setLocalLanguageTitle(dialogueData.localLanguageTitle || "");
            setImagePreview(dialogueData.languageIcon || null);
        }
    }, [dialogueData]);

    const handleClose = () => {
        dispatch(closeDialog());
    };

    const validate = () => {
        let tempErrors = {};
        if (!languageTitle?.trim()) tempErrors.languageTitle = "Language Title is required";
        if (!languageCode?.trim()) tempErrors.languageCode = "Language Code is required";
        if (!localLanguageTitle?.trim()) tempErrors.localLanguageTitle = "Localized Title is required";
        if (!imagePreview && !languageIcon) tempErrors.languageIcon = "Language Icon is required";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLanguageIcon(file);
            setImagePreview(URL.createObjectURL(file));
            setErrors(prev => ({ ...prev, languageIcon: "" }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        if (dialogueData) {
            // EDIT MODE: Payload Optimization
            const payload = { languageCode: dialogueData.languageCode };
            let isChanged = false;

            if (languageTitle.trim() !== dialogueData.languageTitle) {
                payload.languageTitle = languageTitle.trim();
                isChanged = true;
            }
            if (localLanguageTitle.trim() !== dialogueData.localLanguageTitle) {
                payload.localLanguageTitle = localLanguageTitle.trim();
                isChanged = true;
            }

            // Handle Image Upload if new file selected
            if (languageIcon) {
                const formData = new FormData();
                formData.append("folderStructure", `${projectName}/languageIcons`);
                formData.append("content", languageIcon);
                
                const uploadRes = await dispatch(uploadImage(formData)).unwrap();
                if (uploadRes.data.status) {
                    payload.languageIcon = uploadRes.data.url;
                    isChanged = true;
                } else {
                    setToast("error", "Image upload failed");
                    return;
                }
            }

            if (!isChanged) {
                setToast("info", "No changes made");
                handleClose();
                return;
            }

            dispatch(updateLanguage(payload)).then((res) => {
                if (res.payload.status) {
                    handleClose();
                }
            });
        } else {
            // ADD MODE: Send all fields
            let iconUrl = "";
            if (languageIcon) {
                const formData = new FormData();
                formData.append("folderStructure", `${projectName}/languageIcons`);
                formData.append("content", languageIcon);
                
                const uploadRes = await dispatch(uploadImage(formData)).unwrap();
                if (uploadRes.data.status) {
                    iconUrl = uploadRes.data.url;
                } else {
                    setToast("error", "Image upload failed");
                    return;
                }
            }

            const payload = {
                languageTitle: languageTitle.trim(),
                languageCode: languageCode.trim(),
                localLanguageTitle: localLanguageTitle.trim(),
                languageIcon: iconUrl,
            };

            dispatch(createLanguage(payload)).then((res) => {
                if (res.payload.status) {
                    handleClose();
                }
            });
        }
    };

    return (
        <Modal open={true} onClose={handleClose}>
            <Box sx={style}>
                <div className="model-header">
                    <p className="m-0">{dialogueData ? "Edit Language" : "Add Language"}</p>
                </div>
                <div className="model-body">
                    <form onSubmit={handleSubmit} className="row">
                        <div className="col-12 mt-2">
                            <Input
                                label="Language Name"
                                placeholder="Enter Language Name"
                                value={languageTitle}
                                onChange={(e) => {
                                    setLanguageTitle(e.target.value);
                                    if (errors.languageTitle) setErrors(prev => ({ ...prev, languageTitle: "" }));
                                }}
                            />
                            {errors?.languageTitle && (
                                <span className="error mb-2" style={{ fontSize: "15px", color: "red" }}>
                                    {errors.languageTitle}
                                </span>
                            )}
                        </div>
                        <div className="col-12 mt-2">
                            <Input
                                label="Language Code"
                                placeholder="Enter Language Code (e.g., en, hi)"
                                value={languageCode}
                                onChange={(e) => {
                                    setLanguageCode(e.target.value);
                                    if (errors.languageCode) setErrors(prev => ({ ...prev, languageCode: "" }));
                                }}
                                disabled={!!dialogueData}
                            />
                            {errors?.languageCode && (
                                <span className="error mb-2" style={{ fontSize: "15px", color: "red" }}>
                                    {errors.languageCode}
                                </span>
                            )}
                        </div>
                        <div className="col-12 mt-2">
                            <Input
                                label="Localized Language Title"
                                placeholder="Enter Localized Language Title"
                                value={localLanguageTitle}
                                onChange={(e) => {
                                    setLocalLanguageTitle(e.target.value);
                                    if (errors.localLanguageTitle) setErrors(prev => ({ ...prev, localLanguageTitle: "" }));
                                }}
                            />
                            {errors?.localLanguageTitle && (
                                <span className="error mb-2" style={{ fontSize: "15px", color: "red" }}>
                                    {errors.localLanguageTitle}
                                </span>
                            )}
                        </div>
                        <div className="col-12 mt-2">
                            <Input
                                label="Language Icon"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                            {errors?.languageIcon && (
                                <span className="error mb-2" style={{ fontSize: "15px", color: "red" }}>
                                    {errors.languageIcon}
                                </span>
                            )}
                            {imagePreview && (
                                <div className="mt-2 text-center">
                                    <img src={imagePreview} alt="Preview" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px", border: "1px solid #ddd" }} />
                                </div>
                            )}
                            <p className="text-danger mt-1" style={{ fontSize: "12px" }}>Supported formats: PNG, JPG, JPEG, WEBP</p>
                        </div>
                    </form>
                </div>
                <div className="model-footer">
                    <div className="m-3 d-flex justify-content-end gap-2">
                        <Button
                            btnName="Close"
                            onClick={handleClose}
                            newClass="close-model-btn"
                        />
                        <Button
                            btnName="Submit"
                            onClick={handleSubmit}
                            newClass="submit-btn"
                            disabled={isLoading}
                        />
                    </div>
                </div>
            </Box>
        </Modal>
    );
};

export default LanguageDialogue;
