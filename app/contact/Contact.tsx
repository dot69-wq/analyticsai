import { headerCss } from '@/app/[username]/connection/snowflake/MainComponent';
import { Box, Button, Grid, TextField, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import ContactInfo from './ContactInfo';

const About = () => {
  const theme = useTheme();
  const isBelowXl = useMediaQuery(theme.breakpoints.down("xl"));

  // Calculate responsive values (20% reduction when below xl)
  const headingFontSize = isBelowXl ? "56px" : "70px";  // 70px - 20% = 56px
  const subHeadingFontSize = isBelowXl ? "20.8px" : "26px"; // 26px - 20% = 20.8px

  const textCss = {
     ...headerCss,
      color: "#171717",
      mb: 1,
      textAlign: 'left',
      fontWeight: 500,
      fontSize:  isBelowXl ? '20px' : '22px',
  }

  return (
    <Box
      sx={{
        py: 4,
        px: 4,
        textAlign: "center",
        maxWidth: "1300px",
        width: "100%",
        mx: "auto",
      }}
    >
      <Box textAlign="center" mx="auto" px={2} mb={8}>
        <Typography
          sx={{
            fontSize: headingFontSize,
            fontWeight: 700,
            fontFamily: "var(--font-plus-jakarta-sans)",
            color: "#1B1B1B",
          }}
        >
          Contact
        </Typography>
        <Typography
          sx={{
            fontSize: subHeadingFontSize,
            fontWeight: 400,
            fontFamily: "var(--font-poppins)",
            color: "#484848",
            textAlign: 'center'
          }}
        >
          Get in touch with our team for product demos, <br/> partnerships, or general inquiries
        </Typography>
      </Box>

        <Grid container rowSpacing={2} columnSpacing={4} sx={{
        maxWidth: "998px",
        width: "100%",
        mx: "auto",
      }}>
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                            sx={textCss}
                        >
                            Select Topic
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Select Topic"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                          sx={textCss}
                        >
                            Full Name
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Full Name"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                               sx={textCss}
                        >
                            Work Email
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Work Email"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                               sx={textCss}
                        >
                            Company Name
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Company Name"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                               sx={textCss}
                        >
                            Phone (optional)
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Phone (optional)"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                               sx={textCss}
                        >
                            Country
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            placeholder="Country"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "48px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>

                <Grid item xs={12}>
                    <Box sx={{ mb: 1 }}>
                        <Typography
                               sx={textCss}
                        >
                            Message
                        </Typography>

                        <TextField
                            fullWidth
                            variant="outlined"
                            // value={formData?.port || ""}
                            // disabled={isDisabled}
                            // onChange={handleChange}
                            name="Description"
                            //error={errors.port}
                            // helperText={errors.port ? "port is required" : ""}
                            //placeholder="Message"
                            autoComplete="off"
                            InputProps={{
                                disableUnderline: true,
                                style: {
                                    backgroundColor: "#F3F3F3",
                                    color: theme.palette.text.primary,
                                    borderRadius: "5px",
                                    height: "148px",
                                    // border: errors.port ? "1px solid #FF6A55" : "none",
                                },
                            }}
                            sx={{
                                input: {
                                    color: theme.palette.text.primary,
                                    fontSize: "14px",
                                },
                                "& .MuiFilledInput-input": {
                                    padding: { xs: "3px 12px", sm: "3px 15px" },
                                },
                                "& .MuiInputBase-root": {
                                    height: { xs: "32px", sm: "36px" },
                                },
                                "&::placeholder": {
                                    color: "#a0a0a0",
                                    fontSize: "14px",
                                },
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "4px",
                                    backgroundColor: "#404040",
                                    "&:hover fieldset": {
                                        border: "none",
                                    },
                                    "& fieldset": {
                                        border: "none", // This removes the border completely
                                    },
                                    "&.Mui-focused fieldset": {
                                        border: "none",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        fontSize: "14px",
                                        // color: errors.port ? "#FF6A55" : undefined, // Red when error, default otherwise
                                        // opacity: errors.port ? 1 : 0.6, // Make it more visible when error
                                    },
                                },
                            }}
                        />
                    </Box>
                </Grid>
                <Button
                        variant="contained"
                        size="large"
                        sx={{
                            backgroundColor: "#00ADED",
                            textTransform: "none",
                            borderRadius: "20px",
                            fontWeight: 600,
                            mt:2,
                            ml:4,
                            "&:hover": {
                                backgroundColor: "#0095cc",
                            },
                        }}
                    >
                        Send Message
                    </Button>

            </Grid>

           <ContactInfo />

  
    </Box>
  )
}

export default About
