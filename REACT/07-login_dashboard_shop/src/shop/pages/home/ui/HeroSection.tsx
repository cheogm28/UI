import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="bg-secondary px-6 py-20 text-center">
      <h1 className="font-display text-5xl font-bold tracking-tight md:text-6xl">Roll Into Game Night</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
        Hand-picked strategy, card and family games for every table. From quick fillers to epic campaigns.
      </p>
      <Button size="lg" className="mt-8 rounded-full px-7">
        <a href="#products">Explore the Collection</a>
      </Button>
    </section>
  );
};
