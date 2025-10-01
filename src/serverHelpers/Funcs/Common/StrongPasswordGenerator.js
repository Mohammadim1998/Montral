export const StrongPasswordGenerator = async length => {
  const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz'
  const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const digits = '0123456789'
  const specialChars = '!@#$%^&*()-_=+'

  let allChars = lowercaseLetters + uppercaseLetters + digits + specialChars

  let password = ''

  // Ensure at least one character from each set
  password += randomChar(lowercaseLetters)
  password += randomChar(uppercaseLetters)
  password += randomChar(digits)
  password += randomChar(specialChars)

  // Generate the rest of the password
  for (let i = 0; i < length - 4; i++) {
    password += randomChar(allChars)
  }

  // Shuffle the password
  password = shuffleString(password)

  return password
}

function randomChar (charSet) {
  const randomIndex = Math.floor(Math.random() * charSet.length)
  return charSet[randomIndex]
}

function shuffleString (str) {
  let shuffled = ''
  let array = str.split('')

  while (array.length > 0) {
    shuffled += array.splice(Math.floor(Math.random() * array.length), 1)
  }

  return shuffled
}
