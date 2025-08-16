import { Warning } from "@mui/icons-material";
import { ClickAwayListener, Dialog, Stack, Typography } from "@mui/material";
import { Scaled } from "../constants";

interface AppErrorDialogProps {
  isOpen: boolean;
  text: string;
  handleClickAway: () => void;
}

const AppErrorDialog = ({
  isOpen,
  text,
  handleClickAway,
}: AppErrorDialogProps) => {
  return (
    <Dialog open={isOpen} sx={{ ".MuiPaper-root": { mx: 0 } }}>
      <ClickAwayListener onClickAway={handleClickAway}>
        <Stack
          alignItems="center"
          justifyContent="center"
          width="300px"
          height="150px"
          spacing={1}
        >
          <Warning sx={{ fontSize: "60px", color: "error.main" }} />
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
      </ClickAwayListener>
    </Dialog>
  );
};

export default AppErrorDialog;
