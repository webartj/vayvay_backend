"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/StorageSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import Button from "../ui/button";
import FormField from "../ui/FormField";
import { HardDrive, Cloud, Anchor, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getSetting, updateSetting, saveToggle } from "../../store/settingSlice";

import { toast } from "react-toastify";

import InfoTooltip from "../../extra/InfoTooltip";
import { awsContent, digitalOceanContent } from "../../extra/infoContent";
import { usePermission } from "../../hooks/usePermission";

const StorageSettings = () => {
  const dispatch = useDispatch();
  const { setting } = useSelector((state) => state.setting);

  const { can } = usePermission();

  const canEdit = can("Setting", "Edit");

  const [selectedStorage, setSelectedStorage] = useState("local");

  const [doEndpoint, setDoEndpoint] = useState("");
  const [doAccessKey, setDoAccessKey] = useState("");
  const [doSecretKey, setDoSecretKey] = useState("");
  const [doHostname, setDoHostname] = useState("");
  const [doBucketName, setDoBucketName] = useState("");
  const [doRegion, setDoRegion] = useState("");

  const [awsEndpoint, setAwsEndpoint] = useState("");
  const [awsAccessKey, setAwsAccessKey] = useState("");
  const [awsSecretKey, setAwsSecretKey] = useState("");
  const [awsHostname, setAwsHostname] = useState("");
  const [awsBucketName, setAwsBucketName] = useState("");
  const [awsRegion, setAwsRegion] = useState("");

  useEffect(() => {
    if (setting) {
      setDoEndpoint(setting?.doEndpoint || "");
      setDoAccessKey(setting?.doAccessKey || "");
      setDoSecretKey(setting?.doSecretKey || "");
      setDoHostname(setting?.doHostname || "");
      setDoBucketName(setting?.doBucketName || "");
      setDoRegion(setting?.doRegion || "");

      setAwsEndpoint(setting?.awsEndpoint || "");
      setAwsAccessKey(setting?.awsAccessKey || "");
      setAwsSecretKey(setting?.awsSecretKey || "");
      setAwsHostname(setting?.awsHostname || "");
      setAwsBucketName(setting?.awsBucketName || "");
      setAwsRegion(setting?.awsRegion || "");

      if (setting?.storage?.awsS3) setSelectedStorage("aws");
      else if (setting?.storage?.digitalOcean) setSelectedStorage("digitalocean");
      else setSelectedStorage("local");
    }
  }, [setting]);

  const handleSaveConfig = () => {


    const updatedFields = {};

    if (doEndpoint !== (setting?.doEndpoint || "")) updatedFields.doEndpoint = doEndpoint;
    if (doAccessKey !== (setting?.doAccessKey || "")) updatedFields.doAccessKey = doAccessKey;
    if (doSecretKey !== (setting?.doSecretKey || "")) updatedFields.doSecretKey = doSecretKey;
    if (doHostname !== (setting?.doHostname || "")) updatedFields.doHostname = doHostname;
    if (doBucketName !== (setting?.doBucketName || "")) updatedFields.doBucketName = doBucketName;
    if (doRegion !== (setting?.doRegion || "")) updatedFields.doRegion = doRegion;

    if (awsEndpoint !== (setting?.awsEndpoint || "")) updatedFields.awsEndpoint = awsEndpoint;
    if (awsAccessKey !== (setting?.awsAccessKey || "")) updatedFields.awsAccessKey = awsAccessKey;
    if (awsSecretKey !== (setting?.awsSecretKey || "")) updatedFields.awsSecretKey = awsSecretKey;
    if (awsHostname !== (setting?.awsHostname || "")) updatedFields.awsHostname = awsHostname;
    if (awsBucketName !== (setting?.awsBucketName || "")) updatedFields.awsBucketName = awsBucketName;
    if (awsRegion !== (setting?.awsRegion || "")) updatedFields.awsRegion = awsRegion;

    // 🚫 No changes
    if (Object.keys(updatedFields).length === 0) {
      toast.info("No changes made");
      return;
    }

    // ✅ Required ID
    updatedFields.settingId = setting?._id;

    dispatch(updateSetting(updatedFields)).then((res) => {
      if (res?.payload?.status) {
        dispatch(getSetting());
      }
    });
  };

  const handleSaveActive = () => {


    const currentType = setting?.storage?.awsS3
      ? "aws"
      : setting?.storage?.digitalOcean
        ? "digitalocean"
        : "local";

    // 🚫 No changes
    if (currentType === selectedStorage) {
      toast.info("No changes made");
      return;
    }

    const payload = {
      settingId: setting?._id,
      type:
        selectedStorage === "aws"
          ? "awsS3"
          : selectedStorage === "digitalocean"
            ? "digitalOcean"
            : "local",
    };

    dispatch(saveToggle(payload)).then((res) => {
      if (res?.payload?.status) {
        dispatch(getSetting());
      }
    });
  };

  const storageOptions = [
    {
      id: "local",
      name: "Local Storage",
      description: "Store files on your server",
      icon: HardDrive,
    },
    {
      id: "aws",
      name: "AWS S3",
      description: "Amazon Web Services S3 bucket",
      icon: Cloud,
    },
    {
      id: "digitalocean",
      name: "DigitalOcean Spaces",
      description: "DigitalOcean object storage",
      icon: Anchor,
    },
  ];

  return (
    <div className={styles.wrapper}>
      <div>
        <h2 className={styles.heading}>Storage Provider</h2>
        <p className={styles.subText}>
          Select where you want to store media files
        </p>

        <div className={styles.grid3}>
          {storageOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedStorage === option.id;

            return (
              <button
                key={option.id}
                onClick={() => setSelectedStorage(option.id)}
                className={`${styles.optionCard} ${isSelected ? styles.selected : ""
                  }`}
              >
                {isSelected && (
                  <div className={styles.checkBadge}>
                    <Check size={14} color="#ffffff" />
                  </div>
                )}

                <div className={styles.iconBox}>
                  <Icon
                    size={24}
                    color={isSelected ? "#ffffff" : "#e83a57"}
                  />
                </div>

                <h3>{option.name}</h3>
                <p className={styles.subText}>{option.description}</p>
              </button>
            );
          })}
        </div>
        {canEdit && (
          <div className={styles.saveWrapper} style={{ marginTop: '10px', justifyContent: 'flex-start' }}>
            <Button onClick={handleSaveActive}>Set as Active Storage</Button>
          </div>
        )}
      </div>

      <div className={styles.grid2} style={{ marginTop: '24px' }}>
        <SettingsCard
          title="AWS S3 Configuration"
          icon={<Cloud size={18} />}
          action={<InfoTooltip title="AWS S3" content={awsContent} />}
        >
          <FormField label="Endpoint" value={awsEndpoint || "https://s3.region.amazonaws.com"} onChange={(e) => setAwsEndpoint(e.target.value)} placeholder="https://s3.region.amazonaws.com" />
          <FormField label="Host Name" value={awsHostname || "https://bucket.s3.region.amazonaws.com"} onChange={(e) => setAwsHostname(e.target.value)} placeholder="https://bucket.s3.region.amazonaws.com" />
          <FormField label="Access Key" value={awsAccessKey || "AKIAIOSFODNN7EXAMPLE"} onChange={(e) => setAwsAccessKey(e.target.value)} placeholder="Access Key" />
          <FormField label="Secret Key" value={awsSecretKey || "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"} onChange={(e) => setAwsSecretKey(e.target.value)} placeholder="Secret Key" />
          <FormField label="Bucket Name" value={awsBucketName || "my-bucket"} onChange={(e) => setAwsBucketName(e.target.value)} placeholder="Bucket Name" />
          <FormField label="Region" value={awsRegion || "us-east-1"} onChange={(e) => setAwsRegion(e.target.value)} placeholder="us-east-1" />
        </SettingsCard>

        <SettingsCard
          title="DigitalOcean Configuration"
          icon={<Anchor size={18} />}
          action={<InfoTooltip title="DigitalOcean Spaces" content={digitalOceanContent} />}
        >
          <FormField label="Endpoint" value={doEndpoint || "https://region.digitaloceanspaces.com"} onChange={(e) => setDoEndpoint(e.target.value)} placeholder="https://region.digitaloceanspaces.com" />
          <FormField label="Host Name" value={doHostname || "https://bucket.region.digitaloceanspaces.com"} onChange={(e) => setDoHostname(e.target.value)} placeholder="https://bucket.region.digitaloceanspaces.com" />
          <FormField label="Access Key" value={doAccessKey || "DO00ABC123XYZ789"} onChange={(e) => setDoAccessKey(e.target.value)} placeholder="Access Key" />
          <FormField label="Secret Key" value={doSecretKey || "abc123xyz789secretkey456"} onChange={(e) => setDoSecretKey(e.target.value)} placeholder="Secret Key" />
          <FormField label="Bucket Name" value={doBucketName || "my-digitalocean-space"} onChange={(e) => setDoBucketName(e.target.value)} placeholder="Bucket Name" />
          <FormField label="Region" value={doRegion || "nyc3"} onChange={(e) => setDoRegion(e.target.value)} placeholder="Region" />
        </SettingsCard>
      </div>
      {canEdit && (
        <div className={styles.saveWrapper}>
          <Button onClick={handleSaveConfig} size="lg">Save Configuration</Button>
        </div>
      )}
    </div>
  );
};

export default StorageSettings;
