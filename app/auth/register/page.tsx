"use client";
import React from "react";
import dynamic from "next/dynamic";

const RegisterPage = dynamic(() => import("./Component"), { ssr: false });

const page = () => {
  return <RegisterPage />;
};

export default page;
