import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Gamepad2, Dumbbell, Zap, Target } from "lucide-react";

const hobbies = [
  {
    name: "Billiard",
    icon: Target,
    color: "bg-blue-500",
    img: "/lifestyle/hobbies_billiard.png",
    description:
      "I enjoy billiards because it requires focus, aiming, and precision. Every shot feels like a test of patience and accuracy.",
  },
  {
    name: "Badminton",
    icon: Zap,
    color: "bg-green-500",
    img: "/lifestyle/hobbies_badminton.png",
    description:
      "Badminton is fast-paced and energizing. It sharpens my reflexes and keeps me active while having fun with friends.",
  },
  {
    name: "Gym",
    icon: Dumbbell,
    color: "bg-red-500",
    img: "/lifestyle/hobbies_gym.png",
    description:
      "Going to the gym helps me stay disciplined and build strength. I like pushing my limits and tracking progress.",
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    color: "bg-purple-500",
    img: "/lifestyle/hobbies_game.png",
    description:
      "Gaming lets me relax, explore new worlds, and challenge my strategic thinking while connecting with others.",
  },
] as const;

export function HobbySection() {
  return (
    <>
      <div className="col-span-4">
        <h2 className="text-2xl font-semibold text-foreground mb-1">
          My Hobbies
        </h2>
        <p className="text-sm text-muted-foreground">
          Activities I&apos;m passionate about and why I love them
        </p>
      </div>

      {hobbies.map((hobby) => (
        <Card
          key={hobby.name}
          className="col-span-4 md:col-span-2 lg:col-span-1 rounded-2xl shadow-none"
        >
          <CardHeader>
            <div className="relative w-full aspect-[4/3]">
              <Image
                src={hobby.img}
                alt={`${hobby.name} illustration`}
                fill
                className="object-cover rounded-xl"
                sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"
                priority={false}
              />
            </div>
            <CardTitle className="text-xl font-bold">{hobby.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground -mt-4">
              {hobby.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
