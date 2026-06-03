import React, { useState, useEffect } from "react";
import styles from "../../styles/GlobalSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import FormField from "../ui/FormField";
import Switch from "../ui/switch";
import Button from "../ui/button";
import Label from "../ui/label";
import Textarea from "../ui/textarea";
import { RadioGroup, RadioGroupItem } from "../ui/RadioGroup";
import MultiSelectDropdown from "../ui/MultiSelectDropdown";
import { Settings2, Coins, Shield, Sparkles, Key, Video, Bell, Mail, Smartphone, Apple, Link, AlertCircle, CodeXml } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getSetting, updateSetting } from "../../store/settingSlice";
import { toast } from "react-toastify";

import InfoTooltip from "../../extra/InfoTooltip";
import {
  resendApiSetting,
  supportEmailSetting,
  nonVipAccessSetting,
  episodeDurationSetting,
  deeplinkSetting,
  appSettingContent,
  firebaseNotificationSetting
} from "../../extra/infoContent";
import { usePermission } from "../../hooks/usePermission";

const GlobalSettings = () => {
  const dispatch = useDispatch();
  const { setting } = useSelector((state) => state.setting);


  const { can } = usePermission();

  const canEdit = can("Setting", "Edit");

  const [freeEpisodesForNonVip, setFreeEpisodesForNonVip] = useState("");
  const [durationOfShorts, setDurationOfShorts] = useState("");
  const [privacyPolicyLink, setPrivacyPolicyLink] = useState("");
  const [privacyPolicyText, setPrivacyPolicyText] = useState("");
  const [firebaseKeyText, setFirebaseKeyText] = useState("");
  const [supportEmail, setSupportEmail] = useState("");
  const [resendApiKey, setResendApiKey] = useState("");
  const [appVersion, setAppVersion] = useState("");
  const [appiOSVersion, setAppiOSVersion] = useState("");
  const [androidAppLink, setAndroidAppLink] = useState("");
  const [iosAppLink, setIosAppLink] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [androidAssetLinks, setAndroidAssetLinks] = useState("");
  const [appleAppSiteAssociation, setAppleAppSiteAssociation] = useState("");

  useEffect(() => {
    if (setting) {
      setFreeEpisodesForNonVip(setting?.freeEpisodesForNonVip || "");
      setDurationOfShorts(setting?.durationOfShorts || "");
      setFirebaseKeyText(setting?.privateKey ? JSON.stringify(setting.privateKey, null, 2) : "");
      setPrivacyPolicyLink(setting?.privacyPolicyLink || "");
      setPrivacyPolicyText(setting?.termsOfUsePolicyLink || "");
      setSupportEmail(setting?.contactEmail || "");
      setResendApiKey(setting?.resendApiKey || "");
      setAppVersion(setting?.androidAppVersion || "");
      setAppiOSVersion(setting?.iosAppVersion || "");
      setAndroidAppLink(setting?.androidAppLink || "");
      setIosAppLink(setting?.iosAppLink || "");
      setWebsiteUrl(setting?.websiteUrl || "");
      setAndroidAssetLinks(
        setting?.androidAssetLinks
          ? typeof setting.androidAssetLinks === "string"
            ? setting.androidAssetLinks
            : JSON.stringify(setting.androidAssetLinks, null, 2)
          : ""
      );
      setAppleAppSiteAssociation(
        setting?.appleAppSiteAssociation
          ? typeof setting.appleAppSiteAssociation === "string"
            ? setting.appleAppSiteAssociation
            : JSON.stringify(setting.appleAppSiteAssociation, null, 2)
          : ""
      );
    }
  }, [setting]);

  const original = {
    freeEpisodesForNonVip: setting?.freeEpisodesForNonVip,
    durationOfShorts: setting?.durationOfShorts,
    privacyPolicyLink: setting?.privacyPolicyLink,
    termsOfUsePolicyLink: setting?.termsOfUsePolicyLink,
    privateKey: setting?.privateKey ? JSON.stringify(setting.privateKey, null, 2) : "",
    contactEmail: setting?.contactEmail,
    resendApiKey: setting?.resendApiKey,
    androidAppVersion: setting?.androidAppVersion,
    iosAppVersion: setting?.iosAppVersion,
    androidAppLink: setting?.androidAppLink,
    iosAppLink: setting?.iosAppLink,
    websiteUrl: setting?.websiteUrl,
    androidAssetLinks: setting?.androidAssetLinks
      ? typeof setting.androidAssetLinks === "string"
        ? setting.androidAssetLinks
        : JSON.stringify(setting.androidAssetLinks, null, 2)
      : "",
    appleAppSiteAssociation: setting?.appleAppSiteAssociation
      ? typeof setting.appleAppSiteAssociation === "string"
        ? setting.appleAppSiteAssociation
        : JSON.stringify(setting.appleAppSiteAssociation, null, 2)
      : "",
  };

  const handleSave = () => {


    const changes = {};

    if (freeEpisodesForNonVip !== original.freeEpisodesForNonVip) changes.freeEpisodesForNonVip = freeEpisodesForNonVip;
    if (durationOfShorts !== original.durationOfShorts) changes.durationOfShorts = durationOfShorts;
    if (privacyPolicyLink !== original.privacyPolicyLink) changes.privacyPolicyLink = privacyPolicyLink;
    if (privacyPolicyText !== original.termsOfUsePolicyLink) changes.termsOfUsePolicyLink = privacyPolicyText;
    if (firebaseKeyText !== original.privateKey) changes.privateKey = firebaseKeyText;
    if (supportEmail !== original.contactEmail) changes.contactEmail = supportEmail;
    if (resendApiKey !== original.resendApiKey) changes.resendApiKey = resendApiKey;
    if (appVersion !== original.androidAppVersion) changes.androidAppVersion = appVersion;
    if (appiOSVersion !== original.iosAppVersion) changes.iosAppVersion = appiOSVersion;
    if (androidAppLink !== original.androidAppLink) changes.androidAppLink = androidAppLink;
    if (iosAppLink !== original.iosAppLink) changes.iosAppLink = iosAppLink;
    if (websiteUrl !== original.websiteUrl) changes.websiteUrl = websiteUrl;

    if (androidAssetLinks !== original.androidAssetLinks) {
      try {
        const parsed = JSON.parse(androidAssetLinks);
        if (!Array.isArray(parsed)) return toast.error("Android Asset Links must be a JSON array");
        changes.androidAssetLinks = androidAssetLinks;
      } catch (e) {
        return toast.error("Invalid JSON format for Android Asset Links");
      }
    }

    if (appleAppSiteAssociation !== original.appleAppSiteAssociation) {
      if (!appleAppSiteAssociation.trim()) return toast.error("Apple App Site Association is required");
      try {
        const parsed = JSON.parse(appleAppSiteAssociation);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          return toast.error("Apple App Site Association must be a JSON object");
        }
        if (!parsed.applinks || !parsed.applinks.apps || !parsed.applinks.details) {
          return toast.error("Apple App Site Association structure is invalid.");
        }
        changes.appleAppSiteAssociation = appleAppSiteAssociation;
      } catch (e) {
        return toast.error("Invalid JSON format for Apple App Site Association");
      }
    }

    if (Object.keys(changes).length === 0) return toast.info("No changes made");

    const payload = {
      settingId: setting?._id,
      ...changes,
    };

    dispatch(updateSetting(payload)).then((res) => {
      if (res?.payload?.status) {
        dispatch(getSetting());
      }
    });
  };

  return (
    <div className={styles.wrapper}>
      {/* App Configuration */}
      <SettingsCard
        title="App Configuration"
        icon={<Settings2 size={18} />}
        action={<InfoTooltip title="App Setting" content={appSettingContent} />}
      >
        <div className={styles.grid2}>
          <FormField
            label="Privacy Policy Link"
            value={privacyPolicyLink}
            onChange={(e) => setPrivacyPolicyLink(e.target.value)}
            placeholder="https://example.com/privacy"
          />
          <FormField
            label="Terms and Condition"
            value={privacyPolicyText}
            onChange={(e) => setPrivacyPolicyText(e.target.value)}
            placeholder="https://example.com/terms"
          />
          <FormField
            label="Android App Version"
            value={appVersion}
            onChange={(e) => setAppVersion(e.target.value)}
            placeholder="1.0.0"
          />
          <FormField
            label="iOS App Version"
            value={appiOSVersion}
            onChange={(e) => setAppiOSVersion(e.target.value)}
            placeholder="1.0.0"
          />
          <FormField
            label="Android App Link"
            value={androidAppLink}
            onChange={(e) => setAndroidAppLink(e.target.value)}
            placeholder="https://play.google.com/..."
            icon={<Smartphone size={16} />}
          />
          <FormField
            label="iOS App Link"
            value={iosAppLink}
            onChange={(e) => setIosAppLink(e.target.value)}
            placeholder="https://apps.apple.com/..."
            icon={<Apple size={16} />}
          />
          <FormField
            label="Website URL"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://example.com"
            icon={<CodeXml size={16} />}
          />
        </div>
      </SettingsCard>

      {/* Email Settings */}
      <div className={styles.grid2}>
        <SettingsCard
          title="Email Setting"
          icon={<Mail size={18} />}
          action={<InfoTooltip title="Email Setting" content={resendApiSetting} />}
        >
          <FormField
            label="Resend Api Key"
            value={resendApiKey}
            onChange={(e) => setResendApiKey(e.target.value)}
            placeholder="re_xxxxxxxxx"
          />
        </SettingsCard>

        <SettingsCard
          title="Support Email"
          icon={<Mail size={18} />}
          action={<InfoTooltip title="Support Email Setting" content={supportEmailSetting} />}
        >
          <FormField
            label="Support Email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            placeholder="support@example.com"
          />
        </SettingsCard>
      </div>

      {/* Access Settings */}
      <div className={styles.grid2}>
        <SettingsCard
          title="Non-VIP Access"
          icon={<Shield size={18} />}
          action={<InfoTooltip title="Non-VIP Access Setting" content={nonVipAccessSetting} />}
        >
          <FormField
            label="Free Episodes For Non Vip"
            value={freeEpisodesForNonVip}
            onChange={(e) => setFreeEpisodesForNonVip(e.target.value)}
            placeholder="5"
          />
        </SettingsCard>

        <SettingsCard
          title="Episode Duration"
          icon={<Video size={18} />}
          action={<InfoTooltip title="Episode Duration Setting" content={episodeDurationSetting} />}
        >
          <FormField
            label="Shorts Duration (Seconds)"
            value={durationOfShorts}
            onChange={(e) => setDurationOfShorts(e.target.value)}
            placeholder="60"
          />
        </SettingsCard>
      </div>

      {/* Deeplink Settings */}
      <SettingsCard
        title="Deeplink Setting"
        icon={<Link size={18} />}
        action={<InfoTooltip title="Deeplink Setting" content={deeplinkSetting} />}
      >
        <div className={styles.grid2}>
          <div className={styles.textareaWrapper}>
            <Label>Android Asset Links (JSON Array)</Label>
            <Textarea
              rows={8}
              value={androidAssetLinks}
              onChange={(e) => setAndroidAssetLinks(e.target.value)}
              placeholder="[]"
              className={styles.textarea}
            />
          </div>
          <div className={styles.textareaWrapper}>
            <Label>Apple App Site Association (JSON Object)</Label>
            <Textarea
              rows={8}
              value={appleAppSiteAssociation}
              onChange={(e) => setAppleAppSiteAssociation(e.target.value)}
              placeholder="{}"
              className={styles.textarea}
            />
          </div>
        </div>
      </SettingsCard>

      {/* Firebase */}
      <SettingsCard
        title="Firebase Notification"
        icon={<Bell size={18} />}
        action={<InfoTooltip title="Firebase Notification Setting" content={firebaseNotificationSetting} />}
      >
        <div className={styles.textareaWrapper}>
          <Label>Private Key JSON</Label>
          <Textarea
            rows={10}
            value={firebaseKeyText}
            onChange={(e) => setFirebaseKeyText(e.target.value)}
            placeholder="{ ... }"
            className={styles.textarea}
          />
        </div>
      </SettingsCard>

      {/* Save */}
      {canEdit && (
        <div className={styles.saveWrapper}>
          <Button onClick={handleSave} size="lg">Save Changes</Button>
        </div>
      )}

    </div>
  );
};

export default GlobalSettings;
