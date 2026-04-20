import { LinearProgress, Typography, Box } from "@mui/material";

type Props = {
  value: number; // от 0 до 100
};

const CourseProgressBar: React.FC<Props> = ({ value }) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="caption"
        sx={{
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
          marginBottom: "4px",
          color: "rgba(91, 103, 128, 1)",
          mb: "0.5rem",
        }}
      >
        <span>Course</span>
        <span>·</span>
        <span>{value}% complete</span>
      </Typography>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 10,
          borderRadius: 5,
          backgroundColor: "rgba(245, 247, 248, 1)",
          border: "1px solid rgba(229, 231, 232, 1)",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "rgba(94, 50, 139, 1)",
            borderRadius: 5,
          },
        }}
      />
    </Box>
  );
};

export default CourseProgressBar;
