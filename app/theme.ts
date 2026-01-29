import { createTheme } from "@mui/material"

export const wooliTheme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1B4D3E",
        },
        background: {
            default: "#F5F3EF",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#1A1A1A",
            secondary: "#666666",
        },
    },
    typography: {
        fontFamily: "'Nunito', sans-serif",
    },
    components: {
        MuiButton: {
            styleOverrides: {
                contained: {
                    backgroundColor: "#1B4D3E",
                    color: "#FFFFFF",
                    borderRadius: 12,
                    textTransform: "none",
                    fontWeight: 500,
                    padding: "10px 24px",
                    "&:hover": {
                        backgroundColor: "#153D31",
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 12,
                    },
                },
            },
        },
    },
})
