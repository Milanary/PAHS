export const courseData = {
  title: "Community-Based Palliative Care",
  description: "A comprehensive training curriculum for the PAHS Nepal Model.",
  categories: ["All", "Clinical", "Community", "Procedural", "Psychosocial", "Academic"],
  topics: [
    {
      id: "pain-mgmt",
      category: "Clinical",
      title: "Advanced Pain Management",
      icon: "Stethoscope",
      overview: "Deep dive into symptom relief and analgesia in resource-constrained environments.",
      content: "This module covers the WHO analgesic ladder, opioid rotation, and managing side effects in rural settings.",
      thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s1", title: "The WHO Ladder for Nepal", duration: "12:45", description: "Adapting international standards for local medication availability." },
        { id: "s2", title: "Opioid Procurement & Safety", duration: "15:20", description: "Legal and safety protocols for narcotic analgesia in health posts." }
      ],
      resources: [
        { title: "Pain Management Protocol 2026", type: "PDF", size: "2.5MB" },
        { title: "Symptom Log Sheet", type: "DOCX", size: "1.2MB" }
      ]
    },
    {
      id: "community-id",
      category: "Community",
      title: "Patient Identification",
      icon: "Users",
      overview: "Empowering FCHVs to identify unmet palliative needs in their communities.",
      content: "Focus on early screening and basic psychosocial assessments for chronic non-communicable diseases.",
      thumbnail: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s3", title: "Using the SPICT Tool", duration: "10:00", description: "Practical application of the Supportive and Palliative Care Indicators Tool." },
        { id: "s4", title: "Home Visit Protocols", duration: "08:30", description: "Safety and ethics when visiting terminal patients in their homes." }
      ],
      resources: [
        { title: "SPICT Nepal Translation", type: "PDF", size: "3.1MB" },
        { title: "FCHV Screening Checklist", type: "PDF", size: "1.8MB" }
      ]
    },
    {
      id: "opioid-safety",
      category: "Clinical",
      title: "Opioid Safety & Storage",
      icon: "ShieldCheck",
      overview: "Institutional protocols for the secure storage and clinical dispensing of narcotics.",
      content: "Crucial training for rural health posts handling morphine and other controlled substances.",
      thumbnail: "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s5", title: "Cold Chain & Security", duration: "09:15", description: "Physical security requirements for narcotic storage in secondary health units." },
        { id: "s6", title: "Register Maintenance", duration: "11:40", description: "Mandatory documentation and reporting workflows for opioid consumption." }
      ],
      resources: [
        { title: "Narcotic Register Template", type: "PDF", size: "1.2MB" }
      ]
    },
    {
      id: "home-care-nursing",
      category: "Procedural",
      title: "Home Care Nursing Basics",
      icon: "Activity",
      overview: "Functional skills for nurses delivering palliative interventions in the household context.",
      content: "Focus on wound care, catheterization, and hygiene maintenance for bed-bound patients.",
      thumbnail: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s7", title: "Pressure Sore Prevention", duration: "14:20", description: "Positioning and skin care techniques for long-term bed-bound patients." },
        { id: "s8", title: "Family Training Cycles", duration: "10:50", description: "How to teach family members basic nursing support tasks safely." }
      ],
      resources: [
        { title: "Nursing Field Guide", type: "PDF", size: "4.5MB" }
      ]
    },
    {
      id: "psychosocial-care",
      category: "Psychosocial",
      title: "Emotional Support & Ethics",
      icon: "Heart",
      overview: "Navigating end-of-life conversations and providing emotional bonding support.",
      content: "Training for all levels on dignity, compassion, and handling grief in conservative community settings.",
      thumbnail: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s9", title: "Breaking Bad News", duration: "18:00", description: "Culturally sensitive communication strategies for clinical updates." },
        { id: "s10", title: "Legacy Projects", duration: "12:30", description: "Helping patients and families find meaning and closure through creative legacy work." }
      ],
      resources: [
        { title: "Grief Counseling Handbook", type: "PDF", size: "2.8MB" }
      ]
    },
    {
      id: "district-mgmt",
      category: "Academic",
      title: "District Network Strategy",
      icon: "Map",
      overview: "Strategic oversight for district health leaders managing decentralized palliative units.",
      content: "Leadership training on resource allocation, task-shifting models, and network scalability.",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
      subtopics: [
        { id: "s11", title: "Scalability Protocols", duration: "15:45", description: "How to replicate the PAHS model in new district health posts." },
        { id: "s12", title: "Monitoring & Evaluation", duration: "13:10", description: "Key performance indicators for community-based palliative impact." }
      ],
      resources: [
        { title: "Strategic Roadmap 2030", type: "PDF", size: "5.2MB" }
      ]
    }
  ]
};
