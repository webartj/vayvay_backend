import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Box,
    MenuItem,
    Select,
    FormControl,
    InputLabel
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { closeDialog } from '../../store/dialogueSlice';
import { createStaff, updateStaff, getStaff } from '../../store/staffSlice';
import { fetchAssignableRoles } from '../../store/roleSlice';
import Button from '../../extra/Button';
import Input from '../../extra/Input';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react';

import { setToast } from '../../util/toastServices';

const StaffDialogue = ({ page, size }) => {
    const dispatch = useDispatch();
    const { dialogueData, dialogue: open } = useSelector((state) => state.dialogue);


    const { assignableRoles } = useSelector((state) => state.roles);

    console.log("dialogueData", dialogueData);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        roleId: '',
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        dispatch(fetchAssignableRoles());
    }, [dispatch]);

    useEffect(() => {
        if (dialogueData) {
            setFormData({
                name: dialogueData.name || '',
                email: dialogueData.email || '',
                password: '', // Kept empty for edit by default
                roleId: dialogueData.role?._id || '',
            });
        } else {
            setFormData({
                name: '',
                email: '',
                password: '',
                roleId: '',
            });
        }
    }, [dialogueData]);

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
        if (!formData.name) tempErrors.name = "Name is required";
        if (!formData.email) tempErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Email is invalid";

        if (!dialogueData && !formData.password) {
            tempErrors.password = "Password is required";
        } else if (formData.password && !/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/.test(formData.password)) {
            tempErrors.password = "Password must be at least 8 characters long and include letters, numbers, and special characters";
        }
        if (!formData.roleId) tempErrors.roleId = "Role is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        if (dialogueData) {
            // Update
            const payload = {
                subAdminId: dialogueData._id,
            };

            if (formData.name !== dialogueData.name) payload.name = formData.name;
            if (formData.email !== dialogueData.email) payload.email = formData.email;
            if (formData.roleId !== (dialogueData.role?._id || "")) payload.roleId = formData.roleId;
            // Only send password if it was provided
            if (formData.password) {
                payload.password = formData.password;
            }

            if (Object.keys(payload).length === 1) { // Only subAdminId present
                setToast("info", "No changes made");
                handleClose();
                return;
            }

            dispatch(updateStaff(payload)).then((res) => {
                if (res.payload?.status) {
                    dispatch(getStaff({ page, size }));
                    handleClose();
                }
            });
        } else {
            // Create
            dispatch(createStaff(formData)).then((res) => {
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
            maxWidth="sm"
        >
            <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" sx={{ fontWeight: '600' }}>
                        {dialogueData ? 'Edit Staff' : 'Add Staff'}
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
                            label="Name"
                            name="name"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange}
                            errorMessage={errors.name}
                        />
                    </div>
                    <div className="col-12 mb-3">
                        <Input
                            label="Email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            errorMessage={errors.email}
                        />
                    </div>
                    {!dialogueData &&
                        <div className="col-12 mb-3">
                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                placeholder="Enter Password"
                                value={formData.password}
                                onChange={handleChange}
                                errorMessage={errors.password || (dialogueData ? "Leave blank if you don't want to change" : "")}
                            />
                        </div>
                    }
                    <div className="col-12 mb-4">
                        <label className='form-label mb-2' style={{ fontWeight: 500 }}>Role</label>
                        <FormControl fullWidth size="small" error={!!errors.roleId}>
                            <Select
                                name="roleId"
                                value={formData.roleId}
                                onChange={handleChange}
                                displayEmpty
                                renderValue={(selected) => {
                                    if (!selected) {
                                        return <span style={{ color: '#aaa' }}>Select Role</span>;
                                    }
                                    return assignableRoles?.find(r => r._id === selected)?.name || selected;
                                }}
                                sx={{
                                    borderRadius: '8px',
                                    '& .MuiOutlinedInput-notchedOutline': {
                                        borderColor: '#ddd',
                                    }
                                }}
                            >
                                <MenuItem disabled value="">
                                    <em>Select Role</em>
                                </MenuItem>
                                {assignableRoles?.map((role) => (
                                    <MenuItem key={role._id} value={role._id}>
                                        {role.name}
                                    </MenuItem>
                                ))}
                            </Select>
                            {errors.roleId && <div className="MuiFormHelperText-root Mui-error" style={{ marginLeft: 0 }}>{errors.roleId}</div>}
                        </FormControl>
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
                    btnName={dialogueData ? 'Update' : 'Save'}
                    onClick={handleSubmit}
                    newClass="submit-btn"
                />
            </DialogActions>
        </Dialog>
    );
};

export default StaffDialogue;
