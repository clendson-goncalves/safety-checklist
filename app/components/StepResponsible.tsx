import {
    Box,
    TextField,
} from "@mui/material"
import { ChecklistData } from "../types"

interface StepResponsibleProps {
    formData: ChecklistData
    handleInputChange: (field: keyof ChecklistData, value: string) => void
}

export default function StepResponsible({ formData, handleInputChange }: StepResponsibleProps) {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
                label="Responsible Person Name"
                value={formData.responsibleName}
                onChange={(e) => handleInputChange("responsibleName", e.target.value)}
                fullWidth
            />
            <TextField
                label="Responsible Person Phone"
                value={formData.responsiblePhone}
                onChange={(e) => handleInputChange("responsiblePhone", e.target.value)}
                fullWidth
            />
        </Box>
    )
}
