function validateText(text) {
  if (!text) {
    return {
      valid: false,
      error: "Please provide some text to analyze"
    };
  }

  if (typeof text !== 'string') {
    return {
      valid: false,
      error: "Text must be a string"
    };
  }

  const cleanText = text.trim();
  if (cleanText.length === 0) {
    return {
      valid: false,
      error: "Text cannot be empty"
    };
  }

  if (cleanText.length > 5000) {
    return {
      valid: false,
      error: "Text is too long. Please keep it under 5000 characters"
    };
  }

  return {
    valid: true,
    error: null
  };
}

module.exports = { validateText };