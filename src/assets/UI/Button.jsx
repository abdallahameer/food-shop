export default function Button({children, onlytext, className, ...props}){
    let cssClasses = onlytext ? "text-button" : "button"
    cssClasses += " " + className
    return <button className={cssClasses} {...props}>{children}</button>
}