"use client";
import React from "react";
import dynamic from "next/dynamic";

const Workflow = dynamic(() => import("./Component"), { ssr: false });

const page = () => {
  return <Workflow />;
};

export default page;
