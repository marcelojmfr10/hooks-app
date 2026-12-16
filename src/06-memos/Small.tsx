import React from "react";
import { memo } from "react";

export const Small = React.memo(({ value }: { value: number }) => {
  console.log("me volví a generar");
  return <small>{value}</small>;
});
