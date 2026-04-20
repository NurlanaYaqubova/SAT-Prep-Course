import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import { IoIosArrowUp } from "react-icons/io";
import styles from "./mui-accordion.module.scss";
import { Typography } from "@mui/material";
interface MuiAccordionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

const MuiAccordion: React.FC<MuiAccordionProps> = ({
  title,
  children,
  defaultExpanded = false,
}) => {
  return (
    <Accordion
      defaultExpanded={defaultExpanded}
      className={styles.accordion}
      disableGutters
      elevation={0}
      sx={{
        "&::before": {
          display: "none",
        },
      }}
    >
      <AccordionSummary
        expandIcon={<IoIosArrowUp className={styles["arrow-icon"]} />}
        className={styles.accordion_summary}
        sx={{
          padding: "1rem 2rem",
          backgroundColor: "rgba(255, 245, 249, 1)",
        }}
      >
        <Typography
          component="span"
          sx={{
            fontFamily: "Montserrat",
            fontWeight: "600",
            fontSize: "1rem",
            lineHeight: "2rem",
            color: "rgba(28, 53, 84, 1)",
          }}
        >
          {title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails
        className={styles.accordion_details}
        sx={{
          fontFamily: "Montserrat",
          fontWeight: "600",
          fontSize: "1rem",
          lineHeight: "2rem",
          color: "rgba(28, 53, 84, 1)",
          p: "2rem",
          border: "1px solid rgba(230, 230, 230, 1)",
        }}
      >
        {children}
      </AccordionDetails>
    </Accordion>
  );
};

export default MuiAccordion;
