"use client";
import React from "react";
import dynamic from "next/dynamic";

const ProductPage = dynamic(() => import("./Main"), { ssr: false });

const page = () => {
  return <ProductPage />;
};

export default page;
