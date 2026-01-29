import {
    Box,
    TextField,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@mui/material"
import { ChecklistData } from "../types"

interface StepBasicInfoProps {
    formData: ChecklistData
    handleInputChange: (field: keyof ChecklistData, value: string) => void
}

export default function StepBasicInfo({ formData, handleInputChange }: StepBasicInfoProps) {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
                label="Event Name"
                value={formData.eventName}
                onChange={(e) => handleInputChange("eventName", e.target.value)}
                fullWidth
            />
            <TextField
                label="Event Date"
                type="date"
                value={formData.eventDate}
                onChange={(e) => handleInputChange("eventDate", e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
            />
            <FormControl>
                <FormLabel sx={{ color: "#1A1A1A", fontWeight: 500, mb: 1 }}>Event Type</FormLabel>
                <RadioGroup
                    value={formData.eventType}
                    onChange={(e) => handleInputChange("eventType", e.target.value)}
                >
                    <FormControlLabel
                        value="service"
                        control={<Radio sx={{ color: "#1B4D3E", "&.Mui-checked": { color: "#1B4D3E" } }} />}
                        label="Regular Service"
                    />
                    <FormControlLabel
                        value="special-event"
                        control={<Radio sx={{ color: "#1B4D3E", "&.Mui-checked": { color: "#1B4D3E" } }} />}
                        label="Special Event"
                    />
                    <FormControlLabel
                        value="children"
                        control={<Radio sx={{ color: "#1B4D3E", "&.Mui-checked": { color: "#1B4D3E" } }} />}
                        label="Children's Event"
                    />
                    <FormControlLabel
                        value="retreat"
                        control={<Radio sx={{ color: "#1B4D3E", "&.Mui-checked": { color: "#1B4D3E" } }} />}
                        label="Retreat/Camp"
                    />
                </RadioGroup>
            </FormControl>
        </Box>
    )
}
