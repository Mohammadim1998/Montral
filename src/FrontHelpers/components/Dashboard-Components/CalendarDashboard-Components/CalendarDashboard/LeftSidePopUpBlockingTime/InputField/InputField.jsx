const InputField = ({
    id,
    label,
    placeholder,
    className = '',
    type = 'text',
}) => (
    <div className="my-4 w-full">
        <label htmlFor={id} className="text-[#8C8C8C] text-[16px] font-bold">
            {label}
        </label>
        <input
            type={type}
            id={id}
            name={id}
            placeholder={placeholder}
            className={`w-full border rounded-[6px] p-2 mt-2 bg-transparent h-[40px] ${className}`}
        />
    </div>
)

export default InputField
