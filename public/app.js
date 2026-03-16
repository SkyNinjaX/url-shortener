const shortenForm = document.getElementById('shortenForm');
const urlInput = document.getElementById('urlInput');
const resultDiv = document.getElementById('result');
const errorDiv = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const shortUrlOutput = document.getElementById('shortUrlOutput');
const shortUrlLink = document.getElementById('shortUrlLink');
const copyBtn = document.getElementById('copyBtn');
const recentUrlsDiv = document.getElementById('recentUrls');

// Load recent URLs from localStorage
loadRecentUrls();

shortenForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const url = urlInput.value.trim();
  
  try {
    const response = await fetch('/api/shorten', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    
    const data = await response.json();
    
    if (response.ok) {
      showResult(data.shortUrl);
      saveToRecent(data);
      urlInput.value = '';
    } else {
      showError(data.error || 'Failed to shorten URL');
    }
  } catch (error) {
    showError('Network error. Please try again.');
  }
});

function showResult(shortUrl) {
  shortUrlOutput.value = shortUrl;
  shortUrlLink.href = shortUrl;
  resultDiv.classList.remove('hidden');
  errorDiv.classList.add('hidden');
}

function showError(message) {
  errorMessage.textContent = message;
  errorDiv.classList.remove('hidden');
  resultDiv.classList.add('hidden');
}

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shortUrlOutput.value);
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('bg-green-500', 'text-white', 'border-green-500');
    copyBtn.classList.remove('bg-gray-100', 'text-gray-700', 'border-gray-300');
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('bg-green-500', 'text-white', 'border-green-500');
      copyBtn.classList.add('bg-gray-100', 'text-gray-700', 'border-gray-300');
    }, 2000);
  } catch {
    alert('Failed to copy');
  }
});

function saveToRecent(data) {
  let recent = JSON.parse(localStorage.getItem('recentUrls') || '[]');
  recent.unshift({
    shortUrl: data.shortUrl,
    originalUrl: data.originalUrl,
    timestamp: new Date().toISOString()
  });
  // Keep only last 5
  recent = recent.slice(0, 5);
  localStorage.setItem('recentUrls', JSON.stringify(recent));
  loadRecentUrls();
}

function loadRecentUrls() {
  const recent = JSON.parse(localStorage.getItem('recentUrls') || '[]');
  
  if (recent.length === 0) {
    recentUrlsDiv.innerHTML = '<p class="text-white/60 text-sm">No recent URLs yet</p>';
    return;
  }
  
  recentUrlsDiv.innerHTML = recent.map(item => `
    <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
      <div class="flex justify-between items-start mb-2">
        <h6 class="text-white font-medium truncate flex-1 mr-4">${item.originalUrl}</h6>
        <small class="text-white/60 text-sm whitespace-nowrap">${formatTime(item.timestamp)}</small>
      </div>
      <a href="${item.shortUrl}" target="_blank" class="text-purple-300 hover:text-purple-200 text-sm break-all">
        ${item.shortUrl}
      </a>
    </div>
  `).join('');
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
