import { OnboardingForm } from "@/components/onboarding-form";
import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 bg-background">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <div className="text-center mb-8 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          AI Fitness Coach
        </h1>
        <p className="text-xl text-muted-foreground">
          Your personalized workout and diet plan generator.
        </p>
      </div>
      <OnboardingForm />
    </main>
  );
}
