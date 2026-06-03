import React, { useEffect, useState } from 'react';
import RootLayout from '../component/layout/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { getRoles, deleteRole, toggleRoleStatus } from '../store/roleSlice';
import { openDialog } from '../store/dialogueSlice';
import Table from '../extra/Table';
import Pagination from '../extra/Pagination';
import Button from '../extra/Button';
import ToggleSwitch from '../extra/ToggleSwitch';
import Searching from '../extra/Searching';
import { IconEdit, IconTrash, IconEye } from '@tabler/icons-react';
import AddIcon from '@mui/icons-material/Add';
import { warning } from '../util/Alert';
import RoleDialogue from '../component/role/RoleDialogue';
import PermissionViewDialogue from '../component/role/PermissionViewDialogue';
import { usePermission } from "../hooks/usePermission";

const Roles = () => {
  const dispatch = useDispatch();
  const { can } = usePermission();

  const canCreate = can("Access Role", "Create");
  const canEdit = can("Access Role", "Edit");
  const canDelete = can("Access Role", "Delete");
  const canList = can("Access Role", "List");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const [search, setSearch] = useState("");
  const { roles, totalRoles, isFetched } = useSelector((state) => state.roles);
  const { dialogueType } = useSelector((state) => state.dialogue);


  useEffect(() => {
    dispatch(getRoles({ page: page, size: size, search: search }));
  }, [dispatch, page, size, search]);

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };

  const handleToggleStatus = (id) => {

    dispatch(toggleRoleStatus(id));
  };


  const handleDelete = (id) => {

    warning().then((res) => {
      if (res) {
        dispatch(deleteRole(id));
      }
    });
  };

  const roleTableColumns = [
    {
      Header: 'No',
      body: 'no',
      Cell: ({ index }) => (
        <span>{(page - 1) * size + parseInt(index) + 1}</span>
      ),
    },
    {
      Header: 'Role Name',
      body: 'name',
      Cell: ({ row }) => <span className="text-capitalize">{row?.name}</span>,
    },
    {
      Header: 'Permissions',
      body: 'permissions',
      Cell: ({ row }) => (
        <span>{row?.permissions?.length || 0} Modules</span>
      ),
    },
    ...(canEdit ? [
      {
        Header: 'Status',
        body: 'isActive',
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isActive}
            onChange={() => handleToggleStatus(row?._id)}
          />
        ),
      }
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
                  onClick={() => dispatch(openDialog({ type: 'viewPermission', data: row }))}
                >
                  <IconEye className="icon-style" />
                </button>
              )}
              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => dispatch(openDialog({ type: 'role', data: row }))}
                >
                  <IconEdit className="icon-style" />
                </button>
              )}
              {canDelete && (
                <button
                  className="icon-btn"
                  onClick={() => handleDelete(row?._id)}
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
      {dialogueType === 'role' && <RoleDialogue page={page} size={size} />}
      {dialogueType === 'viewPermission' && <PermissionViewDialogue />}
      <div className="userPage">
        <div className="user-table real-user mb-3">
          <div className="user-table-top">
            <div style={{ width: '100%' }}>
              <h5
                style={{
                  fontWeight: '600',
                  fontSize: '16px',
                  marginTop: '5px',
                  marginBottom: '4px',
                }}
              >
                Access Role
              </h5>
            </div>
            <div className="col-12 col-md-8 d-flex flex-wrap justify-content-end gap-2 align-items-center">
              <div className="mr-3">
                <Searching
                  type="server"
                  placeholder="Search By Name . . ."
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
                      btnName={'New'}
                      onClick={() => {
                        dispatch(openDialog({ type: 'role' }));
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
              data={roles}
              mapData={roleTableColumns}
              serverPerPage={size}
              serverPage={page}
              type={'server'}
            />
          )}
          <Pagination
            type={'server'}
            activePage={page}
            rowsPerPage={size}
            userTotal={totalRoles}
            setPage={setPage}
            handleRowsPerPage={handleRowsPerPage}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>
    </>
  );
};

Roles.getLayout = (page) => <RootLayout>{page}</RootLayout>;

export default Roles;
