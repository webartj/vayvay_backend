"use client";

import React, { useState, useEffect } from "react";
import styles from "../../styles/ReportReasons.module.css"; // Reusing styles for consistent table UI
import SettingsCard from "../ui/SettingsCard";
import Button from "../ui/button";
import Input from "../ui/input";
import { Search, Plus, Pencil, Trash2, CircleDollarSign } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getCurrency, deleteCurrency, handleDefaultCurrency } from "../../store/currencySlice";
import { openDialog } from "../../store/dialogueSlice";
import { warning } from "../../util/Alert";
import CurrencyDialogue from "../currency/CurrencyDialogue";
import Switch from "../ui/switch";
import dayjs from "dayjs";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { usePermission } from "../../hooks/usePermission";
import { toast } from "react-toastify";

const CurrencySettings = () => {
    const dispatch = useDispatch();
    const { currency } = useSelector((state) => state.currency);


    const { can } = usePermission();
    const canCreate = can("currency", "Create");
    const canEdit = can("currency", "Edit");
    const canDelete = can("currency", "Delete");

    const { dialogueType } = useSelector((state) => state.dialogue);

    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(100); // Fetch all for demo or match existing pagination

    useEffect(() => {
        dispatch(getCurrency({ page, size }));
    }, [dispatch, page, size]);

    const handleDelete = (row) => {

        const data = warning();
        data.then((res) => {
            if (res) {
                dispatch(deleteCurrency(row?._id)).then((res) => {
                    dispatch(getCurrency({ page, size }));
                });
            }
        }).catch((err) => console.log(err));
    };

    const handleSetDefault = (id) => {

        dispatch(handleDefaultCurrency(id)).then((res) => {
            toast.success(res?.payload?.message)
            dispatch(getCurrency({ page, size }));
        });
    };

    const filteredCurrency = (currency || []).filter(
        c => c?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c?.currencyCode?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className={styles.wrapper}>
            {dialogueType === "currency" && <CurrencyDialogue page={page} size={size} />}

            {/* Header */}
            <div className={styles.header}>
                <div>
                    <h2 className={styles.title}>Currency Settings</h2>
                    <p className={styles.subtitle}>
                        Manage currencies and set the default one for your platform
                    </p>
                </div>
                {canCreate && (
                    <Button
                        className={styles.addBtn}
                        onClick={() => {

                            dispatch(openDialog({ type: "currency" }));
                        }}
                    >
                        <Plus size={16} style={{ marginRight: 6 }} />
                        Add Currency
                    </Button>
                )}

            </div>

            <SettingsCard>
                {/* Search */}
                <div className={styles.searchWrapper}>
                    <Search size={18} className={styles.searchIcon} />
                    <Input
                        placeholder="Search currency by name or code..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>

                {/* Table */}
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead className={styles.thead}>
                            <tr>
                                <th className={styles.th}>No</th>
                                <th className={styles.th}>Name</th>
                                <th className={styles.th}>Symbol</th>
                                <th className={styles.th}>Code</th>
                                <th className={styles.th}>Country</th>
                                <th className={styles.th}>Default</th>
                                <th className={styles.th}>Created At</th>
                                {(canEdit || canDelete) && (
                                    <th className={styles.th} style={{ textAlign: "right" }}>
                                        Actions
                                    </th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCurrency.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className={styles.emptyState} style={{ textAlign: 'center', padding: '40px' }}>
                                       
                                        <p className={styles.emptyText}>No currencies found</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredCurrency.map((curr, index) => (
                                    <tr
                                        key={curr._id}
                                        className={index % 2 !== 0 ? styles.rowAlt : ""}
                                    >
                                        <td className={styles.td}>#{index + 1}</td>
                                        <td className={styles.td} style={{ fontWeight: 500 }}>
                                            {curr.name}
                                        </td>
                                        <td className={styles.td}>{curr.symbol}</td>
                                        <td className={styles.td}>{curr.currencyCode}</td>
                                        <td className={styles.td}>{curr.countryCode}</td>
                                        <td className={styles.td}>
                                            <Switch
                                                checked={curr.isDefault}
                                                disabled={curr.isDefault || !canEdit}
                                                onCheckedChange={() => handleSetDefault(curr._id)}
                                            />
                                        </td>
                                        <td className={styles.td}>
                                            {dayjs(curr.createdAt).format("DD-MM-YYYY , h:mm A")}
                                        </td>
                                        {(canEdit || canDelete) && (
                                            <td className={styles.td}>
                                                <div className={styles.actions} style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>

                                                    <div className="action-buttons">
                                                        {canEdit && (
                                                            <button
                                                                className="icon-btn"
                                                                onClick={() => {

                                                                    dispatch(openDialog({ type: "currency", data: curr }));
                                                                }}
                                                            >
                                                                <IconEdit className="icon-style" />
                                                            </button>
                                                        )}
                                                        {canDelete && (
                                                            <button
                                                                className="icon-btn"
                                                                onClick={() => handleDelete(curr)}
                                                            >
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

export default CurrencySettings;
