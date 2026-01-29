export interface ChecklistData {
    eventName: string
    eventDate: string
    eventType: string
    securityItems: string[]
    responsibleName: string
    responsiblePhone: string
}

export const initialData: ChecklistData = {
    eventName: "",
    eventDate: "",
    eventType: "",
    securityItems: [],
    responsibleName: "",
    responsiblePhone: "",
}

export const securityOptions = [
    { label: "Emergency exits unlocked and clear", color: "#E57373" },
    { label: "Fire extinguishers verified and within date", color: "#FFB74D" },
    { label: "First aid kit available", color: "#81C784" },
    { label: "Children's area supervised", color: "#9575CD" },
    { label: "Emergency communication tested", color: "#64B5F6" },
    { label: "Trained volunteers present", color: "#F06292" },
]
