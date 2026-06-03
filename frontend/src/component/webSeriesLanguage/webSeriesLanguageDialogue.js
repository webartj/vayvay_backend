import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  addLanguage,
  editLanguage,
  getLanguages,
} from "../../store/webSeriesLanguageSlice";
import Input from "../../extra/Input";
import Button from "../../extra/Button";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";

import { setToast } from "../../util/toastServices";


const WebSeriesLanguageDialogue = ({ page, size, open, onClose, languageData }) => {
  const dispatch = useDispatch();
  const [languageName, setLanguageName] = useState("");
  const [isLoading, setIsLoading] = useState(false);



  useEffect(() => {
    if (languageData) {
      setLanguageName(languageData.name || "");
    } else {
      setLanguageName("");
    }
  }, [languageData]);



  const handleClose = () => {
    onClose();
    setLanguageName("");
  };

  const handleSubmit = async () => {


    if (!languageName.trim()) {
      setToast("error", "Language name is required");
      return;
    }

    if (languageData?._id && languageName.trim() === languageData.name) {
      setToast("info", "No changes made");
      handleClose();
      return;
    }

    setIsLoading(true);

    try {
      let response;
      if (languageData?._id) {
        // Edit mode
        response = await dispatch(
          editLanguage({
            name: languageName.trim(),
            languageId: languageData._id,
          })
        );
      } else {
        // Add mode
        response = await dispatch(
          addLanguage({
            name: languageName.trim(),
          })
        );
      }

      if (response?.payload?.status) {
        setToast(
          "success",
          response?.payload?.message ||
          (languageData?._id
            ? "Language updated successfully"
            : "Language added successfully")
        );
        setTimeout(() => {
          dispatch(getLanguages({ start: page, limit: size }));
          handleClose();
        }, 700);
      } else {
        setToast(
          "error",
          response?.payload?.message || "Failed to save language"
        );
      }
    } catch (error) {
      setToast("error", "An error occurred while saving language");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">
            {languageData?._id ? "Edit Web Series Language" : "Add Web Series Language"}
          </Typography>
          <IconButton onClick={handleClose} disabled={isLoading}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box className="mb-3" sx={{ mt: 1 }}>
          <label className="form-label" style={{ display: 'block', marginBottom: '8px' }}>
            Language Name
          </label>
          <Input
            type="text"
            placeholder="Enter language name"
            value={languageName}
            onChange={(e) => setLanguageName(e.target.value)}
            disabled={isLoading}
            style={{ width: '100%' }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          btnName="Cancel"
          newClass="close-model-btn"
          onClick={handleClose}
          disabled={isLoading}
          style={{ backgroundColor: "#6c757d", marginRight: '8px' }}
        />
        <Button
          btnName={isLoading ? "Saving..." : "Save"}
          onClick={handleSubmit}
          newClass="submit-btn"
          disabled={isLoading}
        />
      </DialogActions>
    </Dialog>
  );
};

export default WebSeriesLanguageDialogue;
