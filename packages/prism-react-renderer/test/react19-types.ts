import type { ReactElement } from "react"
import type {
  HighlightProps,
  InternalHighlightProps,
  RenderProps,
} from "../src/types"

declare const highlight: HighlightProps
declare const internalHighlight: InternalHighlightProps
declare const render: RenderProps

export const highlighted: ReactElement = highlight.children(render)
export const internalHighlighted: ReactElement =
  internalHighlight.children(render)
