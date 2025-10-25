"use client";
import React from "react";
import dynamic from "next/dynamic";

const ConnectionPage = dynamic(() => import("./Connections"), { ssr: false });

const page = () => {
  return <ConnectionPage />;
};

export default page;
