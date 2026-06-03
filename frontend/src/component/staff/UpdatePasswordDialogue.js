import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Box
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { closeDialog } from '../../store/dialogueSlice';
import { updateStaff, getStaff } from '../../store/staffSlice';
import Button from '../../extra/Button';
import Input from '../../extra/Input';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';


const UpdatePasswordDialogue = ({ page, size }) => {
    const dispatch = useDispatch();
    const { dialogueData, dialogue: open } = useSelector((state) => state.dialogue);


    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});

    const handleClose = () => {
        dispatch(closeDialog());
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validate = () => {
        let tempErrors = {};
        if (!formData.newPassword) {
            tempErrors.newPassword = "New Password is required";
        } else if (formData.newPassword.length < 6) {
            tempErrors.newPassword = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword) {
            tempErrors.confirmPassword = "Confirm Password is required";
        } else if (formData.newPassword !== formData.confirmPassword) {
            tempErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        if (dialogueData) {
            const payload = {
                subAdminId: dialogueData._id,
                password: formData.newPassword,
                roleId: dialogueData.role?._id,
                name: dialogueData.name,
                email: dialogueData.email,
            };

            dispatch(updateStaff(payload)).then((res) => {
                if (res.payload?.status) {
                    dispatch(getStaff({ page, size }));
                    handleClose();
                }
            });
        }
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
        >
            <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" sx={{ fontWeight: '600' }}>
                        Update Password
                    </Typography>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            <DialogContent dividers>
                <div className="row mt-2">
                    <div className="col-12 mb-3">
                        <Input
                            label="New Password"
                            name="newPassword"
                            type="password"
                            placeholder="Enter New Password"
                            value={formData.newPassword}
                            onChange={handleChange}
                            errorMessage={errors.newPassword}
                        />
                    </div>
                    <div className="col-12 mb-3">
                        <Input
                            label="Confirm Password"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm New Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            errorMessage={errors.confirmPassword}
                        />
                    </div>
                </div>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
                <Button
                    btnName="Cancel"
                    newClass="close-model-btn"
                    onClick={handleClose}
                    style={{ backgroundColor: "#6c757d", marginRight: '8px' }}
                />
                <Button
                    btnName="Submit"
                    onClick={handleSubmit}
                    newClass="submit-btn"
                />
            </DialogActions>
        </Dialog>
    );
};

export default UpdatePasswordDialogue;
