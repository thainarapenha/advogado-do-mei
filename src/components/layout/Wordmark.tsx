import { Scale } from "lucide-react"

type WordmarkProps = {
  size?: number
}

export const Wordmark = ({ size = 24 }: WordmarkProps) => {
  return (
    <>
      <Scale size={size} />
      <span>
        ADVOGADO DO MEI<small>CONHECIMENTO & CONSULTORIA</small>
      </span>
    </>
  )
}
