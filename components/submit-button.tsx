"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";

export default function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <div className="flex justify-end mt-2">
      <Button type="submit" disabled={pending} className="cursor-pointer">
        {pending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </>
        )}
      </Button>
    </div>
  );
}
