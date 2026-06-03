import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import RootLayout from '../component/layout/Layout';
import Pagination from '../extra/Pagination';
import Table from '../extra/Table';
import NewTitle from '../extra/Title';
import Button from '../extra/Button';
import AddIcon from '@mui/icons-material/Add';
import { getStaff, toggleStaffStatus, deleteStaff } from '../store/staffSlice';
import { openDialog } from '../store/dialogueSlice';
import ToggleSwitch from '../extra/ToggleSwitch';
import Searching from '../extra/Searching';
import { IconEdit, IconTrash, IconKey, IconEye } from '@tabler/icons-react';
import StaffDialogue from '../component/staff/StaffDialogue';
import UpdatePasswordDialogue from '../component/staff/UpdatePasswordDialogue';
import PermissionViewDialogue from '../component/role/PermissionViewDialogue';
import { warningForText } from '../util/Alert';
import { toast } from 'react-toastify';
import { usePermission } from "../hooks/usePermission";
import moment from 'moment';


const staff = () => {
  const dispatch = useDispatch();
  const { can } = usePermission();

  const canCreate = can("Staff List", "Create");
  const canEdit = can("Staff List", "Edit");
  const canDelete = can("Staff List", "Delete");
  const canList = can("Staff List", "List");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [search, setSearch] = useState("");

  const { staff, totalStaff, isLoading, isFetched } = useSelector((state) => state.staff);
  const { dialogueType } = useSelector((state) => state.dialogue);


  

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      dispatch(getStaff({ page: page, size: size, search: search }));
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [dispatch, page, size, search]);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };

  const handleToggle = (row) => {

    dispatch(toggleStaffStatus(row._id));
  };


  const handleDelete = (row) => {

    warningForText("Are you sure you want to delete this Sub Admin?").then((result) => {
      if (result) {
        dispatch(deleteStaff(row._id));
      }
    });
  };

  const staffTable = [
    {
      Header: 'No',
      body: 'no',
      Cell: ({ index }) => (
        <span className="text-nowrap">
          {(page - 1) * size + parseInt(index) + 1}
        </span>
      ),
    },
    {
      Header: 'Name',
      body: 'name',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.name}</span>
      ),
    },
    {
      Header: 'Email',
      body: 'email',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.email}</span>
      ),
    },
    {
      Header: 'Role Name',
      body: 'role',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.role?.name || "N/A"}</span>
      ),
    },

    {
      Header: 'Last Login Ip',
      body: 'lastLoginIp',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.lastLoginIp || "-"}</span>
      ),
    },

    {
      Header: 'Last Login',
      body: 'lastLoginAt',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.lastLoginAt ? moment(row?.lastLoginAt).format("DD/MM/YYYY , hh:mm A") : "-"}</span>
      ),
    },

    {
      Header: 'Date',
      body: 'date',
      Cell: ({ row }) => (
        <span className="text-nowrap">{row?.createdAt ? moment(row?.createdAt).format("DD/MM/YYYY , hh:mm A") : "-"}</span>
      ),
    },

    ...(canEdit ? [
      {
        Header: 'Status',
        body: 'isActive',
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isActive}
            onChange={() => handleToggle(row)}
          />
        ),
      },
    ] : []),

    ...(canEdit || canDelete || canList
      ? [
        {
          Header: 'Action',
          body: 'action',
          Cell: ({ row }) => (
            <div className="action-buttons">
              {canList && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: 'viewPermission',
                        data: row,
                      })
                    );
                  }}
                >
                  <IconEye className="icon-style" />
                </button>
              )}

              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: 'staff',
                        data: row,
                      })
                    );
                  }}
                >
                  <IconEdit className="icon-style" />
                </button>
              )}

              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(
                      openDialog({
                        type: 'updatePassword',
                        data: row,
                      })
                    );
                  }}
                >
                  <IconKey className="icon-style" />
                </button>
              )}
              {canDelete && (
                <button
                  className="icon-btn"
                  onClick={() => handleDelete(row)}
                >
                  <IconTrash className="icon-style" />
                </button>
              )}
            </div>
          ),
        },
      ]
      : []),

  ];

  return (
    <>
      {dialogueType === 'staff' && (
        <StaffDialogue page={page} size={size} />
      )}
      {dialogueType === 'updatePassword' && (
        <UpdatePasswordDialogue page={page} size={size} />
      )}
      {dialogueType === 'viewPermission' && (
        <PermissionViewDialogue />
      )}
      <div className="userPage">
        <div className="user-table real-user mb-3">
          <div className="user-table-top">
            <div style={{ width: "100%" }}>
              <h5
                style={{
                  fontWeight: "600",
                  fontSize: "16px",
                  marginTop: "5px",
                  marginBottom: "4px",
                }}
              >
                Staff
              </h5>
            </div>
            <div className="col-12 col-md-8 d-flex flex-wrap justify-content-end gap-2 align-items-center">
              <div className="mr-3">
                <Searching
                  type="server"
                  placeholder="Search By Name, Email . . ."
                  actionShow={false}
                  serverSearching={(val) => {
                    setSearch(val || "");
                    setPage(1);
                  }}
                />
              </div>
              <div className="">
                <div className="new-fake-btn d-flex ">
                  {canCreate && (
                    <Button
                      btnIcon={<AddIcon />}
                      btnName={"New"}
                      onClick={() => {
                        dispatch(openDialog({ type: "staff" }));
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          {!isFetched ? (
            <div style={{ height: "200px" }} />
          ) : (
            <Table
              data={staff}
              mapData={staffTable}
              serverPerPage={size}
              serverPage={page}
              type={"server"}
            />
          )}
          <Pagination
            type={"server"}
            activePage={page}
            rowsPerPage={size}
            userTotal={totalStaff}
            setPage={setPage}
            handleRowsPerPage={handleRowsPerPage}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};

staff.getLayout = (page) => <RootLayout>{page}</RootLayout>;
export default staff;