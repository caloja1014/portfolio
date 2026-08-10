import type { FigureId } from '../shared/identifier'
import type { LocalizedText } from '../shared/localized'

/**
 * Where the interesting part of the photograph is, as percentages of the
 * frame. Every image on this page is cropped to a fixed aspect ratio, so the
 * crop has to be told what not to cut off.
 */
export interface FocalPoint {
  readonly x: number
  readonly y: number
}

export const CENTER: FocalPoint = { x: 50, y: 50 }

export interface ImageAsset {
  /** A path under `public/`, or an absolute URL once images come from a CDN. */
  readonly src: string
  readonly alt: LocalizedText
  readonly width: number
  readonly height: number
  readonly focalPoint: FocalPoint
}

/** An image plus the line of type that sits under it. */
export interface Figure {
  readonly id: FigureId
  readonly image: ImageAsset
  readonly caption: LocalizedText | null
}
