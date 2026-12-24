import * as React from "react"

const TOUCH_QUERY = "(pointer: coarse)"

/** Retorna `true` quando o dedo é o ponteiro principal (celular e tablet, em
 *  qualquer orientação): focar um campo de texto abre o teclado virtual. */
export function useIsTouch(): boolean {
  const [isTouch, setIsTouch] = React.useState(() =>
    typeof window !== "undefined" ? !!window.matchMedia?.(TOUCH_QUERY).matches : false,
  )

  React.useEffect(() => {
    const mql = window.matchMedia(TOUCH_QUERY)
    const onChange = () => setIsTouch(mql.matches)
    onChange()
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return isTouch
}
