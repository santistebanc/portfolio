import data from './explainers.json'

interface Explainer {
  title: string
  purpose: string
  architecture: { name: string; detail: string }[]
  tools: { name: string; reason: string }[]
  features: {
    title: string
    text: string
    image?: { src: string; alt: string }
    video?: { src: string; poster: string; width: number; height: number; captions?: string }
  }[]
  steps: string[]
  liveUrl?: string
  roadmap: string[]
  sourceUrl?: string
}

const explainers: Record<string, Explainer> = data

export function getExplainer(slug: string): Explainer | undefined {
  return Object.prototype.hasOwnProperty.call(explainers, slug) ? explainers[slug] : undefined
}

export function explainerHref(slug: string) {
  return getExplainer(slug) ? `/work/${slug}/` : undefined
}