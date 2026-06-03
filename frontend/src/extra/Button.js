"use client";

export default function Button(props) {
  const {
    newClass,
    btnColor,
    btnName,
    onClick,
    style,
    btnIcon,
    disabled,
    type,
  } = props;

  return (
    <>
      <button
        className={`themeBtn text-center ${newClass || ""} ${btnColor || ""}`}
        onClick={onClick}
        style={{ opacity: disabled ? 0.5 : 1, ...style }}
        disabled={disabled}
        type={type}
      >
        {btnIcon ? (
          <>
            {btnIcon}
             {btnName}
          </>
        ) : (
          btnName
        )}
      </button>
    </>
  );
}
