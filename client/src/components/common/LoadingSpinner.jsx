import { ClassNames } from "@emotion/react";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

const LoadingSpinner = ({ width = 100 }) => {
  return (
    <Box sx={{ width: `${width}%` }} className="mx-auto">
      <Skeleton
        variant="rectangular"
        height={50}
        sx={{ mb: 2, borderRadius: 1 }}
      />

      {[...Array(5)].map((_, index) => (
        <Skeleton
          key={index}
          variant="text"
          height={60}
          animation="wave"
          sx={{ mb: 1 }}
        />
      ))}
    </Box>
  );
};

export default LoadingSpinner;
