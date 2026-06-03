"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/ReportReasons.module.css";
import SettingsCard from "../ui/SettingsCard";
import Button from "../ui/button";
import Input from "../ui/input";
import { Flag, Search, Plus, Pencil, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getReportSetting, deleteReportSetting } from "../../store/settingSlice";
import { openDialog } from "../../store/dialogueSlice";
import { warning } from "../../util/Alert";
import ReportReasonDialogue from "../reportreason/ReportReasonDialogue";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { usePermission } from "../../hooks/usePermission";

const ReportReasons = () => {
  const dispatch = useDispatch();
  const { settingData } = useSelector((state) => state.setting);

  const { can } = usePermission();
  const canCreate = can("reports", "Create");
  const canEdit = can("reports", "Edit");
  const canDelete = can("reports", "Delete");
  const canList = can("reports", "List");

  const { dialogueType } = useSelector((state) => state.dialogue);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    dispatch(getReportSetting());
  }, [dispatch]);

  const handleDelete = (row) => {
    const data = warning();
    data
      .then((res) => {
        if (res) {
          dispatch(deleteReportSetting(row?._id)).then((res) => {
            dispatch(getReportSetting());
          });
        }
      })
      .catch((err) => console.log(err));
  };

  const filteredReasons = (settingData || []).filter((r) => r?.title?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className={styles.wrapper}>
      {dialogueType === "reportreason" && <ReportReasonDialogue />}
      {dialogueType === "editreportreason" && <ReportReasonDialogue />}

      {/* Header */}
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Report Reasons</h2>
          <p className={styles.subtitle}>Manage predefined reasons for user reports</p>
        </div>
        {canCreate && (
          <Button
            className={styles.addBtn}
            onClick={() => {
              dispatch(openDialog({ type: "reportreason" }));
            }}
          >
            <Plus size={16} style={{ marginRight: 6 }} />
            Add Reason
          </Button>
        )}
      </div>

      <SettingsCard>
        {/* Search */}
        <div className={styles.searchWrapper}>
          <Search size={18} className={styles.searchIcon} />
          <Input placeholder="Search report reasons..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={styles.searchInput} />
        </div>

        {/* Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead className={styles.thead}>
              <tr>
                <th className={styles.th}>No</th>
                <th className={styles.th}>Title</th>
                {(canEdit || canDelete) && (
                  <th className={styles.th} style={{ textAlign: "right" }}>
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredReasons.length === 0 ? (
                <tr>
                  <td colSpan="3" className={styles.emptyState} style={{ textAlign: "center", padding: "40px" }}>
                    <p className={styles.emptyText}>No report reasons found</p>
                  </td>
                </tr>
              ) : (
                filteredReasons.map((reason, index) => (
                  <tr key={reason._id} className={index % 2 !== 0 ? styles.rowAlt : ""}>
                    <td className={styles.td}>#{index + 1}</td>
                    <td className={styles.td} style={{ fontWeight: 500 }}>
                      {reason.title}
                    </td>
                    {(canEdit || canDelete) && (
                      <td className={styles.td}>
                        <div className={styles.actions} style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                          <div className="action-buttons">
                            {canEdit && (
                              <button
                                className="icon-btn"
                                onClick={() => {
                                  dispatch(openDialog({ type: "editreportreason", data: reason }));
                                }}
                              >
                                <IconEdit className="icon-style" />
                              </button>
                            )}
                            {canDelete && (
                              <button className="icon-btn" onClick={() => handleDelete(reason)}>
                                <IconTrash className="icon-style" />
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </SettingsCard>
    </div>
  );
};

export default ReportReasons;
