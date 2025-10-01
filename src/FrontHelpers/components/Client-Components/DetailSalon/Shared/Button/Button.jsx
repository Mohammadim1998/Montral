const Button = ({ icon: Icon, text, className }) => (
    <div
        className={`gap-2 p-2 rounded-[10px] flex items-center justify-center ${className}`}
    >
        {Icon && <Icon className="w-5 h-5" />}
        <span>{text}</span>
    </div>
)

export default Button
