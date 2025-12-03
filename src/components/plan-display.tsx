"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw, Volume2 } from "lucide-react"

import { toast } from "sonner"
import { useRef, useState } from "react"
import { generateSpeech } from "@/lib/generate-speech"
import { ImageModal } from "@/components/image-modal"

interface PlanDisplayProps {
  plan: any;
  onReset: () => void;
}

export function PlanDisplay({ plan, onReset }: PlanDisplayProps) {
  const printRef = useRef<HTMLDivElement>(null)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGeneratingImage, setIsGeneratingImage] = useState(false)
  const [selectedItem, setSelectedItem] = useState<string>("")

  const handleVoice = async () => {
    const fullText = `
      Here is your personalized fitness plan.
      ${plan.summary || ""}
      
      For your workout: ${plan.workout.title}.
      ${plan.workout.schedule.map((d: any) => `On ${d.day}, focus on ${d.focus}.`).join(" ")}
      
      For your diet: ${plan.diet.title}.
      
      Here is a tip: ${plan.tips?.[0] || "Stay consistent!"}
    `;

    try {
      toast.info("Generating audio...");
      const audioUrl = await generateSpeech(fullText);
      const audio = new Audio(audioUrl);
      audio.play();
      toast.success("Playing your plan!");
    } catch (error) {
      console.error("API Voice failed, switching to fallback:", error);
      toast.info("Using browser voice (API failed)");
      
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(fullText);
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Natural"));
        if (preferredVoice) utterance.voice = preferredVoice;
        
        window.speechSynthesis.speak(utterance);
      } else {
        toast.error("Voice not supported in this browser.");
      }
    }
  }

  const handleExport = async () => {
    if (!printRef.current) {
      toast.error("Could not find content to export");
      return;
    }

    try {
      toast.info("Preparing PDF...");
      
      await new Promise(resolve => setTimeout(resolve, 150));

      // Use html2canvas directly for better control
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;

      // Capture the element as canvas
      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        width: 800,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc: Document) => {
          // AGGRESSIVELY remove all stylesheets to prevent oklch parsing
          const stylesheets = clonedDoc.querySelectorAll('style, link[rel="stylesheet"]');
          stylesheets.forEach(sheet => sheet.remove());
          
          // Remove all CSS custom properties from html and body
          const html = clonedDoc.documentElement;
          const body = clonedDoc.body;
          
          if (html) {
            html.removeAttribute('class');
            html.removeAttribute('style');
            html.style.cssText = 'all: initial; background-color: #ffffff; color: #000000;';
          }
          
          if (body) {
            body.removeAttribute('class');
            body.removeAttribute('style');
            body.style.cssText = 'all: initial; background-color: #ffffff; color: #000000; margin: 0; padding: 0;';
          }
          
          // Find and isolate our print view
          const clonedPrintView = clonedDoc.querySelector('[data-print-view="true"]') as HTMLElement;
          if (clonedPrintView) {
            // Make it the only visible element
            body.innerHTML = '';
            body.appendChild(clonedPrintView);
            
            // Ensure it's positioned normally (not fixed)
            clonedPrintView.style.position = 'relative';
            clonedPrintView.style.left = '0';
            clonedPrintView.style.top = '0';
          }
        }
      });

      // Create PDF from canvas
      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const imgWidth = 190; // A4 width in mm minus margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 10, 10, imgWidth, imgHeight);
      pdf.save('fitness-plan.pdf');

      toast.success("PDF generated successfully!");
    } catch (error: any) {
      console.error("PDF export failed:", error);
      toast.error(`Export failed: ${error.message || "Unknown error"}`);
    }
  };

  const handleImageGen = async (item: string) => {
    setSelectedItem(item)
    setIsImageModalOpen(true)
    setIsGeneratingImage(true)
    setGeneratedImage(null)

    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: item }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image")
      }

      setGeneratedImage(data.image)
      toast.success("Image generated!")
    } catch (error: any) {
      console.error("Image generation error:", error)
      toast.error("Failed to generate image")
      setIsImageModalOpen(false)
    } finally {
      setIsGeneratingImage(false)
    }
  }

  const handleNewPlan = () => {
    console.log("New Plan button clicked - calling onReset");
    onReset();
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto space-y-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Your Personalized Plan</h2>
        <div className="flex gap-2">
           <Button variant="outline" size="icon" title="Read Plan" onClick={handleVoice}>
            <Volume2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" title="Export PDF" onClick={handleExport}>
            <Download className="h-4 w-4" />
          </Button>

          <Button variant="outline" onClick={handleNewPlan}>
            <RefreshCw className="mr-2 h-4 w-4" />
            New Plan
          </Button>
        </div>
      </div>

      <Tabs defaultValue="workout" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="workout">Workout Plan</TabsTrigger>
          <TabsTrigger value="diet">Diet Plan</TabsTrigger>
          <TabsTrigger value="tips">AI Tips</TabsTrigger>
        </TabsList>
        
        <TabsContent value="workout">
          <Card>
            <CardHeader>
              <CardTitle>{plan.workout.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-6">
                  {plan.workout.schedule.map((day: any, index: number) => (
                    <div key={index} className="border-b pb-4 last:border-0">
                      <h3 className="font-semibold text-lg text-primary">{day.day}: {day.focus}</h3>
                      <ul className="mt-2 space-y-2">
                        {day.exercises.map((exercise: string, i: number) => (
                          <li key={i} 
                              className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors group"
                              onClick={() => handleImageGen(exercise)}
                          >
                             <span className="h-2 w-2 rounded-full bg-primary" />
                             {exercise}
                             <span className="ml-auto text-xs text-muted-foreground opacity-0 group-hover:opacity-100">Click to visualize</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="diet">
          <Card>
            <CardHeader>
              <CardTitle>{plan.diet.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {plan.diet.meals.map((meal: any, index: number) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="bg-muted p-3 font-semibold">{meal.type}</div>
                    <div className="p-4">
                      <ul className="space-y-2">
                        {meal.items.map((item: string, i: number) => (
                          <li key={i} 
                              className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors"
                              onClick={() => handleImageGen(item)}
                          >
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tips">
          <Card>
            <CardHeader>
              <CardTitle>AI Coach Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {plan.tips.map((tip: string, index: number) => (
                  <li key={index} className="flex gap-3 items-start p-4 rounded-lg bg-muted/30">
                    <span className="text-2xl">💡</span>
                    <p className="text-lg">{tip}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Hidden Print View - Pure inline styles to avoid oklch colors */}
      <div 
        ref={printRef}
        data-print-view="true"
        style={{ 
          position: 'fixed',
          left: '0',
          top: '100vh',
          width: '800px',
          padding: '32px',
          backgroundColor: '#ffffff',
          color: '#000000',
          fontFamily: 'Arial, sans-serif'
        }}
      >
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '24px', textAlign: 'center', color: '#000000' }}>
          Fitness Plan
        </h1>
        
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', borderBottom: '2px solid #000000', paddingBottom: '8px', marginBottom: '16px', color: '#000000' }}>
            Summary
          </h2>
          <p style={{ fontSize: '16px', color: '#000000', lineHeight: '1.6' }}>{plan.summary}</p>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', borderBottom: '2px solid #000000', paddingBottom: '8px', marginBottom: '16px', color: '#000000' }}>
            Workout Routine: {plan.workout.title}
          </h2>
          <div>
            {plan.workout.schedule.map((day: any, index: number) => (
              <div key={index} style={{ marginBottom: '20px', pageBreakInside: 'avoid' }}>
                <h3 style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '8px', color: '#000000' }}>
                  {day.day}: {day.focus}
                </h3>
                <ul style={{ listStyleType: 'disc', paddingLeft: '24px', margin: '0' }}>
                  {day.exercises.map((exercise: string, i: number) => (
                    <li key={i} style={{ color: '#000000', marginBottom: '4px' }}>{exercise}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', borderBottom: '2px solid #000000', paddingBottom: '8px', marginBottom: '16px', color: '#000000' }}>
            Diet Plan: {plan.diet.title}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {plan.diet.meals.map((meal: any, index: number) => (
              <div key={index} style={{ pageBreakInside: 'avoid', border: '1px solid #cccccc', padding: '16px', borderRadius: '4px' }}>
                <h3 style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '8px', color: '#000000' }}>
                  {meal.type}
                </h3>
                <ul style={{ listStyleType: 'disc', paddingLeft: '24px', margin: '0' }}>
                  {meal.items.map((item: string, i: number) => (
                    <li key={i} style={{ color: '#000000', marginBottom: '4px' }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', borderBottom: '2px solid #000000', paddingBottom: '8px', marginBottom: '16px', color: '#000000' }}>
            Coach Tips
          </h2>
          <ul style={{ listStyleType: 'disc', paddingLeft: '24px', margin: '0' }}>
            {plan.tips.map((tip: string, index: number) => (
              <li key={index} style={{ fontSize: '16px', color: '#000000', marginBottom: '8px', lineHeight: '1.6' }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
        
        <div style={{ textAlign: 'center', fontSize: '12px', color: '#666666', marginTop: '40px', paddingTop: '16px', borderTop: '1px solid #cccccc' }}>
          Generated by AI Fitness Coach
        </div>
      </div>

      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        imageUrl={generatedImage}
        isLoading={isGeneratingImage}
        itemName={selectedItem}
      />
    </motion.div>
  )
}
