"use client";
import React from "react";
import dynamic from "next/dynamic";

const PricingPage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <PricingPage />;
};

export default page;
