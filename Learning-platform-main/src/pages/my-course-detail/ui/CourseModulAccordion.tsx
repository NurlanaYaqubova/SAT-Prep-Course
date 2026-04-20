import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Box,
} from "@mui/material";
import { IoIosArrowDown } from "react-icons/io";
import { FiDownload } from "react-icons/fi";

const modules = [
  {
    title: "What is UX Design",
    done: 0,
    total: 5,
    duration: "10:00",
    lessons: [
      {
        title: "Introduction and Course Overview",
        duration: "2 min",
        completed: false,
      },
      {
        title: "ChatGPT Set-up and Playground",
        duration: "2 min",
        completed: false,
      },
      {
        title: "Optional Brief History of OpenAI",
        duration: "2 min",
        completed: false,
      },
      { title: "How ChatGPT Works", duration: "2 min", completed: false },
      { title: "Graded Assignment", duration: "2 min", completed: false },
    ],
  },
  // другие модули
];

type ModuleProps = {
  number: number;
};

export default function CourseModuleAccordion({ number }: ModuleProps) {
  return (
    <>
      {modules.map((module, index) => (
        <Accordion key={index}>
          <AccordionSummary
            expandIcon={
              <IoIosArrowDown style={{ fontSize: "1.2rem", color: "black" }} />
            }
            aria-controls="panel1-content"
          >
            <Box>
              <Box sx={{ display: "flex", gap: "1rem", mb: "0.3rem" }}>
                <Typography fontWeight="bold">{number + 1}</Typography>
                <Typography fontWeight="bold">{module.title}</Typography>
              </Box>
              <Typography color="gray">
                {module.done}/{module.total} | {module.duration}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <List dense>
              {module.lessons.map((lesson, i) => (
                <ListItem
                  key={i}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0",
                  }}
                >
                  <ListItemIcon>
                    <Checkbox checked={lesson.completed} />
                  </ListItemIcon>
                  <ListItemText
                    primary={lesson.title}
                    secondary={lesson.duration}
                  />
                  <FiDownload />
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}
    </>
  );
}
