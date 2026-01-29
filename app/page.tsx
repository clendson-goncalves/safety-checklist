"use client"

import { useState, useEffect } from "react"
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Paper,
  Container,
  ThemeProvider,
  Card,
  CardContent,
} from "@mui/material"

import { wooliTheme } from "./theme"
import { ChecklistData, initialData } from "./types"

import StepBasicInfo from "./components/StepBasicInfo"
import StepSafetyItems from "./components/StepSafetyItems"
import StepResponsible from "./components/StepResponsible"
import StepReview from "./components/StepReview"

const steps = ["Basic Info", "Safety Items", "Responsible", "Review"]

export default function WizardPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState<ChecklistData>(initialData)
  const [savedChecklists, setSavedChecklists] = useState<ChecklistData[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("wooli-checklists")
    if (saved) {
      setSavedChecklists(JSON.parse(saved))
    }
  }, [])

  const handleDelete = (index: number) => {
    const newChecklists = savedChecklists.filter((_, i) => i !== index)
    localStorage.setItem("wooli-checklists", JSON.stringify(newChecklists))
    setSavedChecklists(newChecklists)
  }

  const handleNext = () => {
    setActiveStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const handleInputChange = (field: keyof ChecklistData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      securityItems: prev.securityItems.includes(item)
        ? prev.securityItems.filter((i) => i !== item)
        : [...prev.securityItems, item],
    }))
  }

  const handleSave = () => {
    const newChecklists = [...savedChecklists, { ...formData, savedAt: new Date().toISOString() }]
    localStorage.setItem("wooli-checklists", JSON.stringify(newChecklists))
    setSavedChecklists(newChecklists)
    setFormData(initialData)
    setActiveStep(0)
  }

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <StepBasicInfo formData={formData} handleInputChange={handleInputChange} />
      case 1:
        return <StepSafetyItems formData={formData} handleCheckboxChange={handleCheckboxChange} />
      case 2:
        return <StepResponsible formData={formData} handleInputChange={handleInputChange} />
      case 3:
        return <StepReview formData={formData} />
      default:
        return null
    }
  }

  return (
    <ThemeProvider theme={wooliTheme}>
      <Box sx={{ bgcolor: "#F5F3EF", minHeight: "100vh", py: 4 }}>
        <Container maxWidth="md">

          <Box sx={{ textAlign: "center", mb: 5 }}>
            <Typography variant="h3" sx={{ fontWeight: 700, color: "#1A1A1A", mb: 2 }}>
              Safety Checklist
            </Typography>
            <Typography sx={{ color: "#666666", maxWidth: 500, mx: "auto" }}>
              Without a clear system, even well-intentioned efforts feel uncertain and incomplete. Complete this checklist to ensure your event is safe.
            </Typography>
          </Box>

          <Paper sx={{ p: 4, bgcolor: "#FFFFFF", borderRadius: 4 }}>
            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        "&.Mui-active": { color: "#1B4D3E" },
                        "&.Mui-completed": { color: "#1B4D3E" },
                      }
                    }}
                    sx={{
                      "& .MuiStepLabel-label": { color: "#666666" },
                      "& .MuiStepLabel-label.Mui-active": { color: "#1A1A1A", fontWeight: 600 },
                      "& .MuiStepLabel-label.Mui-completed": { color: "#1B4D3E" },
                    }}>
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            <Box sx={{ minHeight: 320 }}>{renderStepContent(activeStep)}</Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4, pt: 3, borderTop: "1px solid #E5E5E5" }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{
                  color: "#666666",
                  textTransform: "none",
                  "&:hover": { color: "#1A1A1A", bgcolor: "transparent" }
                }}
              >
                Back
              </Button>
              {activeStep === steps.length - 1 ? (
                <Button variant="contained" onClick={handleSave}>
                  Save Checklist
                </Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              )}
            </Box>
          </Paper>

          {savedChecklists.length > 0 && (
            <Paper sx={{ p: 4, mt: 4, bgcolor: "#FFFFFF", borderRadius: 4 }}>
              <Typography variant="h5" sx={{ mb: 3, color: "#1A1A1A", fontWeight: 600 }}>
                Saved Checklists ({savedChecklists.length})
              </Typography>
              <Box sx={{ display: "grid", gap: 2 }}>
                {savedChecklists.map((checklist, index) => (
                  <Card key={index} sx={{ bgcolor: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: 3 }}>
                    <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box>
                        <Typography variant="h6" sx={{ color: "#1A1A1A", fontWeight: 600 }}>{checklist.eventName}</Typography>
                        <Typography sx={{ color: "#666666", fontSize: 14 }}>
                          {checklist.eventDate} - {checklist.eventType}
                        </Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Box sx={{ bgcolor: "#F5F3EF", px: 2, py: 1, borderRadius: 2 }}>
                          <Typography sx={{ color: "#1B4D3E", fontWeight: 500, fontSize: 14 }}>{checklist.responsibleName}</Typography>
                        </Box>
                        <Button
                          onClick={() => handleDelete(index)}
                          sx={{
                            minWidth: "auto",
                            color: "#E57373",
                            p: 1,
                            "&:hover": { bgcolor: "#FEE2E2" }
                          }}
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6" />
                          </svg>
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Paper>
          )}
        </Container>
      </Box >
    </ThemeProvider >
  )
}
