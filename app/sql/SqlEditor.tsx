"use client";

import theme from "@/theme";
import { Box, Card,  CardContent,  Grid,  List,  ListItem,  ListItemIcon,  ListItemText,  Typography } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";

const featuresKey = [
  "Natural Language → SQL conversion",
  "Live query result preview with table/grid",
  "AI debug assistant: explains, fixes, and suggests",
  "Auto-complete and smart suggestions",
  "Query history and version control",
  "Works across Postgres, Snowflake, MySQL, Oracle",
];


const features = [
  {
    title: "Write without writing code",
    description:
      'No need to memorize syntax. Ask, “What are top 10 customers by revenue last quarter?” and Solvio writes optimized SQL for your schema.',
  },
  {
    title: "Preview live results instantly",
    description:
      "Get immediate data output from your queries — including table previews, charts, and downloadable formats.",
  },
  {
    title: "AI-powered assistance & explanation",
    description:
      "Confused by a JOIN or WHERE clause? Solvio explains your query, suggests improvements, and highlights potential issues.",
  },
  {
    title: "Edit or override anytime",
    description:
      "You're always in control. Modify the AI-generated SQL or write your own — Solvio adapts in real-time.",
  },
];


export default function ServicesSection() {
  return (
    <Box sx={{
      py: 4, px: 4, textAlign: "center", maxWidth: "1300px",
      width: "100%",
      mx: "auto",
    }}>
      <Typography sx={{
        fontWeight: 700,
        fontSize: "70px",
        color: "#1b1b1b",
        fontFamily: "var(--font-plus-jakarta-sans)",
            [theme.breakpoints.down("xl")]: {
      fontSize: "56px", // 70px → 56px (20% smaller)
    },
      }} >
        SQL Ai Editor
      </Typography>
      <Typography sx={{
        fontWeight: 400,
        fontSize: '26px',
        color: "#484848",
        fontFamily: "var(--font-poppins)",
          [theme.breakpoints.down("xl")]: {
      fontSize: "20.8px", // 26px → 20.8px (20% smaller)
    },
      }} mb={8}>
        Turn plain language into SQL instantly, preview <br /> results, and debug with AI assistance
      </Typography>


       {/* <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#0090d9", // background blue
        p: 4,
      }}
    >
      <Grid
        container
        spacing={6}
        alignItems="center"
        justifyContent="center"
        sx={{
          maxWidth: "1200px",
          bgcolor: "#0090d9",
        }}
      >
      
        <Grid item xs={12} md={6}>
          <Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="white"
              gutterBottom
            >
              Turn natural language into <br /> SQL instantly
            </Typography>
            <Typography
              variant="body1"
              color="white"
              sx={{ mb: 3, opacity: 0.9 }}
            >
              Write queries using plain English. Let Solvio’s AI do the heavy
              lifting — converting questions into SQL you can run, preview, and
              debug in seconds.
            </Typography>
            <Box display="flex" gap={2}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "white",
                  color: "#0090d9",
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#f2f2f2" },
                }}
              >
                Try SQL Editor
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "white",
                  color: "white",
                  fontWeight: "bold",
                  "&:hover": { borderColor: "white", bgcolor: "rgba(255,255,255,0.1)" },
                }}
              >
                Book a Demo
              </Button>
            </Box>
          </Box>
        </Grid>


        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 3,
              overflow: "hidden",
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Box
                component="img"
                src="/sql-editor.png" // replace with your image path
                alt="SQL Editor"
                sx={{
                  width: "100%",
                  display: "block",
                }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </Box> */}

    <Box sx={{ py: 8, px: { xs: 2, md: 6 } }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
      >
        What You Can Do
      </Typography>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
                height: "100%",
              }}
            >
              <CardContent>
                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  color="#0090d9"
                  gutterBottom
                >
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>

      <Box sx={{ py: 8, px: { xs: 2, md: 6 } }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        gutterBottom
        textAlign="left"
      >
        Key Features
      </Typography>

      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} sm={6}>
          <List>
            {featuresKey.slice(0, 3).map((feature, index) => (
              <ListItem key={index} disablePadding sx={{ mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <CircleIcon sx={{ fontSize: 10, color: "#10b981" }} /> 
                </ListItemIcon>
                <ListItemText primary={feature} />
              </ListItem>
            ))}
          </List>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} sm={6}>
          <List>
            {featuresKey.slice(3).map((feature, index) => (
              <ListItem key={index} disablePadding sx={{ mb: 1 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <CircleIcon sx={{ fontSize: 10, color: "#10b981" }} />
                </ListItemIcon>
                <ListItemText primary={feature} />
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>
    </Box>

     
    </Box>
  );
}