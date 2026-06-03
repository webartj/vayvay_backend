"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/ProfileSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import FormField from "../ui/FormField";
import Button from "../ui/button";
import { User, Upload, Lock, Mail, Shield } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { adminProfileGet, adminProfileUpdate, updateAdminPassword } from "../../store/adminSlice";
import { uploadImage } from "../../store/episodeListSlice";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

import { projectName } from "../../util/config";
import { usePermission } from "../../hooks/usePermission";

const ProfileSettings = () => {
  const dispatch = useDispatch();
  const navigate = useRouter();
  const { admin } = useSelector((state) => state.admin);
  console.log("admin", admin)


  const { can } = usePermission();

  const canEdit = can("profile", "Edit");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [oldEmail, setOldEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [imagePath, setImagePath] = useState(null);
  const [imageError, setImageError] = useState(false);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(adminProfileGet());
  }, [dispatch]);

  useEffect(() => {
    if (admin) {
      setName(admin?.name || "");
      setEmail(admin?.email || "");
      setOldEmail(admin?.email || "");
      setImagePath(admin?.image || null);
      setOldPassword(admin?.password || "")
    }
  }, [admin]);

  const handleFileUpload = async (event) => {

    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("folderStructure", `${projectName}/admin/adminImage`);
    formData.append("keyName", file.name);
    formData.append("content", file);

    try {
      dispatch(uploadImage(formData)).then((res) => {
        if (res?.payload?.data?.status) {
          const newImageUrl = res?.payload?.data?.url;
          setImagePath(newImageUrl);
          dispatch(adminProfileUpdate({ image: newImageUrl })).then((res) => {
            if (res?.payload?.status) {
              toast.success("Profile image updated successfully");
              dispatch(adminProfileGet());
            }
          });
        }
      });
    } catch (err) {
      console.error("Image Upload Failed:", err);
    }
  };

  const handleUpdateProfile = () => {

    if (!name || !email) {
      const newErrors = {};
      if (!name) newErrors.name = "Name is required";
      if (!email) newErrors.email = "Email is required";
      setErrors(newErrors);
      return;
    }

    dispatch(adminProfileUpdate({ name, email })).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message);
        if (email !== oldEmail) {
          navigate.push("/login");
        }
        dispatch(adminProfileGet());
      }
    });
  };

  const handleUpdatePassword = () => {

    if (!oldPassword || !newPassword || !confirmPassword) {
      const newErrors = {};
      if (!oldPassword) newErrors.oldPassword = "Old password is required";
      if (!newPassword) newErrors.newPassword = "New password is required";
      if (!confirmPassword) newErrors.confirmPassword = "Confirm password is required";
      setErrors(newErrors);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    dispatch(updateAdminPassword({
      oldPass: oldPassword,
      newPass: newPassword,
      confirmPass: confirmPassword
    })).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message);
        navigate.push("/login");
        dispatch(adminProfileGet())
      }
    });
  };

  const initials = (name || "")
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className={styles.wrapper}>
      {/* Profile Card */}
      <SettingsCard>
        <div className={styles.profileRow}>
          {/* Avatar */}
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>
              {imagePath ? (
                <img src={imagePath} alt="Profile" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/defaultImageGlobal.png';
                  }}
                />
              ) : initials}
            </div>
            {canEdit && (
              <label className={`${styles.btn} ${styles.btnOutline}`} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '8px 16px', border: '1px solid #E4E7EC', borderRadius: '8px', fontSize: '14px' }}>
                <Upload size={16} style={{ marginRight: 6 }} />
                Upload Photo
                <input type="file" hidden onChange={handleFileUpload} />
              </label>
            )}
            <p className={styles.avatarNote}>
              JPG, PNG or GIF. Max size 2MB
            </p>
          </div>

          {/* Profile Info */}
          <div className={styles.profileInfo}>
            <div className={styles.userHeader}>
              <User size={24} color="#e83a57" />
              <div>
                <div className={styles.userName}>{name}</div>
                <div className={styles.roleBadge}>
                  <Shield size={12} />
                  Administrator
                </div>
              </div>
            </div>

            <div className={styles.grid2}>
              <FormField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                errorMessage={errors.name}
              />

              <FormField
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                errorMessage={errors.email}
                icon={<Mail size={18} />}
              />
            </div>
            {canEdit && (
              <div className={styles.saveWrapper} style={{ marginTop: '20px', justifyContent: 'flex-start' }}>
                <Button onClick={handleUpdateProfile}>Save Profile Changes</Button>
              </div>
            )}

          </div>
        </div>
      </SettingsCard>

      {/* Change Password */}
      <SettingsCard
        title="Change Password"
        description="Update your password to keep your account secure"
        icon={<Lock size={20} />}
      >
        <div className={styles.passwordWrapper}>
          <FormField
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            errorMessage={errors.oldPassword}
          />
          {canEdit && (
            <div className={styles.grid2}>
              <FormField
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                errorMessage={errors.newPassword}
                helper="Must be at least 8 characters"
              />

              <FormField
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                errorMessage={errors.confirmPassword}
              />
            </div>
          )}


          <div className={styles.passwordInfo}>
            <div className={styles.passwordTitle}>
              Password Requirements
            </div>
            <div className={styles.passwordList}>
              <div className={styles.passwordItem}>
                <div className={styles.dot} />
                At least 8 characters long
              </div>
              <div className={styles.passwordItem}>
                <div className={styles.dot} />
                Contains uppercase and lowercase letters
              </div>
              <div className={styles.passwordItem}>
                <div className={styles.dot} />
                Includes at least one number
              </div>
              <div className={styles.passwordItem}>
                <div className={styles.dot} />
                Contains a special character
              </div>
            </div>
          </div>
          {canEdit && (
            <Button onClick={handleUpdatePassword} className={styles.primaryBtn}>
              Update Password
            </Button>
          )}
        </div>
      </SettingsCard>
    </div>
  );
};

export default ProfileSettings;
