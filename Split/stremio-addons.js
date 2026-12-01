/* ============================================================
   stremio-addons.js  --  Streamers: curated Stremio addon registry
   Edit this file to add / remove / change addons. No need to touch
   the main HTML file.

   Each entry:
     id          unique id (used by app.quickAddRegistryAddon('<id>'))
     name        display name
     category    movie | series | mixed | iptv | anime | porn | other
     autoInstall true = installed silently on first run
     manifestUrl full https://.../manifest.json URL
   ============================================================ */
window.STREMIO_ADDON_REGISTRY = [
    // --- Movies / series stream providers (auto) ---
	{
	  id: 'homelabx',
      name: 'homlabx',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://mg.homelabx.qzz.io/manifest.json'
    },
		{
      id: 'eclipsa',
      name: 'eclipsa',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://eclipsia.dpdns.org/4k0yhs11/manifest.json'
    },
	
	{
      id: 'pencarimovie',
      name: 'pencarimovie',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://stream1.pencarimovie.com/eyJ2IjoxLCJjIjowLCJoIjpbInBtX21vdmllc19hbmltZSIsInBtX21vdmllc19ib2xseXdvb2QiLCJwbV9tb3ZpZXNfY2hpbmVzZSIsInBtX21vdmllc19lbmdsaXNoIiwicG1fbW92aWVzX2luZG8iLCJwbV9tb3ZpZXNfbWFsYXkiLCJwbV9zZWFyY2hfZmlsZXMiLCJwbV9zZWFyY2hfbW92aWUiLCJwbV9zZWFyY2hfc2VyaWVzIiwicG1fc2VyaWVzX2FuaW1lIiwicG1fc2VyaWVzX2NkcmFtYSIsInBtX3Nlcmllc19lbmdsaXNoIiwicG1fc2VyaWVzX2luZGlhIiwicG1fc2VyaWVzX2luZG8iLCJwbV9zZXJpZXNfa2RyYW1hIiwicG1fc2VyaWVzX21hbGF5IiwicG1fc2VyaWVzX3RvcCIsInBtX3Nlcmllc195ZWFyIiwicG1fdHJlbmRpbmdfbW92aWVzIiwicG1fdHJlbmRpbmdfc2VyaWVzIiwidG9wIiwieWVhciJdfQ/manifest.json'
    },
	  {
      id: 'tapframe',
      name: 'tapframe',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://tapfrme.vercel.app/manifest.json'
	},		

	{
      id: 'nuvio-jet',
      name: 'nuvio-jet',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://nuvio-jet.vercel.app/eyJxdWFsaXRpZXMiOlsiMTA4MHAiLCI3MjBwIiwiNDgwcCJdLCJzdWJ0aXRsZXMiOmZhbHNlfQ/manifest.json'
    },
	{
      id: 'x20',
      name: 'x20',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://x20.q-1208.fun/manifest.json'
    },
	{
      id: 'hyper',
      name: 'hyper',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://hyper.stravo.site/local:org/manifest.json'
    },
	  {
      id: 'acuanime',
      name: 'acuanime',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://acuanime.pages.dev/manifest.json'
    },
	  {
      id: 'pengu',
      name: 'Pengu',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://pengu.uk/%7B%22auth_token%22%3A%22kKFJ2Z1m3VZ8wNQP09IfRP5a-Ndryc-FtRzlX0lUstc%22%7D/manifest.json'
    },
    {
      id: 'cncverse',
      name: 'CNC Verse',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://cncverse.dpdns.org/u/p_c5ey1go733ma/manifest.json'
    },
    {
      id: 'hdhub',
      name: 'HDHub',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://hdhub.thevolecitor.qzz.io/eyJ0b3Jib3giOiJ1bnNldCIsInF1YWxpdGllcyI6IjIxNjBwLDEwODBwLDcyMHAsNDgwcCIsInNvcnQiOiJkZXNjIiwiY2F0YWxvZ3MiOiIifQ/manifest.json'
    },
    {
      id: 'muvibox',
      name: 'MuviBox',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://muvibox.inulpc.web.id/manifest.json'
    },
    {
      id: 'plavio-hd',
      name: 'Plavio HD',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://hd.plavio.site/c/eyJzb3VyY2VzIjpbIlBsYXZpb0hEIl0sImxpdmVTb3VyY2VzIjpbXSwicGNsb3VkIjpmYWxzZSwicSI6WyIyMTYwcCIsIjEwODBwIiwiNzIwcCIsIjQ4MHAiXSwiZHluYW1pY1JhbmdlIjpbIlNEUiIsIkhEUiIsIlVua25vd24iXSwic29ydE1vZGUiOiJxdWFsaXR5IiwidGl0bGVfZm9ybWF0IjoiZGVmYXVsdCJ9/manifest.json'
    },
	  {
      id: 'movie_addon',
      name: 'movie addon',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://movie-addon.vercel.app/manifest.json'
    },
	  {
      id: 'zeus',
      name: 'zeus',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://zeus-br.shardweb.app/v1-pnv9b-q3j-a3-mb-c3/manifest.json'
    },
	  
	  {
      id: 'stravo2',
      name: 'stravo2',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://v2.stravo.site/local:org/manifest.json'
    },
		{
      id: 'Brazuca_Play',
      name: 'Brazuca Play',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://brazuca-play-stremio.vercel.app/manifest.json'
    },
			{
      id: 'Internet_Archive',
      name: 'Internet Archive',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://archive-addon.onrender.com/manifest.json'
    },
	  	{
      id: 'Absolute_Cinema',
      name: 'Absolute Cinema',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://cinema.debrid.in/sort=qualityseeders|limit=200|subtitleLanguages=en|salanguages=ta,te,ml,kn,hi,gu|asiandrama=0|extraanime=0|minseeders=0|maxsize=0|streamingservices=netflix,prime,disney,hulu,max,apple,peacock,paramount|sacatalogs=0|bollywood=0|animecatalogs=0|anilistcatalogs=0|horrorcatalogs=0|seedrlinks=25|uncachedlimit=10|profile=eba44168203850d64fa6027b12cec854|mode=http|httpsources=4khdhub,moviebox,archiveorg,archiveorgdub/manifest.json'
    },
	{
	id: 'StreamPlay',
      name: 'StreamPlay',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://lucky-term-218b.az51blog.workers.dev/manifest.json'
	},
	  {
	id: 'notorrent',
      name: 'notorrent',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://addon.notorrent2.workers.dev/manifest.json'
	},
	  {
	id: 'veyra',
      name: 'veyra',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://veyra.shardweb.app/auto-canais-semcat/manifest.json'
	},
	    {
	id: 'Q08',
      name: 'Q08',
      category: 'mixed',
      autoInstall: true,
      manifestUrl: 'https://x20.q-1208.fun/manifest.json'
	},
		  // --- IPTV / live TV (linked to IPTV tab; not forced into stream list) ---
    {
      id: 'tv_plavio',
      name: 'plavio',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://addon.plavio.site/c/eyJzb3VyY2VzIjpbIkxpdmVUViJdLCJsaXZlU291cmNlcyI6WyJyb3hpZSIsImZsaXgiLCJjbmMiXSwibGl2ZUNhdHMiOlsicGxhdmlvaGQtY3JpY2tldCIsInBsYXZpb2hkLWZvb3RiYWxsIiwicGxhdmlvaGQtbGl2ZS10ZW5uaXMiLCJwbGF2aW9oZC1saXZlLXNwb3J0cyIsInBsYXZpb2hkLWxpdmUtYmFza2V0YmFsbCIsInBsYXZpb2hkLWxpdmUtYW1lcmljYW4tZm9vdGJhbGwiLCJwbGF2aW9oZC1saXZlLWhvY2tleSIsInBsYXZpb2hkLWxpdmUtYmFzZWJhbGwiLCJwbGF2aW9oZC1saXZlLXJ1Z2J5IiwicGxhdmlvaGQtbGl2ZS1nb2xmIiwicGxhdmlvaGQtbGl2ZS1tb3Rvci1zcG9ydHMiLCJwbGF2aW9oZC1saXZlLWZpZ2h0IiwicGxhdmlvaGQtbGl2ZS1hZmwiLCJwbGF2aW9oZC1saXZlLWRhcnRzIiwicGxhdmlvaGQtbGl2ZS1iaWxsaWFyZHMiXX0/manifest.json'
    },
	  {
      id: 'tvvoo',
      name: 'TvVoo IPTV',
      category: 'iptv',
      autoInstall: false,
      manifestUrl: 'https://tvvoo.hayd.uk/cfg-it-uk-fr/manifest.json'
    },
	  {
      id: 'sports',
      name: 'sports',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://live-addon-rust.vercel.app/manifest.json'
    },
	  {
      id: 'usa',
      name: 'usa',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://fayatv.stravo.site/d:us/manifest.json'
    },
	  {
      id: 'all',
      name: 'all',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://fayatv.stravo.site/d@nsfw=1/manifest.json'
    },
	  {
      id: 'movie_channels',
      name: 'movie channels',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://fayatv.stravo.site/d@cat=Movies:Series/manifest.json'
    },
	{
      id: 'pengu_live_sports',
      name: 'pengu_live_sports',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://pengu.uk/%7B%22auth_token%22%3A%22kKFJ2Z1m3VZ8wNQP09IfRP5a-Ndryc-FtRzlX0lUstc%22%7D/manifest.json'
    },
	  	{
      id: 'Brazuca_Play',
      name: 'Brazuca Play',
      category: 'iptv',
      autoInstall: true,
      manifestUrl: 'https://brazuca-play-stremio.vercel.app/manifest.json'
    },
	  
    // --- Adult / porn (only auto when adult section is unlocked) ---
   {
      id: 'midnight',
      name: 'midnight',
      category: 'porn',
      autoInstall: false,
      manifestUrl: 'https://midnight.stravo.site/local:org/manifest.json'
    },
	  {
      id: 'xporn',
      name: 'xPorn',
      category: 'porn',
      autoInstall: false,
      manifestUrl: 'https://xprn.notorrent2.workers.dev/manifest.json'
    },
	  {
      id: 'onlyporn',
      name: 'OnlyPorn',
      category: 'porn',
      autoInstall: false,
      manifestUrl: 'https://07b88951aaab-jaxxx-v2.baby-beamup.club/manifest.json'
    },
    {
      id: 'adult-multi',
      name: 'Adult Multi-Site',
      category: 'porn',
      autoInstall: false,
      manifestUrl: 'https://adult-streaming-addon.momzv2022.workers.dev/manifest.json'
    },
    {
      id: 'desiflix',
      name: 'DesiFlix',
      manifestUrl: 'https://manifest.desitvhub.eu.org/manifest.json'
    },
    {
      id: 'indiastreams',
      name: 'IndiaStreams',
      manifestUrl: 'https://indiastreams.rdata.in/manifest.json'
    },
    {
      id: 'mediafusion-public',
      name: 'MediaFusion',
      manifestUrl: 'https://mediafusion.elfhosted.com/manifest.json'
    }
];
