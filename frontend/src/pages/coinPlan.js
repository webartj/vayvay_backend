import { useDispatch, useSelector } from 'react-redux';
import RootLayout from '../component/layout/Layout';
import Pagination from '../extra/Pagination';
import Table from '../extra/Table';
import NewTitle from '../extra/Title';
import { getCoinPlan, handleIsActiveCoin } from '../store/coinPlanSlice';
import { useEffect, useState } from 'react';
import moment from 'moment';
import { openDialog } from '../store/dialogueSlice';
import Button from '../extra/Button';
import AddIcon from '@mui/icons-material/Add';
import CoinPlanDialogue from '../component/coinPlan/CoinPlanDialogue';
import ToggleSwitch from '../extra/ToggleSwitch';
import Image from 'next/image';
import EditIcon from '../assets/icons/EditBtn.svg';
import { toast } from 'react-toastify';

import { IconEdit } from '@tabler/icons-react';
import { usePermission } from "../hooks/usePermission";


const coinPlan = () => {
  const { can } = usePermission();

  const canCreate = can("Coin Plan", "Create");
  const canEdit = can("Coin Plan", "Edit");
  const canDelete = can("Coin Plan", "Delete");
  const canList = can("Coin Plan", "List");

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(20);
  const { dialogueType } = useSelector((state) => state.dialogue);

  const [data, setData] = useState([]);
  const { coinPlan, isFetched } = useSelector((state) => state.coinPlan);
  const currency = useSelector((state) => state.setting.currency);


  const dispatch = useDispatch();
  useEffect(() => {
    setData(coinPlan);
  }, [coinPlan]);
  useEffect(() => {
    dispatch(getCoinPlan({ page, size }));
  }, [page, size]);
  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };
  const handleRowsPerPage = (value) => {
    setPage(1);
    setSize(value);
  };
  const handleIsActive = (row) => {

    dispatch(handleIsActiveCoin(row?._id)).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message);
        dispatch(getCoinPlan({ page, size }));
      } else {
        toast.error(res?.payload?.message);
      }
    });
  };
  const coinPlanTable = [
    {
      Header: 'No',
      body: 'no',
      Cell: ({ index }) => (
        <span className="  text-nowrap">
          {(page - 1) * size + parseInt(index) + 1}
        </span>
      ),
    },
    {
      Header: 'ProductKey',
      body: 'productKey',
      Cell: ({ row }) => (
        <span className="  text-nowrap">{row?.productKey}</span>
      ),
    },
    {
      Header: `Price (${currency || "$"})`,
      body: 'price',
      Cell: ({ row }) => <span className="  text-nowrap">{row?.price} {currency || "$"}</span>,
    },
    {
      Header: `Offer Price (${currency || "$"})`,
      body: 'offerPrice',
      Cell: ({ row }) => (
        <span className="  text-nowrap">{row?.offerPrice} {currency || "$"}</span>
      ),
    },
    {
      Header: 'Coin',
      body: 'coin',
      Cell: ({ row }) => (
        <div className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
          <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
          <span>{row?.coin ?? 0}</span>
        </div>
      ),
    },
    {
      Header: 'Bonus Coin',
      body: 'bonusCoin',
      Cell: ({ row }) => (
        <div className="d-flex align-items-center justify-content-center gap-1 cursorPointer">
          <img src="/images/coin.png" alt="coin" width="20px" height="20px" />
          <span>{row?.bonusCoin ?? 0}</span>
        </div>
      ),
    },
    {
      Header: 'Date',
      body: 'createdAt',
      Cell: ({ row }) => (
        <span className="  text-nowrap">
          {moment(row?.createdAt).format('DD/MM/YYYY , hh:mm A')}
        </span>
      ),
    },
    ...(canEdit ? [
      {
        Header: 'Active',
        body: 'isActive',
        Cell: ({ row }) => (
          <ToggleSwitch
            value={row?.isActive}
            onChange={() => handleIsActive(row)}
          />
        ),
      }] : []),
    ...(canEdit ? [
      {
        Header: 'Action',
        body: 'action',
        Cell: ({ row }) => (
          <div className="action-buttons">
            <button
              className="icon-btn"
              onClick={() => {
                dispatch(
                  openDialog({
                    type: 'coinPlan',
                    data: row,
                  })
                );
              }}
            >
              <IconEdit className="icon-style" />
            </button>
          </div>
        ),
      },
    ] : []),

  ];
  return (
    <>
      {dialogueType === 'coinPlan' && (
        <CoinPlanDialogue page={page} size={size} />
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
                Coin Plan
              </h5>
            </div>
            <div
              className="col-6 d-flex justify-content-end"

            >
              <div className="ms-auto ">
                <div className="new-fake-btn d-flex ">
                  {canCreate && (
                    <Button
                      btnIcon={<AddIcon />}
                      btnName={"New"}
                      onClick={() => {
                        dispatch(openDialog({ type: "coinPlan" }));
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
              data={data}
              mapData={coinPlanTable}
              serverPerPage={size}
              serverPage={page}
              // handleSelectAll={handleSelectAll}
              // selectAllChecked={selectAllChecked}
              type={"server"}
            />
          )}
          <Pagination
            type={"server"}
            activePage={page}
            rowsPerPage={size}
            // userTotal={totalUser}
            setPage={setPage}
            handleRowsPerPage={handleRowsPerPage}
            handlePageChange={handlePageChange}
          />
        </div>
      </div>

    </>
  );
};
export default coinPlan;
coinPlan.getLayout = function getLayout(page) {
  return <RootLayout>{page}</RootLayout>;
};
