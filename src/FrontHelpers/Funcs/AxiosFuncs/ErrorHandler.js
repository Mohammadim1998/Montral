const ErrorHandler = err => {
  if (err.response && err.response.data.message)
    return err.response.data.message
  else if (err.response.message) return err.response.message
  else if (err.message) return err.message
  else return null
}

export default ErrorHandler
