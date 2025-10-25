"use client";
import React from "react";
import dynamic from "next/dynamic";

const Conversation = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <Conversation />;
};

export default page;
