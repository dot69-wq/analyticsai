"use client";
import React from "react";
import dynamic from "next/dynamic";

const Orch = dynamic(() => import("./SqlMainPage"), { ssr: false });

const page = () => {
  return <Orch />;
};

export default page;
