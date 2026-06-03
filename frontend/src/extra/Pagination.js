import TablePagination from "react-js-pagination";

export default function Pagination(props) {
  const {
    type,
    setPage,
    userTotal,
    rowsPerPage,
    activePage,
    handleRowsPerPage,
    handlePageChange,
  } = props;

  const totalPages = Math.ceil(userTotal / rowsPerPage);

  const handlePage = (pageNumber) => {
    setPage(pageNumber);
    if (handlePageChange) handlePageChange(pageNumber);
  };

  const startEntry = (activePage - 1) * rowsPerPage + 1;
  const endEntry = Math.min(activePage * rowsPerPage, userTotal);

  return (
    <>
      {userTotal > 0 && (
        <div className="row gx-0 custom-pagination m-0 w-100 p-3 align-items-center">
          <div className="d-flex align-items-center w-50">
            <p className="text-muted mb-0">Row Per Page:</p>
            <select
              className="form-select mx-2 pageOption"
              value={rowsPerPage}
              onChange={(e) => handleRowsPerPage(Number(e.target.value))}
              style={{ width: "70px" }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={200}>200</option>
            </select>
          </div>
          {type === "server" && userTotal > 0 && (
            <div className="col pagination d-flex gap-2 justify-content-end align-items-center">
              <p
                style={{
                  marginBottom: "0px",
                  color: "1F1F1F",
                  fontSize: "15px",
                  fontWeight: "500",
                }}
              >
                Showing {startEntry} – {endEntry} of {userTotal} entries
              </p>
              <TablePagination
                activePage={activePage}
                itemsCountPerPage={rowsPerPage}
                totalItemsCount={userTotal}
                pageRangeDisplayed={3}
                onChange={(page) => handlePage(page)}
                itemClass="page-item"
              />
            </div>
          )}
          {type === "client" && userTotal > 0 && (
            <>
              <div className="col pagination d-flex gap-2 justify-content-end align-items-center">
                <p className="pagination-info">
                  Showing {activePage} out of {totalPages} pages
                </p>
                <div>
                  <TablePagination
                    activePage={activePage}
                    itemsCountPerPage={rowsPerPage}
                    totalItemsCount={userTotal}
                    pageRangeDisplayed={3}
                    onChange={handlePage}
                    itemClass="page-item"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
