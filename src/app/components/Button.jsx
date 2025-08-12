import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import ButtonSpinner from "../components/ButtonSpinner";

export default function Button({to, target, loading, onClick, disabled, type, className, text, children, icon_first}) {
    const {t} = useTranslation();
    const isDisabled = loading || disabled;
    const buttonContent = (
        <>
            {loading && <ButtonSpinner />}
            {icon_first ? (
                <>
                    {children}
                    {t(text)}
                </>
            ) : (
                <>
                    {t(text)}
                    {children}
                </>
            )}
        </>
    );

    const buttonClasses = ` capitalize  bg-container-primary text-on-container-primary  h-[50px] min-w-[80px] md:min-w-[150px]  rounded-[49px] px-[20px] md:px-[px] py-[10px] text-center bg-RED flex items-center gap-[10px] justify-center ${className} ${
        isDisabled ? "opacity-35 cursor-not-allowed" : ""
    }`;

    if (to) {
        return (
            <Link to={to} target={target} className={`rounded-[49px]  ${className}`}>
                <button loading={loading} onClick={onClick} disabled={isDisabled} type={type} className={buttonClasses}>
                    {buttonContent}
                </button>
            </Link>
        );
    }

    return (
        <button loading={loading} onClick={onClick} disabled={isDisabled} type={type} className={buttonClasses}>
            {buttonContent}
        </button>
    );
}
