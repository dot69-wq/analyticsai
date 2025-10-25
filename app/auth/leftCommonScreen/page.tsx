"use client";
import React from "react";
import dynamic from "next/dynamic";

const ForgotPasswordPage = dynamic(() => import("./Component"), { ssr: false });

const page = () => {
  return <ForgotPasswordPage />;
};

export default page;
