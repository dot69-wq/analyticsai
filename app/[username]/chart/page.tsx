"use client";
import React from "react";
import dynamic from "next/dynamic";

const ChartPage = dynamic(() => import("./ChartPage"), { ssr: false });

const page = () => {
  return <ChartPage />;
};

export default page;
