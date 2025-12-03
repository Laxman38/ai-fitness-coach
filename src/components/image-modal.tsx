"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import Image from "next/image"

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string | null
  isLoading: boolean
  itemName: string
}

export function ImageModal({ isOpen, onClose, imageUrl, isLoading, itemName }: ImageModalProps) {
  const handleDownload = () => {
    if (!imageUrl) return
    
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = `${itemName.replace(/\s+/g, '-').toLowerCase()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{itemName}</DialogTitle>
        </DialogHeader>
        
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Generating image...</p>
            </div>
          ) : imageUrl ? (
            <div className="space-y-4 w-full">
              <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src={imageUrl}
                  alt={itemName}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <Button onClick={handleDownload} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Image
              </Button>
            </div>
          ) : (
            <p className="text-muted-foreground">Failed to generate image</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
