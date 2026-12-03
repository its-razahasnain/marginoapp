import LogoWordmark from "../assets/brand/logo-wordmark.png";
import LogoMark from "../assets/brand/logo-mark.png";
import Logo from "../assets/brand/logo.png";

/**
 * @param {{ variant?: "logo" | "mark" | "wordmark", className?: string }} props
 */

const MarginoLogo = ({ variant = "logo", className = "h-7 w-auto" }) => {
  if (variant === "wordmark") {
    return <img src={LogoWordmark} alt="Margino" className={className} />;
  } else if (variant === "mark") {
    return <img src={LogoMark} alt="Margino" className={className} />;
  } else {
    return <img src={Logo} alt="Margino" className={className} />;
  }
};

export default MarginoLogo;
