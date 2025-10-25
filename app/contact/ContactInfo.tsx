// components/ContactInfo.tsx

import React from "react";
import { Box, Grid, Typography } from "@mui/material";

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const ContactCard: React.FC<ContactCardProps> = ({ icon, label, value }) => {
  return (
    <Box
      sx={{
        backgroundColor: "#003549",
        borderRadius: '18.73px',
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        color: "white",
        height: "100%",
      }}
    >
      <Box
        sx={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: "#002B3A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
        }}
      >
        {icon}
      </Box>
      <Typography sx={{
fontWeight: 400,
fontsize: '16.85px',
color:'#C8C8CD',
textAlign:'left',

        }}>
        {label}
      </Typography>
      <Typography sx={{
fontWeight: 600,
fontsize: '22.47px',
color:'#FEFEFE',
textAlign:'left',

        }}>
        {value}
      </Typography>
    </Box>
  );
};

const ContactInfo: React.FC = () => {
  return (
    <Box sx={{ mx: "auto", mt: 12 , mb: 4}}>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <ContactCard
            icon={<svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_883_1244)">
<path d="M37.7499 27.8986C37.4924 26.4207 36.2267 25.2424 34.6708 25.0349L26.0422 23.88C24.4769 23.6662 22.9257 24.498 22.278 25.8932C22.1126 26.249 21.9737 26.6189 21.8613 26.9997C19.444 25.9915 17.2747 24.5355 15.402 22.6643C13.5293 20.7931 12.0748 18.6239 11.0666 16.2065C11.449 16.0926 11.8173 15.9537 12.1731 15.7867C13.5683 15.1375 14.3938 13.591 14.1847 12.0241L13.0299 3.39707C12.8223 1.84115 11.6456 0.573937 10.1396 0.313316C9.59186 0.2228 9.13616 0.180664 8.70075 0.180664C5.86825 0.180664 3.18869 1.67729 1.70768 4.08842C0.106496 6.69776 0.329663 10.0375 0.701087 12.6546C1.54537 18.5818 4.59012 24.5417 9.05657 29.0082C12.376 32.3276 16.4788 34.8152 20.9203 36.201C23.1816 36.908 26.0126 37.6446 28.7374 37.6446C30.7771 37.6446 32.7575 37.231 34.3946 36.084C36.5825 34.5483 37.8872 32.0373 37.8872 29.364C37.8872 28.9286 37.8451 28.4713 37.7499 27.8986Z" fill="#00ADED"/>
</g>
<defs>
<clipPath id="clip0_883_1244">
<rect width="37.4545" height="37.4545" fill="white" transform="translate(0.436523 0.181763)"/>
</clipPath>
</defs>
</svg>
}
            label="Phone"
            value="+44 123 456 7890"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ContactCard
            icon={<svg width="39" height="38" viewBox="0 0 39 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_883_1252)">
<path d="M31.2385 4.08032H18.7536C15.7057 4.08032 13.1323 6.04356 12.1616 8.76214H20.3142C25.046 8.76214 28.8976 12.6122 28.8976 17.3455V22.8076H31.2385C35.1103 22.8076 38.2612 19.6567 38.2612 15.7849V11.103C38.2612 7.23119 35.1103 4.08032 31.2385 4.08032ZM27.3369 17.3455C27.3369 13.4736 24.1861 10.3227 20.3142 10.3227H7.82937C3.9575 10.3227 0.806641 13.4736 0.806641 17.3455V22.0273C0.806641 25.8992 3.9575 29.05 7.82937 29.05H8.60967V32.9515C8.60967 33.2668 8.80007 33.5524 9.0919 33.6725C9.18866 33.7131 9.2901 33.7318 9.38997 33.7318C9.59285 33.7318 9.79261 33.6522 9.94243 33.504L14.3964 29.05H20.3158C24.1876 29.05 27.3385 25.8992 27.3385 22.0273V18.9061L27.3369 17.3455Z" fill="#00ADED"/>
</g>
<defs>
<clipPath id="clip0_883_1252">
<rect width="37.4545" height="37.4545" fill="white" transform="translate(0.797852 0.181763)"/>
</clipPath>
</defs>
</svg>
}
            label="Email"
            value="info@solvio.com"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <ContactCard
            icon={<svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_883_1262)">
<path d="M18.8921 0.179565C11.5775 0.179565 5.62695 6.13016 5.62695 13.4447C5.62695 26.2698 17.8605 36.9943 18.3818 37.4437C18.5285 37.5701 18.7111 37.6341 18.8921 37.6341C19.0731 37.6341 19.2557 37.5701 19.4024 37.4437C19.9237 36.9927 32.1573 26.2682 32.1573 13.4447C32.1573 6.13016 26.2067 0.179565 18.8921 0.179565ZM18.8921 20.4674C15.014 20.4674 11.8694 17.3228 11.8694 13.4447C11.8694 9.56661 15.014 6.42199 18.8921 6.42199C22.7702 6.42199 25.9148 9.56661 25.9148 13.4447C25.9148 17.3228 22.7702 20.4674 18.8921 20.4674Z" fill="#00ADED"/>
</g>
<defs>
<clipPath id="clip0_883_1262">
<rect width="37.4545" height="37.4545" fill="white" transform="translate(0.166016 0.181763)"/>
</clipPath>
</defs>
</svg>
}
            label="Address"
            value="Washington Ave, NY"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactInfo;
