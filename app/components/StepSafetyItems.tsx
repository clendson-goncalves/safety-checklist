import {
    Box,
    Typography,
    FormGroup,
    Card,
    FormControlLabel,
    Checkbox,
} from "@mui/material"
import { ChecklistData, securityOptions } from "../types"

interface StepSafetyItemsProps {
    formData: ChecklistData
    handleCheckboxChange: (item: string) => void
}

export default function StepSafetyItems({ formData, handleCheckboxChange }: StepSafetyItemsProps) {
    return (
        <Box>
            <Typography variant="body1" sx={{ mb: 3, color: "#666666" }}>
                Check the verified safety items:
            </Typography>
            <FormGroup sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {securityOptions.map((item) => (
                    <Card
                        key={item.label}
                        sx={{
                            bgcolor: "#FFFFFF",
                            border: formData.securityItems.includes(item.label) ? `2px solid ${item.color}` : "1px solid #E5E5E5",
                            borderRadius: 3,
                            transition: "all 0.2s ease",
                        }}
                    >
                        <FormControlLabel
                            sx={{ m: 0, p: 2, width: "100%" }}
                            control={
                                <Checkbox
                                    checked={formData.securityItems.includes(item.label)}
                                    onChange={() => handleCheckboxChange(item.label)}
                                    sx={{ color: item.color, "&.Mui-checked": { color: item.color } }}
                                />
                            }
                            label={item.label}
                        />
                    </Card>
                ))}
            </FormGroup>
        </Box>
    )
}
