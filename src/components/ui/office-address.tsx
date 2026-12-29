import { Fragment } from "react";
import { fullAddress } from "@/data/company";

/** The office address, allowed to wrap only at commas so "Sector H-3" stays whole. */
export function OfficeAddress() {
  const parts = fullAddress.split(", ");
  return (
    <span>
      {parts.map((part, index) => (
        <Fragment key={part}>
          <span className="whitespace-nowrap">
            {part}
            {index < parts.length - 1 ? "," : ""}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
