"use client";
import React from "react";
import dynamic from "next/dynamic";

const BlogPage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <BlogPage />;
};

export default page;
