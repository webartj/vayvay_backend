import React, { useEffect, useState } from 'react';
import { Box, Modal, Checkbox, FormControlLabel, IconButton, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { closeDialog } from '../../store/dialogueSlice';
import { createRole, updateRole, getRoles } from '../../store/roleSlice';
import Button from '../../extra/Button';
import { setToast } from '../../util/toastServices';
import CloseIcon from '@mui/icons-material/Close';
import { permissionModules } from '../../util/permissionModules';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '95%',
    maxWidth: 800,
    maxHeight: '90vh',
    backgroundColor: 'background.paper',
    borderRadius: '12px',
    boxShadow: 24,
    outline: 'none',
    display: 'flex',
    flexDirection: 'column',
};


const allActions = ["List", "Create", "Edit", "Delete"];

const RoleDialogue = ({ page, size }) => {
    const dispatch = useDispatch();
    const { dialogue: open, dialogueData } = useSelector((state) => state.dialogue);

    const [roleName, setRoleName] = useState("");
    const [permissions, setPermissions] = useState({}); // { ModuleName: ["List", "Create"] }
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (dialogueData) {
            setRoleName(dialogueData.name);
            const permMap = {};
            dialogueData.permissions.forEach(p => {
                permMap[p.module] = p.actions;
            });
            setPermissions(permMap);
        }
    }, [dialogueData]);

    const handleClose = () => {
        dispatch(closeDialog());
    };

    const handleActionChange = (moduleName, action) => {
        const currentActions = permissions[moduleName] || [];
        let newActions;
        if (action === "All") {
            newActions = currentActions.length === allActions.length ? [] : [...allActions];
        } else {
            if (currentActions.includes(action)) {
                newActions = currentActions.filter(a => a !== action);
            } else {
                newActions = [...currentActions, action];
            }
        }

        setPermissions({
            ...permissions,
            [moduleName]: newActions
        });
    };

    const handleSectionGrantAll = (section, checked) => {
        const newPermissions = { ...permissions };
        section.modules.forEach(module => {
            newPermissions[module.name] = checked ? [...allActions] : [];
        });
        setPermissions(newPermissions);
    };

    const isSectionAllGranted = (section) => {
        return section.modules.every(module =>
            (permissions[module.name] || []).length === allActions.length
        );
    };

    const handleSubmit = () => {
        if (!roleName) {
            setErrors({ name: "Role Name is required" });
            return;
        }

        const formattedPermissions = Object.keys(permissions)
            .filter(m => permissions[m].length > 0)
            .map(m => ({
                module: m,
                actions: permissions[m]
            }));

        if (formattedPermissions.length === 0) {
            setToast("error", "Please select at least one permission");
            return;
        }

        if (dialogueData) {
            const payload = {
                roleId: dialogueData._id,
            };

            if (roleName !== dialogueData.name) {
                payload.name = roleName;
            }

            // Robust comparison for permissions
            const originalPermissionsMap = {};
            dialogueData.permissions.forEach(p => {
                originalPermissionsMap[p.module] = [...p.actions].sort();
            });

            const currentPermissionsMap = {};
            Object.keys(permissions).forEach(m => {
                if (permissions[m].length > 0) {
                    currentPermissionsMap[m] = [...permissions[m]].sort();
                }
            });

            const isPermissionsChanged = JSON.stringify(currentPermissionsMap) !== JSON.stringify(originalPermissionsMap);

            if (isPermissionsChanged) {
                payload.permissions = formattedPermissions;
            }

            if (Object.keys(payload).length === 1) { // Only roleId present
                setToast("info", "No changes made");
                handleClose();
                return;
            }

            dispatch(updateRole(payload)).then(res => {
                if (res.payload?.status) {
                    dispatch(getRoles({ page, size }));
                    handleClose();
                }
            });
        } else {
            const payload = {
                name: roleName,
                permissions: formattedPermissions
            };
            dispatch(createRole(payload)).then(res => {
                if (res.payload?.status) {
                    dispatch(getRoles({ page, size }));
                    handleClose();
                }
            });
        }
    };

    const totalModulesAccess = Object.keys(permissions).filter(m => permissions[m].length > 0).length;

    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style}>
                <div className="model-header d-flex justify-content-between align-items-center p-3">
                    <div>
                        <h5 className="m-0">{dialogueData ? "Edit Role" : "Create Role"}</h5>
                        <p className="text-muted m-0" style={{ fontSize: '13px' }}>
                            This role has access to {totalModulesAccess} modules with various permission levels.
                        </p>
                    </div>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </div>

                <div className="model-body p-3" style={{ overflowY: 'auto' }}>
                    <div className="mb-4">
                        <TextField
                            fullWidth
                            label="Role Name"
                            variant="outlined"
                            value={roleName}
                            onChange={(e) => {
                                setRoleName(e.target.value);
                                setErrors({});
                            }}
                            error={!!errors.name}
                            helperText={errors.name}
                        />
                    </div>

                    {permissionModules.map((section, sIdx) => (
                        <div key={sIdx} className="mb-4">
                            <div className="d-flex justify-content-between align-items-center mb-2 border-bottom pb-1">
                                <h6 className="m-0 text-uppercase text-muted" style={{ fontSize: '14px', fontWeight: 600 }}>
                                    {section.section}
                                </h6>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            size="small"
                                            checked={isSectionAllGranted(section)}
                                            onChange={(e) => handleSectionGrantAll(section, e.target.checked)}
                                        />
                                    }
                                    label={<span style={{ fontSize: '13px' }}>Grant all in section</span>}
                                    labelPlacement="start"
                                />
                            </div>

                            <div className="card shadow-none border">
                                <div className="table-responsive">
                                    <table className="table permission-table m-0">
                                        <thead className="bg-light">
                                            <tr>
                                                <th style={{ width: '35%', verticalAlign: 'middle', paddingLeft: '15px' }}>Module</th>
                                                {["All", ...allActions].map(action => (
                                                    <th key={action} className="text-center" style={{ fontSize: '12px', verticalAlign: 'middle', fontWeight: 600 }}>{action}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {section.modules.map((module, mIdx) => {
                                                const modulePermissions = permissions[module.name] || [];
                                                const isAll = modulePermissions.length === allActions.length;

                                                return (
                                                    <tr key={mIdx}>
                                                        <td style={{ paddingLeft: '15px', verticalAlign: 'middle' }}>
                                                            <div className="d-flex align-items-center">
                                                                <div className="me-3 p-2 bg-light rounded d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>{module.icon}</div>
                                                                <div>
                                                                    <div style={{ fontSize: '14px', fontWeight: 500, color: '#333' }}>{module.name}</div>
                                                                    {/* <div className="text-muted" style={{ fontSize: '11px' }}>{module.name}</div> */}
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="text-center" style={{ verticalAlign: 'middle' }}>
                                                            <Checkbox
                                                                size="small"
                                                                checked={isAll}
                                                                onChange={() => handleActionChange(module.name, "All")}
                                                                sx={{ '&.Mui-checked': { color: '#ff5c5c' } }}
                                                            />
                                                        </td>
                                                        {allActions.map(action => (
                                                            <td key={action} className="text-center" style={{ verticalAlign: 'middle' }}>
                                                                <Checkbox
                                                                    size="small"
                                                                    checked={modulePermissions.includes(action)}
                                                                    onChange={() => handleActionChange(module.name, action)}
                                                                    sx={{ '&.Mui-checked': { color: '#ff5c5c' } }}
                                                                />
                                                            </td>
                                                        ))}
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* <div className="model-footer p-3 border-top d-flex justify-content-end gap-2">
                    <Button
                        btnName="Cancel"
                        onClick={handleClose}
                        newClass="btn-outline-secondary"
                        style={{ borderRadius: '8px', border: '1px solid #ddd', color: '#555' }}
                    />
                    <Button
                        btnName={dialogueData ? "Update Role" : "Create Role"}
                        onClick={handleSubmit}
                        style={{ borderRadius: '8px', backgroundColor: '#ff5c5c', color: '#fff' }}
                    />
                </div> */}
                <div className="model-footer">
                    <div className="m-3 d-flex justify-content-end">
                        <Button
                            onClick={handleClose}
                            btnName={"Close"}
                            newClass={"close-model-btn"}
                        />
                        <Button
                            onClick={handleSubmit}
                            btnName={dialogueData ? "Update" : "Create"}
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
    );
};

export default RoleDialogue;
