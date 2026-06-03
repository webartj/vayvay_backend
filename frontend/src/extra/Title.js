import React, { useState, useRef } from "react";
import dayjs from "dayjs";
import DateRangePicker from "react-bootstrap-daterangepicker";
import MultiButton from "./MultiButton";
import { useRouter } from "next/router";
import Button from "./Button";
import { MdOutlineArrowBackIosNew } from "react-icons/md";
import { FiCalendar } from "react-icons/fi";

export default function Title(props) {
  const {
    newClass,
    name,
    dayAnalyticsShow,
    titleShow,
    setStartDate,
    setEndDate,
    endDate,
    startDate,
    setMultiButtonSelect,
    multiButtonSelect,
    labelData,
    color,
    bgColor,
    isBackBtn,
    subtitle,
  } = props;

  const router = useRouter();
  const [selectedLabel, setSelectedLabel] = useState("Last 30 Days");
  const selectedLabelRef = useRef("Last 30 Days");

  const [state, setState] = useState({
    start: dayjs().subtract(29, "days"),
    end: dayjs(),
  });

  const { start, end } = state;

  /* ================= Date Handlers ================= */

  const handleCallback = (start, end, label) => {
    selectedLabelRef.current = label;
    setSelectedLabel(label);
    setState({ start, end });
  };

  const handleApply = (event, picker) => {
    const label = selectedLabelRef.current;
    setSelectedLabel(label || "Custom Range");

    if (label === "All") {
      setStartDate("All");
      setEndDate("All");
      return;
    }

    const start = dayjs(picker.startDate).format("YYYY-MM-DD");
    const end = dayjs(picker.endDate).format("YYYY-MM-DD");

    setStartDate(start);
    setEndDate(end);
  };

  /* ================= Display Text Logic ================= */

  const startAllDate = "1970-01-01";
  const endAllDate = dayjs().format("YYYY-MM-DD");

  const getDisplayText = () => {
    if (
      (startDate === startAllDate && endDate === endAllDate) ||
      (startDate === "All" && endDate === "All")
    ) {
      return "All";
    }

    if (selectedLabel && selectedLabel !== "Custom Range") {
      return selectedLabel;
    }

    if (startDate && endDate) {
      return `${dayjs(startDate).format("MMM DD, YYYY")} - ${dayjs(
        endDate
      ).format("MMM DD, YYYY")}`;
    }

    return "Select Date Range";
  };

  /* ================= JSX ================= */

  return (
    <div>
      <div className="row align-items-center">
        {/* ================= Title Section ================= */}
        <div
          className={`text-black ${dayAnalyticsShow
            ? `col-12 col-md-12 ${titleShow ? "col-lg-6" : "col-lg-8"
            }`
            : "col-12"
            }`}
        >
          {titleShow && (
            <div className={!newClass ? "boxBetween" : newClass}>
              <div className="title">
                <h4
                  className="mb-0 text-capitalize"
                  style={{ fontSize: "20px", fontWeight: "600" }}
                >
                  {name}
                </h4>
                {subtitle && (
                  <h4
                    className="mb-0 mt-2 text-capitalize"
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#6b7280",
                    }}
                  >
                    {subtitle}
                  </h4>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ================= Date Range Picker ================= */}
        {dayAnalyticsShow && (
          <div
            className={`col-12 col-md-12 ${titleShow ? "col-lg-6" : "col-lg-4"
              }`}
          >
            <div className="dayAnalytics">
              <div className="date-range-box">
                <DateRangePicker
                  initialSettings={{
                    startDate: start.toDate(),
                    endDate: end.toDate(),
                    maxDate: new Date(),
                    opens: "right",
                    buttonClasses: "btn btn-sm",
                    applyClass: "btn-primary",
                    cancelClass: "btn-default",
                    locale: {
                      format: "MM/DD/YYYY",
                      separator: " - ",
                      applyLabel: "Apply",
                      cancelLabel: "Cancel",
                      customRangeLabel: "Custom Range",
                    },
                    ranges: {
                      All: [dayjs("1970-01-01").toDate(), new Date()],
                      Today: [dayjs().toDate(), dayjs().toDate()],
                      Yesterday: [
                        dayjs().subtract(1, "days").toDate(),
                        dayjs().subtract(1, "days").toDate(),
                      ],
                      "Last 7 Days": [
                        dayjs().subtract(6, "days").toDate(),
                        dayjs().toDate(),
                      ],
                      "Last 30 Days": [
                        dayjs().subtract(29, "days").toDate(),
                        dayjs().toDate(),
                      ],
                      "This Month": [
                        dayjs().startOf("month").toDate(),
                        dayjs().endOf("month").toDate(),
                      ],
                      "Last Month": [
                        dayjs()
                          .subtract(1, "month")
                          .startOf("month")
                          .toDate(),
                        dayjs()
                          .subtract(1, "month")
                          .endOf("month")
                          .toDate(),
                      ],
                    },
                  }}
                  onCallback={handleCallback}
                  onApply={handleApply}
                >
                  <div className="daterange-wrapper">
                    <FiCalendar className="calendar-icon" />
                    <span className={`daterange ${bgColor} ${color}`}>
                      {getDisplayText() || "Select Date Range"}
                    </span>
                  </div>
                </DateRangePicker>
              </div>
            </div>
          </div>
        )}

        {/* ================= Multi Button & Back ================= */}
        <div className="d-flex align-items-center justify-content-between w-100">
          {multiButtonSelect && (
            <div className="multi-user-btn">
              <MultiButton
                multiButtonSelect={multiButtonSelect}
                setMultiButtonSelect={setMultiButtonSelect}
                label={labelData || []}
              />
            </div>
          )}

          {isBackBtn && (
            <Button
              btnName="Back"
              newClass="back-btn"
              btnIcon={<MdOutlineArrowBackIosNew />}
              onClick={() => router.back()}
            />
          )}
        </div>
      </div>
    </div>
  );
}