import { FormControl, MenuItem, Select, SelectProps } from "@mui/material";
import { Scaled } from "../constants";

type AppDropdownProps<Value = unknown, T = string> = SelectProps<Value> & {
  options: T[];
};

const AppDropdown = ({ options, sx, ...otherProps }: AppDropdownProps) => {
  return (
    <FormControl
      size="small"
      sx={{ bgcolor: "#CED6E1", borderRadius: "15px", border: "none" }}
    >
      <Select
        MenuProps={{
          anchorOrigin: {
            vertical: "center",
            horizontal: "right",
          },
          transformOrigin: {
            vertical: "center",
            horizontal: "left",
          },
        }}
        sx={{
          ".MuiInputBase-input": {
            fontSize: Scaled.rem(12),
            fontFamily: "outfit",
            py: 0.25,
            pl: 1.5,
            pr: "25px !important",
          },
          ".MuiSvgIcon-fontSizeMedium": {
            right: "2px",
          },
          ".MuiOutlinedInput-notchedOutline": {
            border: "none",
          },
          ...sx,
        }}
        {...otherProps}
      >
        {options.map((option) => (
          <MenuItem value={option}>{option}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default AppDropdown;
