const APIFunc = () => {
  if (process.env.NODE_ENV === 'development') {
    const API = process.env.NEXT_PUBLIC_APP_API
    return API
  }
  if (process.env.NODE_ENV === 'production') {
    const API = process.env.NEXT_PUBLIC_APP_API_Domain
    return API
  }
  console.log('API Base URL:', API)

}

export const API = APIFunc()
