"use client";

import React, { useState } from "react";
import styles from "../../styles/WithdrawSettings.module.css";
import SettingsCard from "../ui/SettingsCard";
import Button from "../ui/button";
import FormField from "../ui/FormField";
import Switch from "../ui/switch";
import { Wallet, Coins, DollarSign, ChevronRight } from "lucide-react";

const WithdrawSettings = () => {
  const [minWithdraw, setMinWithdraw] = useState("1000");

  const methods = [
    {
      id: 1,
      name: "PayPal",
      icon: "🅿️",
      details: ["PayPal Email Address"],
      enabled: true,
      createdAt: "06 August 2024",
    },
  ];

  return (
    <div className={styles.wrapper}>
      {/* Minimum Withdraw */}
      <div className={styles.grid2}>
        <SettingsCard
          title="Minimum Withdrawal"
          description="Set minimum coin balance required"
          icon={<Wallet size={18} />}
        >
          <FormField
            label="Minimum Coins"
            name="minWithdraw"
            type="number"
            value={minWithdraw}
            onChange={(e) => setMinWithdraw(e.target.value)}
            icon={<Coins size={18} />}
          />
        </SettingsCard>

        <div className={styles.infoBox}>
          <h3 className={styles.infoTitle}>
            <DollarSign size={18} color="#e83a57" />
            Conversion Rate
          </h3>

          <div className={styles.infoItem}>
            Current rate: <strong>100 coins = $1 USD</strong>
          </div>

          <div className={styles.infoItem}>
            Minimum withdrawal:{" "}
            <strong>
              {minWithdraw} coins = $
              {(parseInt(minWithdraw) / 100).toFixed(2)} USD
            </strong>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead className={styles.thead}>
            <tr>
              <th className={styles.th}>No</th>
              <th className={styles.th}>Image</th>
              <th className={styles.th}>Name</th>
              <th className={styles.th}>Details</th>
              <th className={styles.th}>Created</th>
              <th className={styles.th}>Active</th>
            </tr>
          </thead>
          <tbody>
            {methods.map((method, index) => (
              <tr key={method.id}>
                <td className={styles.td}>{index + 1}</td>
                <td className={styles.td}>
                  <div className={styles.iconBox}>{method.icon}</div>
                </td>
                <td className={`${styles.td} ${styles.nameCell}`}>
                  {method.name}
                </td>
                <td className={styles.td}>
                  {method.details.map((detail, idx) => (
                    <div key={idx} className={styles.detailItem}>
                      <ChevronRight size={14} />
                      {detail}
                    </div>
                  ))}
                </td>
                <td className={styles.td}>{method.createdAt}</td>
                <td className={styles.td}>
                  <Switch checked={method.enabled} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Save Button */}
      <div className={styles.saveWrapper}>
        <Button className={styles.pageBtnActive}>
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default WithdrawSettings;