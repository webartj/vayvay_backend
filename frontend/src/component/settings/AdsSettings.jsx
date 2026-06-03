"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/AdsSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import Button from "../ui/button";
import Switch from "../ui/switch";
import FormField from "../ui/FormField";
import { Megaphone, Smartphone, Apple } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getSetting, updateSetting, handleSwitchUpdate } from "../../store/settingSlice";

import InfoTooltip from "../../extra/InfoTooltip";
import { androidAdsContent, iosAdsContent } from "../../extra/infoContent";
import { usePermission } from "../../hooks/usePermission";
import { toast } from "react-toastify";

const AdsSettings = () => {
  const dispatch = useDispatch();
  const { setting } = useSelector((state) => state.setting);


  const { can } = usePermission();

  const canEdit = can("Setting", "Edit");

  const [androidGoogleReward, setAndroidGoogleReward] = useState("");
  const [androidGoogleNative, setAndroidGoogleNative] = useState("");
  const [iosGoogleReward, setIosGoogleReward] = useState("");
  const [iosGoogleNative, setIosGoogleNative] = useState("");

  useEffect(() => {
    if (setting) {
      setAndroidGoogleReward(setting?.android?.google?.reward || "");
      setAndroidGoogleNative(setting?.android?.google?.native || "");
      setIosGoogleReward(setting?.ios?.google?.reward || "");
      setIosGoogleNative(setting?.ios?.google?.native || "");
    }
  }, [setting]);

  const handleToggle = (type) => {

    const payload = {
      settingId: setting?._id,
      type: type,
    };
    dispatch(handleSwitchUpdate(payload)).then((res) => {
      if (res?.payload?.status) {
        dispatch(getSetting());
      }
    });
  };

  // const handleSaveIds = () => {
  //   

  //   const payload = {
  //     settingId: setting?._id,
  //     androidGoogleReward,
  //     androidGoogleNative,
  //     iosGoogleReward,
  //     iosGoogleNative,
  //   };

  //   dispatch(updateSetting(payload)).then((res) => {
  //     if (res?.payload?.status) {
  //       dispatch(getSetting());
  //     }
  //   });
  // };

  const handleSaveIds = () => {


    let updatedFields = {};

    if (androidGoogleReward !== (setting?.android?.google?.reward || "")) {
      updatedFields.androidGoogleReward = androidGoogleReward;
    }

    if (androidGoogleNative !== (setting?.android?.google?.native || "")) {
      updatedFields.androidGoogleNative = androidGoogleNative;
    }

    if (iosGoogleReward !== (setting?.ios?.google?.reward || "")) {
      updatedFields.iosGoogleReward = iosGoogleReward;
    }

    if (iosGoogleNative !== (setting?.ios?.google?.native || "")) {
      updatedFields.iosGoogleNative = iosGoogleNative;
    }

    // If no changes made
    if (Object.keys(updatedFields).length === 0) {
      toast.info("No changes made");

      return;
    }

    // Always include settingId
    updatedFields.settingId = setting?._id;

    dispatch(updateSetting(updatedFields)).then((res) => {
      if (res?.payload?.status) {
        dispatch(getSetting());
      }
    });
  };

  return (
    <div className={styles.wrapper}>
      {/* Global Toggle */}
      {/* <SettingsCard title="Ads Configuration" icon={<Megaphone size={18} />}>
        <div className={styles.rowBetween}>
          <div>
            <h3 className={styles.title}>Google Ads Enable</h3>
            <p className={styles.subText}>Enable or disable Google Ads across the application (googlePlaySwitch)</p>
          </div>
          <div className={styles.platformToggles}>
            <Switch
              checked={setting?.googlePlaySwitch}
              onCheckedChange={() => handleToggle("googlePlaySwitch")}
            />
          </div>
        </div>
      </SettingsCard> */}

      <div className={styles.grid2}>
        {/* Android Configuration */}
        <SettingsCard
          title="Android Ads"
          icon={<Smartphone size={18} />}
          action={<InfoTooltip title="Android Ads Setting" content={androidAdsContent} />}
        >
          <div className={styles.platformContent}>
            <FormField
              label="Android Google Reward ID"
              value={androidGoogleReward}
              onChange={(e) => setAndroidGoogleReward(e.target.value)}
              placeholder="ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx"
            />
            <FormField
              label="Android Google Native ID"
              value={androidGoogleNative}
              onChange={(e) => setAndroidGoogleNative(e.target.value)}
              placeholder="ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx"
            />
          </div>
        </SettingsCard>

        {/* iOS Configuration */}
        <SettingsCard
          title="iOS Ads"
          icon={<Apple size={18} />}
          action={<InfoTooltip title="iOS Ads Setting" content={iosAdsContent} />}
        >
          <div className={styles.platformContent}>
            <FormField
              label="iOS Google Reward ID"
              value={iosGoogleReward}
              onChange={(e) => setIosGoogleReward(e.target.value)}
              placeholder="ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx"
            />
            <FormField
              label="iOS Google Native ID"
              value={iosGoogleNative}
              onChange={(e) => setIosGoogleNative(e.target.value)}
              placeholder="ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx"
            />
          </div>
        </SettingsCard>
      </div>

      {canEdit && (
        <div className={styles.saveWrapper}>
          <Button onClick={handleSaveIds} size="lg">Save Ad IDs</Button>
        </div>
      )}
    </div>
  );
};

export default AdsSettings;
