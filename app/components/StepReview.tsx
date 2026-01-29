import {
    Box,
    Typography,
    Card,
    CardContent,
} from "@mui/material"
import { ChecklistData } from "../types"

interface StepReviewProps {
    formData: ChecklistData
}

export default function StepReview({ formData }: StepReviewProps) {
    return (
        <Box>
            <Typography variant="h6" sx={{ mb: 3, color: "#1B4D3E", fontWeight: 600 }}>
                Checklist Review
            </Typography>
            <Card sx={{ bgcolor: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: "grid", gap: 2 }}>
                        <Box>
                            <Typography variant="caption" sx={{ color: "#666666", textTransform: "uppercase", letterSpacing: 1 }}>Event</Typography>
                            <Typography sx={{ color: "#1A1A1A", fontWeight: 500 }}>{formData.eventName}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: "#666666", textTransform: "uppercase", letterSpacing: 1 }}>Date</Typography>
                            <Typography sx={{ color: "#1A1A1A", fontWeight: 500 }}>{formData.eventDate}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: "#666666", textTransform: "uppercase", letterSpacing: 1 }}>Type</Typography>
                            <Typography sx={{ color: "#1A1A1A", fontWeight: 500 }}>{formData.eventType}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: "#666666", textTransform: "uppercase", letterSpacing: 1 }}>Verified Items</Typography>
                            <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
                                {formData.securityItems.map((item) => (
                                    <Box key={item} sx={{ bgcolor: "#F5F3EF", px: 2, py: 0.5, borderRadius: 2, fontSize: 14 }}>
                                        {item}
                                    </Box>
                                ))}
                            </Box>
                        </Box>
                        <Box>
                            <Typography variant="caption" sx={{ color: "#666666", textTransform: "uppercase", letterSpacing: 1 }}>Responsible</Typography>
                            <Typography sx={{ color: "#1A1A1A", fontWeight: 500 }}>{formData.responsibleName} - {formData.responsiblePhone}</Typography>
                        </Box>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    )
}
