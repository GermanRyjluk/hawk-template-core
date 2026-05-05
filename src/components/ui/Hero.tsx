import * as React from "react"
import { Button } from "./Button"

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText?: string;
  ctaHref?: string;
  imageUrl?: string;
  className?: string;
}

export function Hero({ headline, subheadline, ctaText = "Get Started", ctaHref = "#", imageUrl, className = "" }: HeroProps) {
  return (
    <section className={`w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted ${className}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
              {headline}
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              {subheadline}
            </p>
          </div>
          <div className="space-x-4">
            <a href={ctaHref}>
              <Button size="lg">{ctaText}</Button>
            </a>
          </div>
          {imageUrl && (
            <img 
              src={imageUrl} 
              alt="Hero image" 
              className="mx-auto mt-8 aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              width="800"
              height="450"
            />
          )}
        </div>
      </div>
    </section>
  )
}
