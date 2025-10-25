"use client";
import React from "react";
import dynamic from "next/dynamic";

const LLM = dynamic(() => import("./Component"), { ssr: false });

const page = () => {
  return <LLM />;
};

export default page;
