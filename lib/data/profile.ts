import type { Social } from "./types"

export const profile = {
  name: "Mark Andrei Condino",
  firstName: "Mark Andrei",
  lastName: "Condino",
  role: "Software Developer",
  tagline: "Building web, mobile, and AI products from idea to deployment",
  focus: "Web, mobile, and AI products",
  location: "Metro Manila, Philippines",
  email: "markandreicondino@gmail.com",
  resumeUrl: "/docs/condino_resume.pdf",
  photo: "/images/mark-profile.jpg",
  bio: [
    "I build web, mobile, and AI-enabled products end to end, from requirements and interface design to authentication, databases, deployment, and handoff.",
    "Freelancing since 2023, I've shipped 10+ responsive websites and 3+ Android apps. At Ethos Bytes (Australia) I worked across design, development, and testing with Docker, Django, and React, and implemented OAuth 2.0 authentication with Microsoft Entra.",
    "Outside client work, I lead 50+ members as Open Source President and serve as Lead Cloud Security Officer, implementing AWS compliance standards.",
  ],
  experience: [
    { organization: "Tacci Bots", role: "AI Engineer Intern" },
    { organization: "Freelance", role: "Full-Stack Developer" },
    { organization: "Ethos Bytes", role: "Software Developer" },
  ],
  stats: [
    { value: "10+", label: "Websites Delivered" },
    { value: "3+", label: "Android Apps" },
  ],
}

export const githubProfileUrl = "https://github.com/NOTMORSE-PROG"

export const socials: Social[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mark-andrei-condino-0323a5327" },
  { name: "GitHub", url: githubProfileUrl },
  { name: "X", url: "https://x.com/Markinthov" },
]
