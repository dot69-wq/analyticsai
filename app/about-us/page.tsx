"use client";
import React from "react";
import dynamic from "next/dynamic";

const AboutUsPage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <AboutUsPage />;
};

export default page;
