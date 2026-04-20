import * as React from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { PiCirclesFour } from "react-icons/pi";
function LectureAccordion() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedOption, setSelectedOption] =
    useState<string>("Current lecture");
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (value: string) => {
    setSelectedOption(value);
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        id="fade-button"
        aria-controls={open ? "fade-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        sx={{
          width: "12rem",
          border: "1px solid rgba(203, 213, 225, 1)",
          padding: "0.6rem 0.85rem",
          borderRadius: "0.75rem",
          fontFamily: "Montserrat",
          fontWeight: "500",
          fontSize: "0.85rem",
          lineHeight: "21px",
          color: "rgba(82, 82, 85, 1)",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          textTransform: "none",
        }}
      >
        <PiCirclesFour />
        {selectedOption} <IoIosArrowDown />
      </Button>
      <Menu
        id="fade-menu"
        slotProps={{
          list: {
            "aria-labelledby": "fade-button",
          },
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem onClick={() => handleSelect("All lecture")}>
          All lecture
        </MenuItem>
        <MenuItem onClick={() => handleSelect("Current lecture")}>
          Current lecture
        </MenuItem>
      </Menu>
    </>
  );
}

export default LectureAccordion;
