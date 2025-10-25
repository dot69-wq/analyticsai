"use client";
import React from "react";
import dynamic from "next/dynamic";

const ContactPage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <ContactPage />;
};

export default page;
