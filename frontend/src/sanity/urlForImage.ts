import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from './client'

export const imageBuilder = createImageUrlBuilder(sanityClient)

export function urlForImage(source: { _ref: string; _type: string }) {
  return imageBuilder.image(source)
}
