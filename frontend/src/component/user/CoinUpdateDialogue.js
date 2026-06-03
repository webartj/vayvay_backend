import { Box, Modal } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeDialog } from "../../store/dialogueSlice";
import Button from "../../extra/Button";
import Input from "../../extra/Input";
import { getAllUsers, updateUserWalletBalance } from "../../store/userSlice";
import { toast } from "react-toastify";


const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  maxWidth: 600,
  backgroundColor: "background.paper",
  borderRadius: "5px",
  border: "1px solid #C9C9C9",
  boxShadow: "24px",
};

const CoinUpdateDialogue = ({ startDate, endDate, page, size, search }) => {
  const dispatch = useDispatch();
  const { dialogue: open, dialogueData } = useSelector((state) => state.dialogue);


  const currentBalance = useMemo(() => {
    const value = dialogueData?.coin ?? 0;
    return Number.isFinite(Number(value)) ? Number(value) : 0;
  }, [dialogueData]);

  const [action, setAction] = useState("add");
  const [coin, setCoin] = useState("");
  const [errors, setErrors] = useState({});

  const handleClose = () => {
    dispatch(closeDialog());
  };

  useEffect(() => {
    if (dialogueData) {
      setAction("add");
      setCoin("");
      setErrors({});
    }
  }, [dialogueData]);

  const validation = () => {
    let error = {};
    let isValid = true;

    const raw = coin;
    const num = Number(raw);

    if (raw === "" || raw === null || raw === undefined) {
      isValid = false;
      error["coin"] = "Please enter coin value";
    } else if (!Number.isFinite(num)) {
      isValid = false;
      error["coin"] = "Please enter a valid coin value";
    } else if (num <= 0) {
      isValid = false;
      error["coin"] = "Coin value must be greater than 0";
    } else if (action === "deduct" && num > currentBalance) {
      isValid = false;
      error["coin"] = "Deduct coin value cannot exceed current balance";
    }

    setErrors(error);
    return isValid;
  };

  const handleSubmit = () => {

    if (!validation()) return;

    const payload = {
      userId: dialogueData?._id,
      coin: Number(coin),
      action: action,
    };

    dispatch(updateUserWalletBalance(payload)).then((res) => {
      if (res?.payload?.status) {
        toast.success(res?.payload?.message || "Coins updated successfully");
        dispatch(closeDialog());
        dispatch(getAllUsers({ startDate, endDate, page, size, search }));
      } else {
        toast.error(res?.payload?.message || "Failed to update coins");
      }
    });
  };

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="">
          <div className="model-header">
            <p className="m-0">Adjust Coins for {dialogueData?.name || "-"}</p>
          </div>

          <div className="model-body">
            <div className="row sound-add-box" style={{ overflowX: "hidden" }}>
              <div className="d-flex align-items-center gap-2 mb-3">
                <span style={{ color: "#6b7280" }}>Current Coin Balance :</span>
                <div className="d-flex align-items-center gap-1">
                  <img src="/images/coin.png" alt="coin" width="18px" height="18px" />
                  <span style={{ fontWeight: 500 }}>{currentBalance}</span>
                </div>
              </div>

              <div className="multiButton mb-2" style={{ width: "100%" }}>
                <ToggleButtonGroup
                  value={action}
                  exclusive={true}
                  onChange={(e, val) => {
                    if (!val) return;
                    setAction(val);
                    setErrors({ ...errors, coin: "" });
                  }}
                  aria-label="coin action"
                >
                  <ToggleButton value="add" aria-label="add coins">
                    <span className="text-capitalize">Add Coins</span>
                  </ToggleButton>
                  <ToggleButton value="deduct" aria-label="deduct coins">
                    <span className="text-capitalize">Deduct Coins</span>
                  </ToggleButton>
                </ToggleButtonGroup>
              </div>

              <div className="mt-3">
                <Input
                  type="number"
                  label={action === "deduct" ? "Coins to Deduct" : "Coins to Add"}
                  name="coin"
                  min={0}
                  onKeyDown={(e) => {
                    if (e.key === "-" || e.key === "e") {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value === "") {
                      setCoin("");
                      setErrors({ ...errors, coin: "" });
                      return;
                    }

                    if (Number(value) < 0) return;

                    setCoin(value);
                    setErrors({ ...errors, coin: "" });
                  }}
                  value={coin}
                />

                {errors?.coin && (
                  <span className="error mb-2" style={{ fontSize: "15px", color: "red" }}>
                    {errors?.coin}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="model-footer">
            <div className="m-3 d-flex justify-content-end">
              <Button onClick={handleClose} btnName={"Cancel"} newClass={"close-model-btn"} />
              <Button
                onClick={handleSubmit}
                btnName={"Update"}
                type={"button"}
                newClass={"submit-btn"}
                style={{
                  borderRadius: "0.5rem",
                  width: "130px",
                  marginLeft: "10px",
                }}
              />
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default CoinUpdateDialogue;

