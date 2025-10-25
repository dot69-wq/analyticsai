// app/components/FAQSection.tsx
"use client";

import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Can I upgrade or downgrade anytime?",
    answer: "Yes, monthly plans are flexible with prorated billing.",
  },
  {
    question: "What is a Creator vs Viewer?",
    answer: "Creators can build dashboards and queries, while Viewers can only access and view them.",
  },
  {
    question: "How is AI usage counted?",
    answer: "AI queries are counted per unique request made by users.",
  },
  {
    question: "Do you support Snowflake, Postgres, MySQL?",
    answer: "Yes, we support all major databases including Snowflake, Postgres, and MySQL.",
  },
  {
    question: "Is there a trial for Growth plan?",
    answer: "Yes, you can try the Growth plan with a free trial before subscribing.",
  },
];

export default function FAQSection() {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange = (index: number) => {
    setExpanded(expanded === index ? false : index);
  };

  return (
    <Box sx={{ mt: 9 ,mb: 4}}>
      <Typography
        variant="h6"
        sx={{ color: '#00ADED', textAlign: "left",
             fontFamily: "var(--font-poppins)",
fontWeight: 600,
fontSize: '30px',
mb: 3,
 }}
      >
        Frequently Asked Question
      </Typography>

      {faqs.map((faq, index) => {
        const isOpen = expanded === index;
        return (
          <Accordion
            key={index}
            expanded={isOpen}
            onChange={() => handleChange(index)}
            sx={{
              mb: 1.5,
              borderRadius: "8px",
              backgroundColor: isOpen ? "#00ADED" : "#0E0E0E",
              color: isOpen ? "#0E0E0E" : "#FEFEFE",
              "&:before": { display: "none" }, // remove default divider line
              p: 1.5,
            }}
          >
            <AccordionSummary
              expandIcon={isOpen ? <RemoveIcon sx={{ color: "white" }} /> : <ExpandMoreIcon sx={{ color: "white" }} />}
            >
              <Typography sx={{ textAlign: "left",
             fontFamily: "var(--font-poppins)",
fontWeight: 600,
fontSize: '20px',

 }}>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography sx={{ fontFamily: "var(--font-poppins)",
fontweight: 400,
fontsize: '16px',
color: '#1A1A1A',
textAlign: 'left',
 }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
