import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllLanguages, toggleLanguage, deleteLanguage, downloadTranslationsCSV } from "../../store/languageSlice";
import { openDialog } from "../../store/dialogueSlice";
import Table from "../../extra/Table";
import Pagination from "../../extra/Pagination";
import Button from "../../extra/Button";
import Searching from "../../extra/Searching";
import ToggleSwitch from "../../extra/ToggleSwitch";
import AddIcon from "@mui/icons-material/Add";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { IconEdit, IconTrash, IconInfoCircle } from "@tabler/icons-react";
import { warning } from "../../util/Alert";
import { setToast } from "../../util/toastServices";
import { usePermission } from "../../hooks/usePermission";

const LanguageTable = () => {
    const dispatch = useDispatch();

    const { can } = usePermission();

    const canCreate = can("App Language", "Create");
    const canEdit = can("App Language", "Edit");
    const canDelete = can("App Language", "Delete");
    const canList = can("App Language", "List");



    const { languages, totalLanguages, isLoading, isFetched } = useSelector((state) => state.language);


    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);
    const [search, setSearch] = useState("");

    useEffect(() => {
        dispatch(getAllLanguages({ start: page, limit: size, search }));
    }, [dispatch, page, size, search]);

    const handlePageChange = (pageNumber) => {
        setPage(pageNumber);
    };

    const handleRowsPerPage = (value) => {
        setSize(value);
        setPage(1);
    };

    const handleToggleActive = (row) => {
        dispatch(toggleLanguage({ languageCode: row.languageCode, toggleType: 1 }));
    };

    const handleToggleDefault = (row) => {
        dispatch(toggleLanguage({ languageCode: row.languageCode, toggleType: 2 }));
    };

    const handleDelete = (row) => {
        warning().then((res) => {
            if (res) {
                dispatch(deleteLanguage(row.languageCode));
            }
        });
    };

    const handleDownloadCSV = () => {
        warning().then((res) => {
            if (res) {
                dispatch(downloadTranslationsCSV()).then((res) => {
                    if (res.payload) {
                        const url = window.URL.createObjectURL(new Blob([res.payload.data]));
                        const link = document.createElement("a");
                        link.href = url;
                        link.setAttribute("download", "translations.csv");
                        document.body.appendChild(link);
                        link.click();
                    }
                });
            }
        });
    };

    const columns = [
        {
            Header: "No",
            body: "no",
            Cell: ({ index }) => (page - 1) * size + index + 1,
        },
        {
            Header: "Icon",
            body: "languageIcon",
            Cell: ({ row }) => (
                <img
                    src={row?.languageIcon || "/images/defaultImageGlobal.png"}
                    alt="Icon"
                    style={{ width: "35px", height: "35px", objectFit: "cover", borderRadius: "4px" }}
                    onError={(e) => { e.target.src = "/images/defaultImageGlobal.png" }}
                />
            ),
        },
        {
            Header: "Title",
            body: "languageTitle",
            Cell: ({ row }) => <span className="text-capitalize">{row?.languageTitle}</span>,
        },
        {
            Header: "Code",
            body: "languageCode",
            Cell: ({ row }) => <span className="text-uppercase">{row?.languageCode}</span>,
        },
        {
            Header: "Localized Title",
            body: "localLanguageTitle",
            Cell: ({ row }) => <span className="text-capitalize">{row?.localLanguageTitle}</span>,
        },
        ...(canEdit ? [
            {
                Header: "Active",
                body: "isActive",
                Cell: ({ row }) => (
                    <ToggleSwitch
                        value={row?.isActive}
                        onChange={() => handleToggleActive(row)}
                    />
                ),
            }
        ] : []),
        ...(canEdit ? [
            {
                Header: "Default",
                body: "isDefault",
                Cell: ({ row }) => (
                    <ToggleSwitch
                        value={row?.isDefault}
                        onChange={() => handleToggleDefault(row)}
                    />
                ),
            }
        ] : []),
        {
            Header: "Errors",
            body: "errorCount",
            Cell: ({ row }) => <span style={{ color: row?.errorCount > 0 ? "red" : "green", fontWeight: "bold" }}>{row?.errorCount || 0}</span>,
        },
        ...((canEdit || canDelete) ? [
            {
                Header: "Action",
                body: "action",
                Cell: ({ row }) => (
                    <div className="action-buttons">
                        {canEdit && (
                            <button className="icon-btn" onClick={() => dispatch(openDialog({ type: "language", data: row }))}>
                                <IconEdit className="icon-style" />
                            </button>
                        )}
                        {canDelete && (
                            <button className="icon-btn" onClick={() => handleDelete(row)}>
                                <IconTrash className="icon-style" />
                            </button>
                        )}
                        {canEdit && (
                            <button className="icon-btn" onClick={() => dispatch(openDialog({ type: "translationInfo", data: row }))}>
                                <IconInfoCircle className="icon-style" />
                            </button>
                        )}
                    </div>
                ),
            }
        ] : [])
    ];

    return (
        <div className="user-table real-user mb-3">
            <div className="user-table-top">
                <div style={{ width: "100%" }}>
                    <h5 style={{ fontWeight: "600", fontSize: "16px", color: "#111827", marginTop: "5px", marginBottom: "4px" }}>
                        App Language
                    </h5>
                </div>
                <div className="col-10 d-flex justify-content-end align-items-center gap-2">
                    <div className="mr-3">
                        <Searching
                            type="server"
                            placeholder="Search by title or code..."
                            actionShow={false}
                            serverSearching={(val) => {
                                setSearch(val || "");
                                setPage(1);
                            }}
                        />
                    </div>
                    <div className="">
                        <div className="new-fake-btn d-flex gap-2 p-2">
                            {canCreate && (
                                <Button
                                    btnIcon={<AddIcon />}
                                    btnName={"Add Language"}
                                    onClick={() => dispatch(openDialog({ type: "language" }))}
                                />
                            )}
                            {canEdit && (
                                <Button
                                    btnIcon={<FileUploadIcon />}
                                    btnName={"Upload File"}
                                    newClass="upload-btn"
                                    onClick={() => dispatch(openDialog({ type: "uploadCSV" }))}
                                />
                            )}
                            <Button
                                btnIcon={<FileDownloadIcon />}
                                btnName={"Download File"}
                                newClass="download-btn"
                                onClick={handleDownloadCSV}
                            />
                        </div>
                    </div>
                </div>
            </div>
            {!isFetched ? (
                <div style={{ height: "200px" }} />
            ) : (
                <Table
                    data={languages}
                    mapData={columns}
                    serverPerPage={size}
                    serverPage={page}
                    type={"server"}
                />
            )}
            <Pagination
                type={"server"}
                activePage={page}
                rowsPerPage={size}
                userTotal={totalLanguages}
                setPage={setPage}
                handleRowsPerPage={handleRowsPerPage}
                handlePageChange={handlePageChange}
            />
        </div>
    );
};

export default LanguageTable;
