import { useDispatch, useSelector } from "react-redux";
import RootLayout from "../component/layout/Layout";
import { useEffect, useState } from "react";
import {
    deleteLanguage,
    toggleLanguageStatus,
    getLanguages,
} from "../store/webSeriesLanguageSlice";
import Pagination from "../extra/Pagination";
import Table from "../extra/Table";
import moment from "moment";
import Button from "../extra/Button";
import AddIcon from "@mui/icons-material/Add";
import LanguageDialogue from "../component/language/LanguageDialogue";
import { warningForText } from "../util/Alert";
import { toast } from "react-toastify";
import ToggleSwitch from "../extra/ToggleSwitch";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import WebSeriesLanguageDialogue from "../component/webSeriesLanguage/webSeriesLanguageDialogue";
import { usePermission } from "../hooks/usePermission";

const WebSeriesLanguage = () => {
    const dispatch = useDispatch();

    const { can } = usePermission();

    const canCreate = can("Web Series Language", "Create");
    const canEdit = can("Web Series Language", "Edit");
    const canDelete = can("Web Series Language", "Delete");
    const canList = can("Web Series Language", "List");



    const [page, setPage] = useState(1);
    const [size, setSize] = useState(20);
    const [data, setData] = useState([]);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(null);

    useEffect(() => {
        dispatch(getLanguages({ start: page, limit: size }));
    }, [page, size]);

    const { languages, total, isFetched } = useSelector((state) => state.webSeriesLanguage);

    useEffect(() => {
        setData(languages);
    }, [languages]);

    const handlePageChange = (pageNumber) => {
        setPage(pageNumber);
    };

    const handleRowsPerPage = (value) => {
        setPage(1);
        setSize(value);
    };

    const handleDeleteLanguage = (row) => {

        const data = warningForText(
            "Are you sure you want to delete this language?",
        );
        data
            .then((res) => {
                if (res) {
                    const id = row?._id;
                    dispatch(deleteLanguage({ languageId: id })).then((res) => {
                        if (res?.payload?.status) {
                            toast.success(res?.payload?.message);
                            setTimeout(() => {
                                dispatch(getLanguages({ start: page, limit: size }));
                            }, 700);
                        }
                    });
                }
            })
            .catch((err) => console.log(err));
    };

    const handleToggleStatus = (row) => {

        dispatch(toggleLanguageStatus({ languageId: row?._id })).then((res) => {
            if (res?.payload?.status) {
                toast.success(res?.payload?.message);
                dispatch(getLanguages({ start: page, limit: size }));
            } else {
                toast.error(res?.payload?.message);
            }
        });
    };

    const handleOpenDialog = (languageData = null) => {
        setSelectedLanguage(languageData);
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedLanguage(null);
    };

    const languageTable = [
        {
            Header: "NO",
            body: "no",
            Cell: ({ index }) => (
                <span className="text-nowrap">
                    {(page - 1) * size + parseInt(index) + 1}
                </span>
            ),
        },
        {
            Header: "Language Name",
            body: "name",
            Cell: ({ row }) => (
                <span className="text-capitalize cursorPointer text-nowrap">
                    {row?.name || "-"}
                </span>
            ),
        },
        // {
        //   Header: "Date",
        //   body: "date",
        //   Cell: ({ row }) => (
        //     <span className="text-capitalize cursorPointer">
        //       {moment(row?.createdAt).format("DD/MM/YYYY") || "-"}
        //     </span>
        //   ),
        // },
        {
            Header: "Date",
            body: "date",
            Cell: ({ row }) => (
                <span className="text-nowrap">
                    {row?.createdAt ? moment(row?.createdAt).format("DD/MM/YYYY , hh:mm A") : "-"}
                </span>
            ),
        },
        ...(canEdit ? [
            {
                Header: "Active",
                body: "isActive",
                Cell: ({ row }) => (
                    <ToggleSwitch
                        value={row?.isActive}
                        onChange={() => handleToggleStatus(row)}
                    />
                ),
            }
        ] : []),

        ...((canEdit || canDelete) ? [
            {
                Header: "Action",
                body: "action",
                Cell: ({ row }) => (
                    <div className="action-buttons">
                        {canEdit && (
                            <button
                                className="icon-btn"
                                onClick={() => {
                                    handleOpenDialog(row);
                                }}
                            >
                                <IconEdit className="icon-style" />
                            </button>
                        )}
                        {canDelete && (
                            <button
                                className="icon-btn"
                                onClick={() => handleDeleteLanguage(row)}
                            >
                                <IconTrash className="icon-style" />
                            </button>
                        )}
                    </div>
                ),
            },
        ] : []),

    ];

    return (
        <>
            {openDialog && (
                <WebSeriesLanguageDialogue
                    page={page}
                    size={size}
                    open={openDialog}
                    onClose={handleCloseDialog}
                    languageData={selectedLanguage}
                />
            )}
            <div className="">
                <div className="userPage">
                    <div className="user-table real-user mb-3">
                        <div className="user-table-top language-table-top">
                            <div style={{ width: "100%" }}>
                                <h5
                                    style={{
                                        fontWeight: "600",
                                        fontSize: "16px",
                                        color: "#111827",
                                        marginTop: "5px",
                                        marginBottom: "4px",
                                    }}
                                >
                                    Web Series Language
                                </h5>
                            </div>
                            <div className="col-6 d-flex justify-content-end">
                                {canCreate && (
                                    <div className="ms-auto">
                                        <div className="new-fake-btn d-flex">
                                            <Button
                                                btnIcon={<AddIcon />}
                                                btnName={"New"}
                                                onClick={() => {
                                                    handleOpenDialog();
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {!isFetched ? (
                            <div style={{ height: "200px" }} />
                        ) : (
                            <Table
                                data={data}
                                mapData={languageTable}
                                serverPerPage={size}
                                serverPage={page}
                                type={"server"}
                            />
                        )}
                        <Pagination
                            type={"server"}
                            activePage={page}
                            rowsPerPage={size}
                            userTotal={total}
                            setPage={setPage}
                            handleRowsPerPage={handleRowsPerPage}
                            handlePageChange={handlePageChange}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default WebSeriesLanguage;

WebSeriesLanguage.getLayout = function getLayout(page) {
    return <RootLayout>{page}</RootLayout>;
};
