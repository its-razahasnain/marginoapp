import LogoWordmark from "../assets/brand/logo-wordmark.png"
import LogoMark from "../assets/brand/logo-mark.png"

/**
 * @param {{ variant?: "mark" | "wordmark", className?: string }} props
 */

const MarginoLogo = ({variant="mark", className = "h-7 w-auto"}) => {
    if (variant === "wordmark") {
        return (
          <img src={LogoWordmark} alt="Margino" className={className}/>
        )
    } else {
        return (
            <img src={LogoMark} alt="Margino" className={className}/>
        )
    }


}

export default MarginoLogo