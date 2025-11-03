import {
  Avatar,
  Box,
  Typography,
  Link,
  Button,
  IconButton,
} from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

interface ResumePageProps {
  resumeData: any;
  onBack: () => void;
}

export default function ResumeDownload({
  resumeData,
  onBack,
}: ResumePageProps) {
  const {
    name,
    role,
    email,
    linkedin,
    address,
    summary,
    skills,
    certifications,
    projects,
    experiences,
  } = resumeData;
  const [image, setImage] = useState<string | null>(resumeData?.image || null);
  const resumeRef = useRef<HTMLDivElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  // const handleDownload = async () => {
  //   if (!resumeRef.current) return;
  //   const canvas = await html2canvas(resumeRef.current, { scale: 2 });
  //   const imgData = canvas.toDataURL("image/png");
  //   const pdf = new jsPDF("p", "mm", "a4");
  //   const pdfWidth = pdf.internal.pageSize.getWidth();
  //   const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  //   pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
  //   pdf.save(`${name || "resume"}.pdf`);
  // };
  const handleDownload = async () => {
    if (!resumeRef.current) return;

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Use html2canvas to convert the resume div to canvas
    const canvas = await html2canvas(resumeRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Add extra pages if content overflows
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`${name || "resume"}.pdf`);
  };

  return (
    <Box sx={{ p: 2 }}>
      <Button
        variant="contained"
        sx={{
          mb: 2,
          backgroundColor: "#2F9C8F",
          "&:hover": { backgroundColor: "#247a71" },
        }}
        onClick={handleDownload}
      >
        Download Resume
      </Button>
      <Button
        variant="contained"
        sx={{
          mb: 2,
          backgroundColor: "#2F9C8F",
          "&:hover": { backgroundColor: "#247a71" },
          ml: 2,
        }}
        onClick={onBack}
      >
        <ArrowBackIcon /> Back
      </Button>

      <Box
        ref={resumeRef}
        sx={{
          display: "flex",
          flexDirection: "row",
          border: "1px solid grey",
          gap: 4,
          backgroundColor: "white",
        }}
      >
        {/* LEFT PANEL */}
        <Box
          sx={{
            maxWidth: "40%",
            backgroundColor: "#2F9C8F",
            color: "white",
            p: 3,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            PROFILE SUMMARY
          </Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>
            {summary}
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: "bold", mt: 2, mb: 1 }}>
            SKILLS
          </Typography>
          <Typography variant="body2">
            {skills.split(",").map((s: string, i: number) => (
              <div key={i}>{s.trim()}</div>
            ))}
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
            CERTIFICATIONS
          </Typography>
          <Typography variant="body2">
            {certifications.split(",").map((c: string, i: number) => (
              <div key={i}>{c.trim()}</div>
            ))}
          </Typography>

          <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
            PROJECTS
          </Typography>
          <Typography variant="body2">
            {projects.split(",").map((c: string, i: number) => (
              <div key={i}>{c.trim()}</div>
            ))}
          </Typography>
        </Box>

        {/* RIGHT PANEL */}
        <Box sx={{ flex: 1, p: 2 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box sx={{ position: "relative", width: 135, height: 135 }}>
              <Avatar
                src={image || undefined}
                sx={{
                  width: 135,
                  height: 135,
                  border: "2px solid #ccc",
                  boxShadow: 2,
                }}
              />
              <IconButton
                component="label"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  backgroundColor: "white",
                  border: "1px solid gray",
                  "&:hover": { backgroundColor: "#eee" },
                }}
              >
                <CameraAltIcon />
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </IconButton>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: "bold", mt: 2 }}>
              {name}
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{ color: "#2F9C8F", fontWeight: "bold" }}
            >
              {role}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, textAlign: "center" }}>
              <Link href={`mailto:${email}`} underline="hover" color="inherit">
                Email: {email}
              </Link>
              <br />
              <Link href={linkedin} underline="hover" color="inherit">
                LinkedIn
              </Link>
              <br />
              Address: {address}
            </Typography>
          </Box>

          <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
            EXPERIENCE
          </Typography>
          {experiences.map((exp: any, i: number) => (
            <Box key={i} sx={{ mb: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                {exp.title}
              </Typography>
              <Typography variant="caption">{exp.period}</Typography>
              <ul>
                {exp.details.split("\n").map((d: string, j: number) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
