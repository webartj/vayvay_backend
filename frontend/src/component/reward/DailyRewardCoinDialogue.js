import { Box, Modal, Typography } from '@mui/material';
import { closeDialog } from '../../store/dialogueSlice';
import Input from '../../extra/Input';
import Button from '../../extra/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
  addDailyRewardCoin,
  editDailyRewardCoin,
  getDailyRewardCoin,
} from '../../store/rewardSlice';
import Selector from '../../extra/Selector';

import { setToast } from '../../util/toastServices';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  // width: 600,
  width: "95%",
  maxWidth: 600,
  backgroundColor: 'background.paper',
  borderRadius: '5px',
  border: '1px solid #C9C9C9',
  boxShadow: '24px',
  // padding: '19px',
};
const DailyRewardCoinDialogue = () => {
  const { dialogue: open } = useSelector((state) => state.dialogue);

  const handleCloseAds = () => {
    dispatch(closeDialog());
  };
  const [day, setDay] = useState();
  const [dailyRewardCoin, setDailyRewardCoin] = useState();
  const { dialogueData } = useSelector((state) => state.dialogue);
  const dispatch = useDispatch();
  const [errors, setErrors] = useState({});
  useEffect(() => {
    setDay(dialogueData?.day);
    setDailyRewardCoin(dialogueData?.dailyRewardCoin);
  }, [dialogueData]);
  const validation = () => {
    let error = {};
    let isValid = true;
    if (!day) {
      isValid = false;
      error['day'] = 'Please enter day';
    }
    if (!dailyRewardCoin || dailyRewardCoin <= 0) {
      isValid = false;
      error['dailyRewardCoin'] = 'Please enter daily reward coin';
    }

    setErrors(error);
    return isValid;
  };
  const handleSubmit = () => {

    if (validation()) {
      if (dialogueData) {
        // Edit mode optimization
        if (dailyRewardCoin === dialogueData.dailyRewardCoin) {
          setToast("info", "No changes made");
          dispatch(closeDialog());
          return;
        }

        const data = {
          dailyRewardCoin: dailyRewardCoin,
          dailyRewardCoinId: dialogueData?._id,
        };
        dispatch(editDailyRewardCoin(data)).then((res) => {
          if (res?.payload?.status) {
            setToast("success", res?.payload?.message);
            dispatch(closeDialog());
            dispatch(getDailyRewardCoin());
          } else {
            setToast("error", res?.payload?.message);
          }
        });
      } else {
        const data = {
          day: day,
          dailyRewardCoin: dailyRewardCoin,
        };
        dispatch(addDailyRewardCoin(data)).then((res) => {
          if (res?.payload?.status) {
            setToast("success", res?.payload?.message);
            dispatch(getDailyRewardCoin());
          } else {
            setToast("error", res?.payload?.message);
          }
          dispatch(closeDialog());
        });
      }
    }
  };
  return (
    <div>
      <Modal
        open={open}
        onClose={handleCloseAds}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="">
          <div className="model-header">
            <p className="m-0">
              {dialogueData ? 'Edit Daily Coin Reward' : 'Add Daily Coin Reward'}
            </p>
          </div>
          <div className="model-body">
            <form>
              <div className="row sound-add-box" style={{ overflowX: 'hidden' }}>
                <Selector
                  label={'Day'}
                  name={'day'}
                  placeholder={'Select Day...'}
                  className={'mb-2'}
                  selectValue={day}
                  type={'number'}
                  selectData={['1', '2', '3', '4', '5', '6', '7']}
                  disabled={dialogueData ? true : false}
                  onChange={(e) => {
                    setDay(parseInt(e.target.value));
                    setErrors({ ...errors, day: '' });
                  }}
                />

                {errors?.day && (
                  <span
                    className="error mb-2"
                    style={{ fontSize: '15px', color: 'red' }}
                  >
                    {errors?.day}
                  </span>
                )}
                <div className="mt-3">
                  <Input
                    type="number"
                    label="Daily Reward Coin"
                    name="dailyRewardCoin"
                    min={0}
                    onKeyDown={(e) => {
                      if (e.key === "-" || e.key === "e") {
                        e.preventDefault();
                      }
                    }}
                    onChange={(e) => {
                      const value = e.target.value;

                      // Allow empty value (for validation purpose)
                      if (value === "") {
                        setDailyRewardCoin("");
                        setErrors({ ...errors, dailyRewardCoin: "" });
                        return;
                      }

                      // Prevent negative values
                      if (Number(value) < 0) return;

                      setDailyRewardCoin(parseInt(value, 10));
                      setErrors({ ...errors, dailyRewardCoin: "" });
                    }}
                    value={dailyRewardCoin}
                  />

                  {errors?.dailyRewardCoin && (
                    <span
                      className="error mb-2"
                      style={{ fontSize: "15px", color: "red" }}
                    >
                      {errors?.dailyRewardCoin}
                    </span>
                  )}
                </div>

              </div>
            </form>
          </div>
          <div className="model-footer">
            <div className="m-3 d-flex justify-content-end">
              <Button
                onClick={handleCloseAds}
                btnName={'Close'}
                newClass={'close-model-btn'}
              />
              <Button
                onClick={handleSubmit}
                btnName={'Submit'}
                type={'button'}
                newClass={'submit-btn'}
                style={{
                  borderRadius: '0.5rem',
                  width: '80px',
                  marginLeft: '10px',
                }}
              />
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};
export default DailyRewardCoinDialogue;
