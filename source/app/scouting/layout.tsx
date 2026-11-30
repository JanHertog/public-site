import type { Metadata } from "next";
import DutchLangSetter from "./DutchLangSetter";
import "./scouting.css";

export const metadata: Metadata = {
  title: "Pizza bouwen | Scouting",
  description: "Stel je eigen scoutingpizza samen!",
};

export default function ScoutingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DutchLangSetter />
      {children}
    </>
  );
}
