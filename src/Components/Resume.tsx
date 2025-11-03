import {
  Avatar,
  Box,
  IconButton,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";

interface Experience {
  title: string;
  period: string;
  details: string;
}

interface ResumeFormFillProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export default function Resume({ onSubmit, initialData }: ResumeFormFillProps) {
  const [image, setImage] = useState<string | null>(initialData?.image || null);
  const [formData, setFormData] = useState<{
    name: string;
    role: string;
    email: string;
    linkedin: string;
    address: string;
    summary: string;
    skills: string;
    certifications: string;
    projects: string;
    experiences: Experience[];
  }>({
    name: initialData?.name || "",
    role: initialData?.role || "",
    email: initialData?.email || "",
    linkedin: initialData?.linkedin || "",
    address: initialData?.address || "",
    summary: initialData?.summary || "",
    skills: initialData?.skills || "",
    certifications: initialData?.certifications || "",
    projects: initialData?.projects || "",
    experiences: initialData?.experiences || [
      { title: "", period: "", details: "" },
    ],
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSubmit({ ...formData, image }); // send image and form data
  };

  return (
    <Box
      sx={{
        padding: 4,
        display: "flex",
        flexDirection: "row",
        border: "1px solid #ddd",
        margin: "70 20 20 20",
        gap: 4,
        backgroundColor: "white",
      }}
    >
      {/* LEFT SIDE FORM */}
      <Box
        sx={{
          color: "white",
          maxWidth: "50%",
          backgroundColor: "#2F9C8F",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
          PROFILE SUMMARY
        </Typography>
        <TextField
          name="summary"
          multiline
          rows={5}
          fullWidth
          placeholder="Write your profile summary here..."
          value={formData.summary}
          onChange={handleChange}
          variant="outlined"
          sx={{ backgroundColor: "white", borderRadius: 1, mb: 3 }}
        />

        <Typography variant="h6" sx={{ fontWeight: "bold", mt: 2, mb: 1 }}>
          SKILLS
        </Typography>
        <TextField
          name="skills"
          multiline
          rows={3}
          fullWidth
          placeholder="E.g. C#, ASP.NET Core, React, JavaScript"
          value={formData.skills}
          onChange={handleChange}
          variant="outlined"
          sx={{ backgroundColor: "white", borderRadius: 1, mb: 3 }}
        />

        <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
          CERTIFICATIONS
        </Typography>
        <TextField
          name="certifications"
          multiline
          rows={4}
          fullWidth
          placeholder="List your certifications..."
          value={formData.certifications}
          onChange={handleChange}
          variant="outlined"
          sx={{ backgroundColor: "white", borderRadius: 1 }}
        />
        <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
          PROJECTS
        </Typography>
        <TextField
          name="projects"
          multiline
          rows={4}
          fullWidth
          placeholder="List your projects..."
          value={formData.projects}
          onChange={handleChange}
          variant="outlined"
          sx={{ backgroundColor: "white", borderRadius: 1 }}
        />
      </Box>

      {/* RIGHT SIDE FORM */}
      <Box sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", flexDirection: "column", mb: 2 }}>
          {/* PROFILE IMAGE UPLOAD */}
          <Box
            sx={{
              ml: "35%",
              position: "relative",
              width: 135,
              height: 135,
            }}
          >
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

          {/* BASIC DETAILS */}
          <TextField
            name="name"
            label="Full Name"
            value={formData.name}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />
          <TextField
            name="role"
            label="Role / Position"
            value={formData.role}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />
          <TextField
            name="email"
            label="Email"
            value={formData.email}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />
          <TextField
            name="linkedin"
            label="LinkedIn URL"
            value={formData.linkedin}
            onChange={handleChange}
            sx={{ mt: 2 }}
          />
          <TextField
            name="address"
            label="Address"
            value={formData.address}
            onChange={handleChange}
            sx={{ mt: 2, mb: 2 }}
          />

          {/* EXPERIENCE SECTION */}
          <Typography variant="h6" sx={{ fontWeight: "bold", mt: 3, mb: 1 }}>
            EXPERIENCE
          </Typography>
          {formData.experiences.map((exp: Experience, index: number) => (
            <Box key={index} sx={{ mb: 3 }}>
              <TextField
                label="Job Title & Company"
                fullWidth
                value={exp.title}
                onChange={(e) => {
                  const newExp = [...formData.experiences];
                  newExp[index].title = e.target.value;
                  setFormData({ ...formData, experiences: newExp });
                }}
                sx={{ mb: 1 }}
              />
              <TextField
                label="Duration"
                fullWidth
                value={exp.period}
                onChange={(e) => {
                  const newExp = [...formData.experiences];
                  newExp[index].period = e.target.value;
                  setFormData({ ...formData, experiences: newExp });
                }}
                sx={{ mb: 1 }}
              />
              <TextField
                label="Details (use new line for multiple points)"
                fullWidth
                multiline
                rows={3}
                value={exp.details}
                onChange={(e) => {
                  const newExp = [...formData.experiences];
                  newExp[index].details = e.target.value;
                  setFormData({ ...formData, experiences: newExp });
                }}
              />
              {formData.experiences.length > 1 && (
                <Button
                  variant="outlined"
                  color="error"
                  sx={{ mt: 1 }}
                  onClick={() => {
                    const newExp = formData.experiences.filter(
                      (_, i) => i !== index
                    );
                    setFormData({ ...formData, experiences: newExp });
                  }}
                >
                  Remove
                </Button>
              )}
            </Box>
          ))}
          <Button
            variant="contained"
            sx={{ mt: 2, mb: 2, width: "23%", color: "white" }}
            onClick={() => {
              setFormData({
                ...formData,
                experiences: [
                  ...formData.experiences,
                  { title: "", period: "", details: "" },
                ],
              });
            }}
          >
            <AddIcon />
            Add Experience
          </Button>

          {/* SUBMIT BUTTON */}
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              backgroundColor: "#2F9C8F",
              "&:hover": { backgroundColor: "#247a71" },
            }}
          >
            Submit Resume Details
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
