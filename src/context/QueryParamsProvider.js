import React, { createContext, useState } from 'react'

export const QueryContext = createContext()

const QueryParamsProvider = ({ children }) => {
    const [Services, setServices] = useState('')
    const [City, setCity] = useState('')
    const [Alley, setAlley] = useState('')
    return (
        <QueryContext.Provider
            value={{ Services, setServices, City, setCity, Alley, setAlley }}
        >
            {children}
        </QueryContext.Provider>
    )
}

export default QueryParamsProvider
