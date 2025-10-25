import React, { useState } from "react";
import SqlPageComponent from "./mySql/Component";
import PostgrePageComponent from "./postgreSql/Component";
import SnowFlakeComponent from "./snowflake/Component";

export interface ValueTypes {
  value: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
  // or alternatively:
  // setValue: (value: number) => void;
  statusHeight?: number; // Add this
  setStatusHeight?: React.Dispatch<React.SetStateAction<number>>; // Add this
}

const Connections = () => {
  const [value, setValue] = useState(0);

  const commonProps = {
    value,
    setValue,
  };

  return (
    <>
      {value === 1 ? (
        <PostgrePageComponent {...commonProps} />
      ) : value === 2 ? (
        <SqlPageComponent {...commonProps} />
      ) : (
        <SnowFlakeComponent {...commonProps} />
      )}
    </>
  );
};

export default Connections;
