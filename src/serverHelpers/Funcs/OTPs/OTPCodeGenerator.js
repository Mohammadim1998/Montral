function OTPCodeGenerator () {
  let num = Math.floor(Math.random() * 90000) + 10000
  while (num.toString()[0] === '0') {
    num = Math.floor(Math.random() * 90000) + 10000
  }
  return num
}

export default OTPCodeGenerator
