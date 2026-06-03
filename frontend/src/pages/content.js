import RootLayout from "../component/layout/Layout";
import Table from "../extra/Table";
import { deleteContent, getContent } from "../store/contentSlice";
import { openDialog } from "../store/dialogueSlice";
import { warning } from "../util/Alert";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import noImage from "../assets/images/noImage.png";
import hashtagbanner from "../assets/images/hashtagbanner.png";
import ContentDialog from "../component/content/contentDialog";
import Button from "../extra/Button";
import AddIcon from "@mui/icons-material/Add";
import { IconEdit, IconTrash } from "@tabler/icons-react";
import { usePermission } from "../hooks/usePermission";

const Content = () => {
  const dispatch = useDispatch();
  const { can } = usePermission();

  const canCreate = can("Content", "Create");
  const canEdit = can("Content", "Edit");
  const canDelete = can("Content", "Delete");

  const { content, isFetched } = useSelector((state) => state.content);

  const { dialogueType, dialogue } = useSelector((state) => state.dialogue);


  useEffect(() => {
    dispatch(getContent());
  }, [dispatch]);

  const handleContentDialogue = () => {
    dispatch(openDialog({ type: "content" }));
  };

  const contentTable = useMemo(
    () => [
      {
        Header: "No",
        Cell: ({ index }) => <span>{index + 1}</span>,
      },

      {
        Header: "Icon",
        Cell: ({ row }) => (
          <div className="userProfile">
            <img
              src={row?.icon !== "" ? row?.icon : `/images/defaultImageGlobal.png`}
              width="70px"
              height="70px"
              alt={`Content`}
              className='rounded-2'
              style={{ objectFit: "cover", border: "none", objectPosition: 'center', borderRadius: '10px' }}
              onError={(e) => {
                e.target.src = `/images/defaultImageGlobal.png`;
              }}
            />
          </div>
        ),
      },

      {
        Header: "Title",
        Cell: ({ row }) => (
          <span className="text-capitalize">
            {row?.title ? row?.title : "-"}
          </span>
        ),
      },

      ...(canEdit || canDelete ? [
        {
          Header: "Action",
          Cell: ({ row }) => (

            <div className="action-buttons">
              {canEdit && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    dispatch(openDialog({ type: "content", data: row }));
                  }}
                >
                  <IconEdit className="icon-style" />
                </button>
              )}
              {canDelete && (
                <button
                  className="icon-btn"
                  onClick={() => {
                    handleDelete(row?._id);
                  }}
                >
                  <IconTrash className="icon-style" />
                </button>
              )}
            </div>
          ),
        },
      ] : []),

    ],
    [content, canEdit, canDelete]
  );

  const handleDelete = (id) => {

    const data = warning();
    data
      .then((logouts) => {
        // const yes = logouts.isConfirmed;
        if (logouts === true) {
          dispatch(deleteContent(id));
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <>
      {/* Always render the dialog - it will be shown/hidden based on dialogue state */}
      {dialogueType === "content" && <ContentDialog />}

      <div className="userPage">


        {/* Always show the table */}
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
                Content
              </h5>
            </div>
            <div className="col-6 d-flex justify-content-end">
              <div className="ms-auto">
                <div className="new-fake-btn d-flex">
                  {canCreate && (
                    <Button
                      btnIcon={<AddIcon />}
                      btnName={"New"}
                      onClick={handleContentDialogue}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
          {!isFetched ? (
            <div style={{ height: "200px" }} />
          ) : (
            <Table data={content} mapData={contentTable} type={"server"} />
          )}
        </div>
      </div>
    </>
  );
};

Content.getLayout = function getLayout(page) {
  return <RootLayout>{page}</RootLayout>;
};
export default Content;
