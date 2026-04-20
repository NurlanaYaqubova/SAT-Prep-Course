import { LinearProgress, Typography, Box } from "@mui/material";

type Props = {
  progress: number;
  height: number;
  width: string;
};

const CourseProgressBarSmall: React.FC<Props> = ({
  progress,
  height,
  width,
}) => {
  return (
    <Box sx={{ width: width }}>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: height,
          borderRadius: 5,
          backgroundColor: "rgba(217, 217, 217, 1)",
          border: "1px solid rgba(229, 231, 232, 1)",
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#4F46E5",
            borderRadius: 5,
          },
        }}
      />
      <Typography
        variant="caption"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "rgba(20, 21, 34, 1)",
          fontSize: "0.65rem",
          fontFamily: "Montserrat",
        }}
      >
        <span>3/5 Module</span>
        <span>{progress}% </span>
      </Typography>
    </Box>
  );
};

export default CourseProgressBarSmall;
