"use client";

import { useParams } from "next/navigation";
import Topbar from "../../../components/headers/Topbar";
import Header1 from "../../../components/headers/Header1";
import Footer1 from "../../../components/footers/Footer1";
import SeasonDetails from "./SeasonDetails";

export default function SeasonCardPage() {
  const params = useParams();
  const seasonName = params?.name;

  if (!seasonName) {
    return <p className="text-center py-10">Loading season details...</p>;
  }

  return (
    <>
      <Topbar />
      <Header1 />
      <SeasonDetails name={seasonName} />
      <Footer1 />
    </>
  );
}
