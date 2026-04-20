import React, { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import "./filter_menu_dropdown.scss";
import { BsFilter } from "react-icons/bs";

const FilterMenuDropDown = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedValue, setSelectedValue] = useState<string>("Five stars");
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectedValue = (value: string) => {
    setSelectedValue(value);
    handleClose();
  };

  return (
    <>
      <Button
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        className="filter"
        sx={{
          textTransform: "none",
          color: "rgba(82, 82, 85, 1)",
          fontSize: "1rem",
          fontFamily: "Montserrat",
          border: "1px solid rgba(203, 213, 225, 1)",
          borderRadius: "12px",
          fontWeight: "500",
          gap: "0.3rem",
        }}
      >
        <BsFilter className="icon" />
        <span>Filter By: </span> {selectedValue}
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        {[
          "Five stars",
          "Fours stars",
          "Three stars",
          "Two stars",
          "One star",
        ].map((label, index) => (
          <MenuItem key={index} onClick={() => handleSelectedValue(label)}>
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default FilterMenuDropDown;
