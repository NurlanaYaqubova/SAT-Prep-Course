import React, { useState } from "react";
import Star from "../../../assets/course-details-images/rating-star.png";
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  Typography,
} from "@mui/material";
import { FaChevronDown } from "react-icons/fa";

type Props = {
  value: number | "all";
  onChange: (value: number | "all") => void;
};

const RatingDropDown: React.FC<Props> = ({ value, onChange, }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleSelect = (val: number | "all") => {
    onChange(val);
    setAnchorEl(null);
  };

  const getLabel = (v: number | "all") =>
    v === "all" ? "All Ratings" : `${v} Stars`;

  return (
    <>
      <Button
        variant="contained"
        onClick={handleOpen}
        endIcon={<FaChevronDown size={12} />} // ← можешь заменить на <img src="..." />
        sx={{
          backgroundColor: "rgba(247, 37, 133, 1)",
          color: "#fff",
          textTransform: "none",
          borderRadius: "8px",
          fontWeight: 500,
          fontFamily: "Montserrat",
          px: 2,
          py: 1,
          minWidth: 150,
          "&:hover": {
            backgroundColor: "#d81b60",
          },
        }}
      >
        {getLabel(value)}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{ sx: { borderRadius: 2 } }}
      >
        <MenuItem onClick={() => handleSelect("all")}>All Ratings</MenuItem>
        {[5, 4, 3, 2, 1].map((star) => (
          <MenuItem key={star} onClick={() => handleSelect(star)}>
            <Typography>{star} Stars</Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default RatingDropDown;
