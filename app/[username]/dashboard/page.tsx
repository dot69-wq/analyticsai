"use client";
import React from "react";
import dynamic from "next/dynamic";

const Dashboard = dynamic(() => import("./Dashboard"), { ssr: false });

const page = () => {
  return <Dashboard />;
};

export default page;
