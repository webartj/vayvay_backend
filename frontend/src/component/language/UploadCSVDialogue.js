import React, { useState } from "react";
import { Box, Modal } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import { uploadTranslations } from "../../store/languageSlice";
import Input from "../../extra/Input";
import Button from "../../extra/Button";
import { style } from "../../util/commonData";
import { setToast } from "../../util/toastServices";

const UploadCSVDialogue = () => {
    const dispatch = useDispatch();
    const { languages, isLoading } = useSelector((state) => state.language);
    const [file, setFile] = useState(null);

    const activeLanguages = languages.filter(lang => lang.isActive);

    const handleClose = () => {
        dispatch(closeDialog());
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setToast("error", "Please select a CSV file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        dispatch(uploadTranslations(formData))
        handleClose();
    };

    return (
        <Modal open={true} onClose={handleClose}>
            <Box sx={style}>
                <div className="model-header">
                    <p className="m-0">Upload CSV File</p>
                </div>
                <div className="model-body">
                    <div className="p-3">
                        <p style={{ fontWeight: "600", fontSize: "14px" }}>
                            You currently have {activeLanguages.length} active languages. Please upload a CSV file that includes all these languages.
                        </p>
                        <div className="active-languages-list mb-3" style={{ border: "1px solid #eee", padding: "10px", borderRadius: "8px", maxHeight: "150px", overflowY: "auto" }}>
                            {activeLanguages.map((lang, index) => (
                                <div key={index} style={{ fontSize: "13px", padding: "4px 0" }}>
                                    • {lang.languageTitle} ({lang.languageCode})
                                </div>
                            ))}
                        </div>
                        <div className="alert alert-info py-2 px-3" style={{ fontSize: "12px", backgroundColor: "#e3f2fd", border: "1px solid #bbdefb", borderRadius: "8px" }}>
                            <strong>Note:</strong> The language code must exist inside the CSV file being uploaded.
                        </div>
                        <div className="mt-3">
                            <Input
                                label="Select CSV File"
                                type="file"
                                accept=".csv"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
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

export default UploadCSVDialogue;
