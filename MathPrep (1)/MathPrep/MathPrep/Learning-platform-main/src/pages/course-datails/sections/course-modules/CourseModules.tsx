import React from "react";
import styles from "./course-modules.module.scss";
import MuiAccordion from "../../../../components/ui/accordion/MuiAccordion";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
const CourseModules = () => {
  return (
    <div className={styles.modules}>
      <div className={styles.modules_container}>
        <div className={styles.modules_container_head}>
          <h2 className={styles.title}>Module Courses</h2>
          <span>24 Modules - 124 Lectures - 24 h 12m</span>
        </div>
        <div className={styles.modules_container_content}>
          <MuiAccordion title="Introducing to Web Development">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Introducing to Web Development">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Introducing HTML">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Intermediate HTML">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Introducing CSS">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Intermediate CSS">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
          <MuiAccordion title="Introduction Bootstrap">
            <p className={styles.text}>Welcome!</p>
            <p className={styles.text}>Syllabus download</p>
            <p className={styles.text}>Courses resources</p>
            <p className={styles.text}>Join online group classes</p>
            <p className={styles.text}>How do website actually work?</p>
            <p className={styles.text}>What is Internet?</p>
            <p className={styles.text}>Download 10 rules code</p>
          </MuiAccordion>
        </div>
        <Stack spacing={2} direction="row">
          <Button
            variant="contained"
            sx={{
              backgroundColor: "rgba(247, 37, 133, 1)",
              p: "1.5rem 2.5rem",
              width: "100%",
              borderRadius: "0.5rem",
              color: "rgba(255, 255, 255, 1)",
              lineHeight: "2rem",
              fontFamily: "Montserrat",
              fontSize: "1rem",
              fontWeight: "400",
              textTransform: "capitalize",
              boxShadow: "none",
            }}
          >
            17 more modules
          </Button>
        </Stack>
      </div>
    </div>
  );
};

export default CourseModules;

