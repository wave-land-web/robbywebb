import { sanityClient } from './client'
import { urlForImage } from './urlForImage'

export interface Project {
  _createdAt: string
  _id: string
  _rev: string
  _type: string
  _updatedAt: string
  artist: Artist
  credits: string
  label: string
  mainImage: MainImage
  musicLinks: MusicLink[]
  publishedAt: string
  releaseYear: number
  slug: Slug
  title: string
  type: string
}

export interface Artist {
  _id: string
  _type: string
  name: string
}

export interface MainImage {
  _type: string
  asset: { _ref: string; _type: string }
}

export interface MusicLink {
  _key: string
  link: string
  text: string
}

export interface Slug {
  _type: string
  current: string
}

// Widths Astro generates for each album cover. Most covers are 600 to 632px wide.
const COVER_WIDTHS = [320, 640, 1000]

/**
 * Describe an album cover for Astro's `<Picture>`: the original image on Sanity's
 * CDN, the square size to crop it to, and the widths worth generating.
 * A Sanity asset ref carries the original's dimensions: `image-<id>-<width>x<height>-<format>`.
 */
function getCover(mainImage: MainImage) {
  const [width, height] = mainImage.asset._ref.split('-')[2].split('x').map(Number)
  // Never ask for more pixels than the original has
  const size = Math.min(width, height, COVER_WIDTHS[COVER_WIDTHS.length - 1])

  return {
    src: urlForImage(mainImage.asset).url(),
    size,
    widths: [...COVER_WIDTHS.filter((w) => w < size), size],
  }
}

// Get every project with its artist in a single query
const projects: Project[] = await sanityClient.fetch(
  `*[_type == "project"] | order(publishedAt desc){..., artist->}`
)

// Return relevant album data for each project
export const albumData = projects.map((project) => {
  const { artist, mainImage, slug, title, musicLinks, credits, label, releaseYear, type } = project

  return {
    cover: getCover(mainImage),
    artist,
    title,
    slug: slug.current,
    credits,
    label,
    year: releaseYear,
    type,
    musicLinks,
  }
})
