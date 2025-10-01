import React from 'react'
import Select from 'react-select'
import './dropDown.css'
const DropDownSelect = ({
    selectedOption,
    setSelectedOption,
    options,
    placeholderTxt,
    inputHeight,
    isClearable,
    borderVal,
    borderRadius,
    bgColor,
    widthSize,
    placeholdeColor,
    isSearchable,
    menuMaxHeight,
    selectedValueColor,
}) => {
    return (
        <Select
            placeholder={placeholderTxt && placeholderTxt}
            value={selectedOption}
            onChange={(e) => {
                if (e) {
                    setSelectedOption(e)
                } else {
                    setSelectedOption(null)
                }
            }}
            options={options}
            isSearchable={isSearchable ?? true}
            isClearable={isClearable ?? true}
            styles={{
                control: (baseStyles, state) => ({
                    ...baseStyles,
                    borderColor: state.isFocused ? '#004096' : '#9A9A9A',
                    height: inputHeight ?? '40px',
                    border: borderVal
                        ? borderVal
                        : state.menuIsOpen
                          ? 'none'
                          : '1px solid #9A9A9A',
                    color: 'black',
                    outline: 'none',
                    width: widthSize ?? '100%',
                    fontSize: '14px',
                    borderRadius: borderRadius ?? '6px',
                    background: bgColor ?? baseStyles.background,
                    '&:focus': {
                        border: 'none',
                        outline: 'none',
                    },
                    '&:hover': {
                        border: baseStyles.border,
                        outline: 'none',
                    },
                }),

                valueContainer: (base) => ({
                    ...base,
                    overflow: 'visible',
                }),
                input: (base) => ({
                    ...base,
                    margin: 0,
                    padding: 0,
                    width: '100%',
                }),
                placeholder: (base, state) => ({
                    ...base,
                    color: placeholdeColor ?? '#C4C4C4',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display:
                        state.isFocused && !state.hasValue
                            ? 'block'
                            : base.display,
                }),
                menu: (base) => ({
                    ...base,
                    marginTop: 1,
                    fontSize: '14px',

                    marginBottom: 0,
                    boxShadow: '0px 2px 6px 0px #00000026',
                    borderRadius: '8px',
                    zIndex: 9999,
                }),
                menuList: (base) => ({
                    ...base,
                    padding: 0,
                    maxHeight: menuMaxHeight ?? 200,
                }),
                singleValue: (base) => ({
                    ...base,
                    color: selectedValueColor ?? '#fff',
                }),
                indicatorSeparator: (baseStyles, state) => ({}),
                clearIndicator: (base) => ({
                    ...base,
                    padding: 2,
                    marginRight: 2,
                }),
                dropdownIndicator: (base) => ({
                    ...base,
                    color: '#fff',
                    '&:hover': {
                        color: '#fff',
                    },
                    display: !isSearchable ? 'none' : 'flex',
                }),
            }}
        />
    )
}

export default DropDownSelect
