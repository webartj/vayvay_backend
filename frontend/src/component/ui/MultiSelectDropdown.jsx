"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";
import styles from "../../styles/MultiSelectDropdown.module.css";
import Label from "./label";

const MultiSelectDropdown = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Select options...",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option));
    } else {
      onChange([...value, option]);
    }
  };

  const removeOption = (option) => {
    onChange(value.filter((v) => v !== option));
  };

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.wrapper} ref={dropdownRef}>
      <Label className={styles.label}>{label}</Label>

      <div
        className={styles.selector}
        onClick={() => setIsOpen(!isOpen)}
      >
        {value.length > 0 ? (
          value.map((item) => (
            <span
              key={item}
              className={styles.tag}
              onClick={(e) => e.stopPropagation()}
            >
              {item}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeOption(item);
                }}
              >
                <X size={12} />
              </button>
            </span>
          ))
        ) : (
          <span className={styles.placeholder}>{placeholder}</span>
        )}

        <ChevronDown
          size={16}
          className={`${styles.chevron} ${
            isOpen ? styles.rotate : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <div className={styles.options}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option}
                  className={`${styles.option} ${
                    value.includes(option)
                      ? styles.optionSelected
                      : ""
                  }`}
                  onClick={() => toggleOption(option)}
                >
                  {option}
                </div>
              ))
            ) : (
              <div className={styles.noOptions}>
                No options found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;