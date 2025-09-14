import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const animeList = [
  "One Piece",
  "Demon Slayer",
  "Hunter x Hunter",
  "My Hero Academia",
];

export function AnimeSection() {
  return (
    <>
      <div className="col-span-4 mb-2 mt-6">
        <h2 className="text-2xl font-semibold text-foreground mb-1">
          Favorite Anime
        </h2>
        <p className="text-sm text-muted-foreground">
          My top anime series of all time
        </p>
      </div>

      <Card className="col-span-4">
        <CardHeader>
          <CardTitle className="text-xl">Anime Collection</CardTitle>
          <CardDescription>Epic stories that inspire me</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {animeList.map((anime, index) => (
              <div key={index} className="text-center">
                <div className="w-full h-20 bg-gradient-to-br from-accent/20 to-accent/40 rounded-lg mb-2 flex items-center justify-center">
                  <span className="text-2xl">🎌</span>
                </div>
                <p className="text-sm font-medium text-foreground text-balance">
                  {anime}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
