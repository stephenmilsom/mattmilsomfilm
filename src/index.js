export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve Matthew's Letterboxd RSS feed cleanly from our own origin
    if (url.pathname === '/api/letterboxd') {
      try {
        const lbResponse = await fetch('https://letterboxd.com/matthewmilsom/rss/', {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; PortfolioFeedReader/1.0; +https://mattmilsomfilm.co.uk)',
            'Accept': 'application/rss+xml, application/xml, text/xml'
          },
          cf: { cacheTtl: 300, cacheEverything: true }
        });

        const xml = await lbResponse.text();
        return new Response(xml, {
          status: lbResponse.status,
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=300'
          }
        });
      } catch (err) {
        return new Response('Failed to fetch Letterboxd feed', { status: 502 });
      }
    }

    // Serve all normal static files (index.html, media/, data/, favicon.svg)
    return env.ASSETS.fetch(request);
  }
};