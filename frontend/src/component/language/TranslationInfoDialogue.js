import React, { useEffect, useState } from "react";
import { Box, Modal } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import { getLanguageTranslations, updateLanguageTranslations } from "../../store/languageSlice";
import Input from "../../extra/Input";
import Button from "../../extra/Button";
import Selector from "../../extra/Selector";
import SmallLoader from "../../extra/SmallLoader";
import { style } from "../../util/commonData";
import { setToast } from "../../util/toastServices";

const TranslationInfoDialogue = () => {
    const dispatch = useDispatch();
    const { dialogueData } = useSelector((state) => state.dialogue);
    const { translations, isLoading } = useSelector((state) => state.language);

    const [search, setSearch] = useState("");
    const [module, setModule] = useState("app");
    const [localEdits, setLocalEdits] = useState({});
    const [hasFetched, setHasFetched] = useState(false);

    useEffect(() => {
        if (dialogueData) {
            setHasFetched(false);
            dispatch(getLanguageTranslations({ languageCode: dialogueData.languageCode, module, search }))
                .finally(() => setHasFetched(true));
        }
    }, [dispatch, dialogueData, module, search]);

    useEffect(() => {
        setLocalEdits({});
    }, [module, dialogueData?.languageCode]);

    const handleClose = () => {
        dispatch(closeDialog());
    };

    const handleInputChange = (key, value) => {
        setLocalEdits((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSubmit = () => {
        if (Object.keys(localEdits).length === 0) {
            setToast("info", "No changes made");
            return;
        }

        const payload = {
            languageCode: dialogueData.languageCode,
            module: module,
            translations: localEdits,
        };

        dispatch(updateLanguageTranslations(payload)).then((res) => {
            if (res.payload.status) {
                setLocalEdits({});
                dispatch(getLanguageTranslations({ languageCode: dialogueData.languageCode, module, search }));
                handleClose();
            }
        });
    };

    return (
        <Modal open={true} onClose={handleClose}>
            <Box sx={{ ...style, width: "800px", maxWidth: "95%", borderRadius: "10px", overflow: "hidden" }}>
                <div className="model-header" style={{ padding: "15px 20px", borderBottom: "1px solid #eee" }}>
                    <p className="m-0" style={{ fontSize: "18px", fontWeight: "600" }}>Translations: {dialogueData?.languageTitle} ({dialogueData?.languageCode})</p>
                </div>
                    <div className="p-0">
                        {/* Tabs */}
                        <div style={{ display: "flex", borderBottom: "1px solid #eee", marginBottom: "0px" }}>
                            <div 
                                style={{ 
                                    padding: "12px 0", 
                                    width: "50%", 
                                    textAlign: "center", 
                                    cursor: "pointer", 
                                    fontSize: "14px", 
                                    fontWeight: "600",
                                    color: module === "app" ? "#2196f3" : "#666",
                                    borderBottom: module === "app" ? "2px solid #2196f3" : "none",
                                    transition: "all 0.3s ease"
                                }}
                                onClick={() => setModule("app")}
                            >
                                App
                            </div>
                            <div 
                                style={{ 
                                    padding: "12px 0", 
                                    width: "50%", 
                                    textAlign: "center", 
                                    cursor: "pointer", 
                                    fontSize: "14px", 
                                    fontWeight: "600",
                                    color: module === "web" ? "#2196f3" : "#666",
                                    borderBottom: module === "web" ? "2px solid #2196f3" : "none",
                                    transition: "all 0.3s ease"
                                }}
                                onClick={() => setModule("web")}
                            >
                                Web
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="px-3 py-3" style={{ position: "relative" }}>
                            <div style={{ position: "relative" }}>
                                <i className="fa-solid fa-magnifying-glass" style={{ 
                                    position: "absolute", 
                                    left: "15px", 
                                    top: "50%", 
                                    transform: "translateY(-50%)", 
                                    color: "#999",
                                    zIndex: 1
                                }}></i>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder={`Search ${module} translation keys or values...`}
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ 
                                        paddingLeft: "20px", 
                                        height: "45px", 
                                        borderRadius: "8px", 
                                        border: "1px solid #ddd",
                                        fontSize: "14px"
                                    }}
                                />
                            </div>
                        </div>

                        <div className="px-3">

                        <div
                            className="translation-container"
                            style={{
                                maxHeight: "400px",
                                overflowY: "auto",
                                overflowX: "hidden",
                                border: "1px solid #eee",
                                borderRadius: "8px",
                            }}
                        >
                            <table className="table mb-0" style={{ tableLayout: "fixed", width: "100%" }}>
                                <thead style={{ position: "sticky", top: 0, backgroundColor: "#fff", zIndex: 1 }}>
                                    <tr style={{ borderBottom: "1px solid #eee" }}>
                                        <th style={{ width: "40%", padding: "12px 15px", fontSize: "12px", color: "#666", fontWeight: "700", textAlign: "left" }}>KEY</th>
                                        <th style={{ width: "60%", padding: "12px 15px", fontSize: "12px", color: "#666", fontWeight: "700", textAlign: "left" }}>TRANSLATION VALUE</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(!hasFetched || isLoading) ? (
                                        <tr>
                                            <td colSpan="2" className="text-center py-4"></td>
                                        </tr>
                                    ) : translations && Object.keys(translations.translations || {}).length > 0 ? (
                                        Object.entries(translations.translations || {}).map(([key, value], index) => (
                                            <tr key={index}>
                                                <td style={{ fontSize: "13px", fontWeight: "600", verticalAlign: "middle", textAlign: "left", padding: "12px 15px", wordBreak: "break-word" }}>{key}</td>
                                                <td style={{ padding: "12px 15px" }}>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        style={{ fontSize: "13px", borderRadius: "6px", border: "1px solid #ddd", width: "100%", minWidth: 0 }}
                                                        value={localEdits[key] !== undefined ? localEdits[key] : value}
                                                        onChange={(e) => handleInputChange(key, e.target.value)}
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="2" className="text-center py-4">No translations found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="model-footer" style={{ borderTop: "1px solid #eee", padding: "15px 20px" }}>
                    <div className="d-flex justify-content-end gap-2">
                        <Button
                            btnName="Cancel"
                            onClick={handleClose}
                            newClass="bg-secondary text-white"
                            style={{ borderRadius: "6px", padding: "8px 20px", backgroundColor: "#5a6268", border: "none" }}
                        />
                        <Button
                            btnName="Submit"
                            onClick={handleSubmit}
                            newClass="bg-success text-white"
                            style={{ borderRadius: "6px", padding: "8px 20px", backgroundColor: "#4caf50", border: "none" }}
                            disabled={isLoading || Object.keys(localEdits).length === 0}
                        />
                    </div>
                </div>
            </Box>
        </Modal>
    );
};

export default TranslationInfoDialogue;
