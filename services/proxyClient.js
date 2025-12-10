const axios = require('axios');

function buildHeaders(apiKey) {
  return apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
}

async function proxyRequest({ baseUrl, path, method = 'get', apiKey, data, params }) {
  if (!baseUrl) {
    return {
      simulated: true,
      message: 'Proxy base URL missing; returning simulated response.',
      path,
      method,
      data,
      params,
    };
  }

  const url = `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
  const response = await axios({
    url,
    method,
    data,
    params,
    headers: buildHeaders(apiKey),
    timeout: 10000,
  });
  return response.data;
}

module.exports = { proxyRequest };
