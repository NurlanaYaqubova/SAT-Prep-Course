import React from "react";
import { Tab, Tabs } from "@mui/material";

type Props = {
  activeTab: number;
  onTabChange: (event: React.SyntheticEvent, newValue: number) => void;
};

const MyCourseDetailTabs = ({ activeTab, onTabChange }: Props) => {
  return (
    <Tabs
      value={activeTab}
      onChange={onTabChange}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        height: "2px",
        "& .MuiTabs-indicator": {
          backgroundColor: "rgba(79, 70, 229, 1)",
        },
      }}
    >
      <Tab
        label="Reading"
        sx={{
          color: "gray", // обычный (неактивный)
          transition: "1s easy",
          fontFamily: "Montserrat",
          width: "5rem",
          height: "35px",
          textTransform: "capitalize",
          fontWeight: "500",
          "&.Mui-selected": {
            color: "black", // активный
            fontWeight: "600",
          },
        }}
      />
      <Tab
        label="Q/A"
        sx={{
          color: "gray", // обычный (неактивный)
          transition: "1s easy",
          fontFamily: "Montserrat",
          width: "5rem",
          fontWeight: "500",
          "&.Mui-selected": {
            color: "black", // активный
            fontWeight: "600",
          },
        }}
      />
      <Tab
        label="Notes"
        sx={{
          color: "gray", // обычный (неактивный)
          transition: "1s easy",
          fontFamily: "Montserrat",
          width: "5rem",
          fontWeight: "500",
          textTransform: "capitalize",
          "&.Mui-selected": {
            color: "black", // активный
            fontWeight: "600",
          },
        }}
      />
      <Tab
        label="Review"
        sx={{
          color: "gray", // обычный (неактивный)
          transition: "1s easy",
          fontFamily: "Montserrat",
          fontWeight: "500",
          width: "5rem",
          textTransform: "capitalize",
          "&.Mui-selected": {
            color: "black", // активный
            fontWeight: "600",
          },
        }}
      />
    </Tabs>
  );
};

export default MyCourseDetailTabs;
