import { Button, ButtonProps } from "@mui/material";
import { Scaled } from "../constants";

const AppButton = ({ disabled, sx, ...otherProps }: ButtonProps) => {
  return (
    <Button
      disabled={disabled}
      sx={{
        textTransform: "none",
        borderRadius: "20px",
        color: "#FFFFFE !important",
        fontFamily: "outfit",
        fontSize: Scaled.rem(17),
        px: 3,
        bgcolor: disabled ? "#68748a" : "#406AFF",
        ...sx,
      }}
      {...otherProps}
    />
  );
};

export default AppButton;
