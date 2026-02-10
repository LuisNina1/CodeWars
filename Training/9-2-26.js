function spinWords(string) {
  //TODO Have fun :)
  const words = string.split(' ')

  const inverted = words.map((word) => {
    if (word.length >= 5) {
      return word.split('').reverse().join('')
    }
    return word
  })

  return inverted.join(' ')
}

