"use client";

import { Download } from "lucide-react";
import { Button } from "./ui/button";

export default function DownloadButton() {
  const handleOpen = () => {
    window.open("/michael-kevin-montolalu-resume.pdf", "_blank");
    // no extra features needed; browser will open PDF in new tab if possible
  };

  return (
    <Button
      onClick={handleOpen}
      className="rounded-lg shadow-none hover:cursor-pointer"
      variant="outline"
      size="lg"
    >
      Download CV <Download />
    </Button>
  );
}
