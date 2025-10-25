"use client";
import React from "react";
import dynamic from "next/dynamic";

const User = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <User />;
};

export default page;
