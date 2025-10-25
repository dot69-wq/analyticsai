"use client";
import React from "react";
import dynamic from "next/dynamic";

const HomePage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <HomePage />;
};

export default page;
