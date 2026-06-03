import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Typography,
    Box,
    Stack,
    Divider,
    Chip,
    Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { closeDialog } from '../../store/dialogueSlice';
import { permissionModules } from '../../util/permissionModules';

const getColorByAction = (action) => {
    const a = action.toLowerCase();
    if (a.includes('view') || a === 'list') return 'info';
    if (a.includes('create') || a.includes('add')) return 'primary';
    if (a.includes('edit') || a.includes('update')) return 'warning';
    if (a.includes('delete') || a.includes('remove')) return 'error';
    return 'secondary';
};

const PermissionViewDialogue = () => {
    const dispatch = useDispatch();
    const { dialogue: open, dialogueData } = useSelector((state) => state.dialogue);

    const handleClose = () => {
        dispatch(closeDialog());
    };

    // If dialogueData is a staff member, get their role's permissions. 
    // If it's a role object directly, use its permissions.
    const permissions = dialogueData?.permissions || dialogueData?.role?.permissions || [];
    const roleName = dialogueData?.role?.name || dialogueData?.name || "N/A";

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
            <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: '600' }}>
                            View Permissions
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Role: {roleName}
                        </Typography>
                    </Box>
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>
            <DialogContent dividers>
                {permissions.length === 0 ? (
                    <Box py={5} textAlign="center">
                        <Typography color="text.secondary">No permissions assigned to this role.</Typography>
                    </Box>
                ) : (
                    <div className="row">
                        {permissions.map((perm, index) => {
                            const moduleInfo = permissionModules
                                .flatMap(section => section.modules)
                                .find(m => m.name === perm.module);

                            return (
                                <div className="col-md-6 col-12 mb-3" key={index}>
                                    <Paper elevation={0} sx={{ p: 2, border: '1px solid #eee', borderRadius: '12px' }}>
                                        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
                                            <Stack direction="row" spacing={1.5} alignItems="center">
                                                <Box
                                                    sx={{
                                                        width: 40,
                                                        height: 40,
                                                        borderRadius: '8px',
                                                        backgroundColor: 'rgba(255, 92, 92, 0.1)',
                                                        color: '#ff5c5c',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}
                                                >
                                                    {moduleInfo?.icon || <CloseIcon sx={{ fontSize: 20 }} />}
                                                </Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                    {perm.module}
                                                </Typography>
                                            </Stack>
                                            <Chip
                                                size="small"
                                                label={`${perm.actions.length} Actions`}
                                                variant="tonal"
                                                sx={{ backgroundColor: '#f5f5f5', fontWeight: 600, fontSize: '11px' }}
                                            />
                                        </Box>
                                        <Divider sx={{ my: 1.5, borderStyle: 'dashed' }} />
                                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                                            {[...new Set(perm.actions.map(a => a === "Update" ? "Edit" : a))].map((action, actionIdx) => (
                                                <Chip
                                                    key={actionIdx}
                                                    label={action}
                                                    size="small"
                                                    variant="outlined"
                                                    color={getColorByAction(action)}
                                                    sx={{ fontSize: '11px', textTransform: 'capitalize' }}
                                                />
                                            ))}
                                        </Stack>
                                    </Paper>
                                </div>
                            );
                        })}
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default PermissionViewDialogue;
