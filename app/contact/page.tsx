"use client";

import Image from "next/image";
import { useRef } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { sendEmail } from "@/actions/actions";
import SubmitButton from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div className="mt-16 p-4 mx-auto max-w-2xl">
      <motion.section
        id="contact"
        className="max-w mx-auto space-y-6"
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
        }}
        viewport={{
          once: true,
        }}
      >
        <Card className="px-8 py-8 shadow-none">
          <div className="flex items-center justify-center">
            <div className="relative w-16 h-16 md:w-24 md:h-24">
              <Image
                src="/email-white.png"
                alt="email-white"
                fill
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl md:text-4xl font-bold ml-4">Contact Me</h1>
          </div>
          <p className="text-muted-foreground mb-6 text-sm">
            Please contact me directly at{" "}
            <a
              className="underline hover:text-foreground transition-colors"
              href="mailto:montolalumichael@gmail.com"
            >
              montolalumichael@gmail.com
            </a>{" "}
            or through this form.
          </p>
          <Separator />
          <form
            className="mt-10 flex flex-col space-y-4"
            ref={formRef}
            action={async (formData) => {
              const { error } = await sendEmail(formData);

              if (error) {
                console.log(error);
                toast.error(error);
                return;
              }

              formRef.current?.reset();
              toast.success("Email sent successfully!");
            }}
          >
            <Input
              className="h-10 text-xs shadow-none"
              name="senderEmail"
              type="email"
              required
              maxLength={500}
              placeholder="Your email"
            />
            <Textarea
              className="h-32 resize-none text-xs shadow-none"
              name="message"
              placeholder="Your message"
              required
              maxLength={5000}
            />

            <SubmitButton />
          </form>
        </Card>
      </motion.section>
    </div>
  );
}
