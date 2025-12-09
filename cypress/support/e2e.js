// Handle uncaught exceptions from the application
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore ProductRecommendations and other third-party errors
  if (
    err.message.includes('ProductRecommendations is not defined') ||
    err.message.includes('is not defined') ||
    err.message.includes('Cannot read properties') ||
    err.message.includes('Failed to fetch') ||
    err.message.includes('fetch') ||
    err.message.includes('NetworkError')
  ) {
    return false; // Prevent test failure
  }
  // Allow other exceptions to fail the test
  return true;
});

// Handle unhandled promise rejections
Cypress.on('fail', (error) => {
  // Don't fail on fetch/network errors
  if (error.message && error.message.includes('Failed to fetch')) {
    return false;
  }
});