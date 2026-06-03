"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/PaymentSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import FormField from "../ui/FormField";
import Button from "../ui/button";
import Switch from "../ui/switch";
import { Smartphone, CreditCard, Globe, Banknote, CircleDollarSign, Wallet, Waves } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getSetting, updateSetting, handleSwitchUpdate } from "../../store/settingSlice";

import InfoTooltip from "../../extra/InfoTooltip";
import { flutterWaveContent, googlePlayContent, razorpayContent, stripeContent, paystackContent, cashfreeContent, paypalContent } from "../../extra/infoContent";
import { usePermission } from "../../hooks/usePermission";
import { toast } from "react-toastify";
import { apiInstanceFetch } from "../../util/ApiInstance";
import PaymentRestrictionsDialog from "./PaymentRestrictionsDialog";

const PaymentSettings = () => {
  const dispatch = useDispatch();
  const { setting } = useSelector((state) => state.setting);


  const { can } = usePermission();
  const canEdit = can("Setting", "Edit");

  const [razorPayId, setRazorPayId] = useState("");
  const [razorSecretKey, setRazorSecretKey] = useState("");
  const [stripePublishableKey, setStripePublishableKey] = useState("");
  const [stripeSecretKey, setStripeSecretKey] = useState("");
  const [flutterWaveId, setFlutterWaveId] = useState("");
  const [paystackPublicKey, setPaystackPublicKey] = useState("");
  const [paystackSecretKey, setPaystackSecretKey] = useState("");
  const [cashfreeClientId, setCashfreeClientId] = useState("");
  const [cashfreeClientSecret, setCashfreeClientSecret] = useState("");
  const [paypalClientId, setPaypalClientId] = useState("");
  const [paypalSecretKey, setPaypalSecretKey] = useState("");

  const [isCheckedOnce, setIsCheckedOnce] = useState(false);
  const [isPaymentAllowed, setIsPaymentAllowed] = useState(null);
  const [openPaymentRestrictionDialog, setOpenPaymentRestrictionDialog] = useState(false);

  useEffect(() => {
    if (setting) {
      setRazorPayId(setting?.razorPayId || "");
      setRazorSecretKey(setting?.razorSecretKey || "");
      setStripePublishableKey(setting?.stripePublishableKey || "");
      setStripeSecretKey(setting?.stripeSecretKey || "");
      setFlutterWaveId(setting?.flutterWaveId || "");
      setPaystackPublicKey(setting?.paystackPublicKey || "");
      setPaystackSecretKey(setting?.paystackSecretKey || "");
      setCashfreeClientId(setting?.cashfreeClientId || "");
      setCashfreeClientSecret(setting?.cashfreeClientSecret || "");
      setPaypalClientId(setting?.paypalClientId || "");
      setPaypalSecretKey(setting?.paypalSecretKey || "");
    }
  }, [setting]);


  const checkPaymentSettingsAllowed = async () => {



    if (isCheckedOnce) return isPaymentAllowed === true;

    try {
      const res = await apiInstanceFetch.get(
        `api/admin/setting/activatePurchaseCode`
      );

      const status = res?.status === true;
      const allowPaymentSettings =
        res?.allowPaymentSettings === true ||
        res?.data?.allowPaymentSettings === true;

      const allowed = status && allowPaymentSettings;

      setIsCheckedOnce(true);
      setIsPaymentAllowed(allowed);

      if (!allowed) {
        setOpenPaymentRestrictionDialog(true);
      }

      return allowed;
    } catch (e) {
      return false;
    }
  };


  const handlePaymentToggle = async (type) => {


    if (isCheckedOnce) {
      if (isPaymentAllowed) {
        return handleToggle(type);
      }
      return setOpenPaymentRestrictionDialog(true);
    }

    const allowed = await checkPaymentSettingsAllowed();
    if (allowed) {
      return handleToggle(type);
    }
  };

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

  // const handleSave = () => {
  //   
  //   const payload = {
  //     settingId: setting?._id,
  //     razorPayId,
  //     razorSecretKey,
  //     stripePublishableKey,
  //     stripeSecretKey,
  //     flutterWaveId,
  //     paystackPublicKey,
  //     paystackSecretKey,
  //     cashfreeClientId,
  //     cashfreeClientSecret,
  //     paypalClientId,
  //     paypalSecretKey,
  //   };
  //   dispatch(updateSetting(payload)).then((res) => {
  //     if (res?.payload?.status) {
  //       dispatch(getSetting());
  //     }
  //   });
  // };

  const handleSave = () => {


    const updatedFields = {};

    if (razorPayId !== (setting?.razorPayId || "")) updatedFields.razorPayId = razorPayId;
    if (razorSecretKey !== (setting?.razorSecretKey || "")) updatedFields.razorSecretKey = razorSecretKey;

    if (stripePublishableKey !== (setting?.stripePublishableKey || "")) updatedFields.stripePublishableKey = stripePublishableKey;
    if (stripeSecretKey !== (setting?.stripeSecretKey || "")) updatedFields.stripeSecretKey = stripeSecretKey;

    if (flutterWaveId !== (setting?.flutterWaveId || "")) updatedFields.flutterWaveId = flutterWaveId;

    if (paystackPublicKey !== (setting?.paystackPublicKey || "")) updatedFields.paystackPublicKey = paystackPublicKey;
    if (paystackSecretKey !== (setting?.paystackSecretKey || "")) updatedFields.paystackSecretKey = paystackSecretKey;

    if (cashfreeClientId !== (setting?.cashfreeClientId || "")) updatedFields.cashfreeClientId = cashfreeClientId;
    if (cashfreeClientSecret !== (setting?.cashfreeClientSecret || "")) updatedFields.cashfreeClientSecret = cashfreeClientSecret;

    if (paypalClientId !== (setting?.paypalClientId || "")) updatedFields.paypalClientId = paypalClientId;
    if (paypalSecretKey !== (setting?.paypalSecretKey || "")) updatedFields.paypalSecretKey = paypalSecretKey;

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

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid2}>
        {/* Razorpay */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CreditCard size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Razorpay</h3>
                <p className={styles.subText}>A popular payment gateway used for processing payments in India.</p>
              </div>
            </div>
            <InfoTooltip title="Razorpay Setting" content={razorpayContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="Razor Pay Id"
              value={razorPayId}
              onChange={(e) => setRazorPayId(e.target.value)}
              placeholder="rzp_live_xxxxxxxxx"
            />

            <FormField
              label="Razor Secret Key"
              value={razorSecretKey}
              onChange={(e) => setRazorSecretKey(e.target.value)}
              placeholder="Enter secret key"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.razorPaySwitch}
                  onCheckedChange={() => handlePaymentToggle("razorPaySwitch")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.razorpayIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("razorpayIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>

        {/* Stripe */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Globe size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Stripe</h3>
                <p className={styles.subText}>Secure global payment gateway for online payments.</p>
              </div>
            </div>
            <InfoTooltip title="Stripe Setting" content={stripeContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="Stripe Publishable Key"
              value={stripePublishableKey}
              onChange={(e) => setStripePublishableKey(e.target.value)}
              placeholder="pk_live_xxxxxxxxx"
            />

            <FormField
              label="Stripe Secret Key"
              value={stripeSecretKey}
              onChange={(e) => setStripeSecretKey(e.target.value)}
              placeholder="sk_live_xxxxxxxxx"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.stripeSwitch}
                  onCheckedChange={() => handlePaymentToggle("stripeSwitch")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.stripeIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("stripeIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>



        {/* Paystack */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Banknote size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Paystack</h3>
                <p className={styles.subText}>Secure payment gateway widely used in Nigeria, Ghana, and other African countries.</p>
              </div>
            </div>
            <InfoTooltip title="Paystack Setting" content={paystackContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="Paystack Public Key"
              value={paystackPublicKey}
              onChange={(e) => setPaystackPublicKey(e.target.value)}
              placeholder="pk_live_xxxxxxxxx"
            />

            <FormField
              label="Paystack Secret Key"
              value={paystackSecretKey}
              onChange={(e) => setPaystackSecretKey(e.target.value)}
              placeholder="sk_live_xxxxxxxxx"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.paystackAndroidEnabled}
                  onCheckedChange={() => handlePaymentToggle("paystackAndroidEnabled")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.paystackIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("paystackIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>

        {/* Cashfree */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CircleDollarSign size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Cashfree</h3>
                <p className={styles.subText}>Payment gateway for accepting payments and managing payouts in India.</p>
              </div>
            </div>
            <InfoTooltip title="Cashfree Setting" content={cashfreeContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="Cashfree Client Id"
              value={cashfreeClientId}
              onChange={(e) => setCashfreeClientId(e.target.value)}
              placeholder="Enter client id"
            />

            <FormField
              label="Cashfree Client Secret"
              value={cashfreeClientSecret}
              onChange={(e) => setCashfreeClientSecret(e.target.value)}
              placeholder="Enter client secret"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.cashfreeAndroidEnabled}
                  onCheckedChange={() => handlePaymentToggle("cashfreeAndroidEnabled")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.cashfreeIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("cashfreeIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>

        {/* PayPal */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Wallet size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>PayPal</h3>
                <p className={styles.subText}>Widely used global payment gateway for online payments.</p>
              </div>
            </div>
            <InfoTooltip title="PayPal Setting" content={paypalContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="PayPal Client Id"
              value={paypalClientId}
              onChange={(e) => setPaypalClientId(e.target.value)}
              placeholder="Enter client id"
            />

            <FormField
              label="PayPal Secret Key"
              value={paypalSecretKey}
              onChange={(e) => setPaypalSecretKey(e.target.value)}
              placeholder="Enter secret key"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.paypalAndroidEnabled}
                  onCheckedChange={() => handlePaymentToggle("paypalAndroidEnabled")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.paypalIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("paypalIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>

        {/* Flutterwave */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Waves size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Flutterwave</h3>
                <p className={styles.subText}>Payment gateway for accepting payments in Africa and globally.</p>
              </div>
            </div>
            <InfoTooltip title="Flutterwave Setting" content={flutterWaveContent} />
          </div>

          <div className={styles.sectionSpacing}>
            <FormField
              label="Flutter Wave Id"
              value={flutterWaveId}
              onChange={(e) => setFlutterWaveId(e.target.value)}
              placeholder="FLWPUBK-xxxxxxxxxxxxxxxxxxxxxxxx"
            />

            <div className={styles.platformGrid}>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>Android Enabled</span>
                </div>
                <Switch
                  checked={setting?.flutterWaveSwitch}
                  onCheckedChange={() => handlePaymentToggle("flutterWaveSwitch")}
                  disabled={!canEdit}
                />
              </div>
              <div className={styles.platformBox}>
                <div className={styles.platformLeft}>
                  <Smartphone size={16} color="#667085" />
                  <span className={styles.platformLabel}>iOS Enabled</span>
                </div>
                <Switch
                  checked={setting?.flutterwaveIosEnabled}
                  onCheckedChange={() => handlePaymentToggle("flutterwaveIosEnabled")}
                  disabled={!canEdit}
                />
              </div>
            </div>
          </div>
        </SettingsCard>

        {/* In-App Purchase */}
        <SettingsCard>
          <div className={styles.gatewayHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div className={styles.gatewayInfo} style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <div className={styles.iconCircle} style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#f9f5f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Smartphone size={24} color="#e83a57" />
              </div>
              <div>
                <h3 className={styles.title}>Google Play</h3>
                <p className={styles.subText}>Official Android platform for handling in-app purchases and subscriptions.</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* <InfoTooltip title="Google Play Setting" content={googlePlayContent} /> */}
              <Switch
                checked={setting?.googlePlaySwitch}
                onCheckedChange={() => handlePaymentToggle("googlePlaySwitch")}
                disabled={!canEdit}
              />
            </div>
          </div>
        </SettingsCard>
      </div>

      {canEdit && (
        <div className={styles.saveWrapper}>
          <Button onClick={handleSave} size="lg">Save Changes</Button>
        </div>
      )}

      <PaymentRestrictionsDialog
        open={openPaymentRestrictionDialog}
        onClose={() => setOpenPaymentRestrictionDialog(false)}
      />

    </div>
  );
};

export default PaymentSettings;
