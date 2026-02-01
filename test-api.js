// Quick test script for the API
const testAPI = async () => {
  try {
    console.log('Testing API endpoint...');
    const response = await fetch('http://localhost:3000/api/fetch-papers');
    const data = await response.json();
    
    console.log('Status:', response.status);
    console.log('Response:', {
      papers: data.papers?.length || 0,
      cached: data.cached,
      timestamp: data.timestamp,
      error: data.error
    });
    
    if (data.papers && data.papers.length > 0) {
      console.log('\nFirst paper:', {
        title: data.papers[0].title,
        categories: data.papers[0].categories,
        published: data.papers[0].published
      });
    }
  } catch (error) {
    console.error('Error:', error);
  }
};

testAPI();
