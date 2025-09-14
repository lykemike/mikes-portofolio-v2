"use client";

import { Button } from "@/components/ui/button";
import { TypeAnimation } from "react-type-animation";
import { Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import DownloadButton from "@/components/download-button";

export default function Home() {
  return (
    <div className="relative z-20 w-full max-w-4xl mx-auto mt-16 px-7 md:mt-24 lg:mt-10 p-6 space-y-6">
      <div className="flex flex-col items-center md:flex-row md:gap-8">
        <div className="relative w-full md:w-1/2 z-10">
          <div>
            <TypeAnimation
              sequence={[
                "Hello, I'm",
                1000,
                "こんにちは、私は",
                500,
                "Bonjour, je suis",
                500,
                "Hola, soy",
                500,
                "안녕하세요",
                500,
                "Ciao, sono",
                500,
                "Hallo, ich bin",
                500,
                "你好，我是",
                500,
                "Halo, saya",
                500,
                "Kumusta, ako si",
                500,
                "Hello, I'm",
                500,
                () => {
                  console.log("Sequence completed");
                },
              ]}
              preRenderFirstString={true}
              speed={40}
              wrapper="span"
              cursor={true}
              repeat={0}
              style={{ fontSize: "2em", display: "inline-block" }}
            />
            <h1 className="mb-5 text-4xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              Mike.
            </h1>
          </div>

          <p className="mb-6 text-base text-neutral-600 text-justify pr-4 md:pr-0">
            {`I’m a Software Engineer based in Tangerang, Indonesia with 2–3 years
            of experience in web development. My focus is on building responsive
            and modern websites, and I’m always interested in learning and
            adapting to new programming languages and technologies. Beyond web
            development, I’m very interested in the aviation industry and eager
            to explore opportunities where I can combine my technical skills
            with this passion.`}
          </p>
        </div>
        <div className="relative w-full mt-10 md:flex md:w-1/2 md:mt-0 md:justify-end">
          <div className="relative z-30 px-10 md:px-0">
            <Image
              src="/grad.png"
              alt="About"
              width={790}
              height={1189}
              className="relative z-30 w-full aspect-[790/1189] md:max-w-md mx-auto"
              priority // optional, for faster LCP
            />
          </div>
          <div className="absolute bottom-0 right-0 z-20 w-full h-full lg:h-[500px] translate-x-0 -translate-y-px border border-dashed rounded-2xl bg-gradient-to-r from-white via-neutral-50 to-white border-neutral-300"></div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 md:flex-row">
        <Link href="/contact">
          <Button
            className="rounded-lg shadow-none hover:cursor-pointer"
            size="lg"
          >
            Contact Me Here <Mail />
          </Button>
        </Link>

        <DownloadButton />
      </div>
    </div>
  );
}
