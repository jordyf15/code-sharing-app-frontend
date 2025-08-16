import { CircularProgress, Dialog, Stack, Typography } from "@mui/material";
import { Scaled } from "../constants";

interface AppLoadingDialogProps {
  isOpen: boolean;
  text: string;
}

const AppLoadingDialog = ({ isOpen, text }: AppLoadingDialogProps) => {
  return (
    <Dialog open={isOpen} sx={{ ".MuiPaper-root": { mx: 0 } }}>
      <Stack
        alignItems="center"
        justifyContent="center"
        width="300px"
        height="150px"
        spacing={2}
      >
        <CircularProgress sx={{ color: "text.secondary" }} />
        <Typography
          color="text.secondary"
          textAlign="center"
          fontWeight="bold"
          sx={{
            fontSize: {
              md: Scaled.rem(16),
              xs: Scaled.rem(14),
            },
          }}
        >
          {text}
        </Typography>
      </Stack>
    </Dialog>
  );
};

export default AppLoadingDialog;
