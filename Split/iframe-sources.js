/* ============================================================
   iframe-sources.js  --  Streamers: iframe / embed source lists
   Edit this file to add / remove / reorder embed providers. No need
   to touch the main HTML file.

   Each entry: { name, url, type: 'iframe', category }
     category  'movie' | 'tv' | 'anime'  (entries are filtered by it)
   Inside the template strings you can use:
     ${this.currentDetail?.id}  TMDB id      ${imdbId}   IMDb id (tt...)
     ${season} ${episode}      (tv only)     ${tmdbId}   (movie only)
     ${this.anilistId} ${this.malId}         anime ids
   Order in each list = order shown in the source picker.
   ============================================================ */
window.IFRAME_SOURCES = {

  /* ---------------- TV / ANIME EPISODES ---------------- */
  tv: function (imdbId, title, season, episode) {
    return [
	
	          {
	name: 'yenime',
        url: `https://player.yenime.net/anime/ani/${this.malId}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	           {
	name: 'stellar',
        url: `https://stellar.rip/en/watch/embed/tv/${this.currentDetail?.id}-${season}-${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	          {
	name: 'vidhawk',
        url: `https://vidhawk.buzz/embed/ani/${this.malId}/${episode}/sub?server=flow`,
        type: 'iframe',
		category: 'anime'
      },
	         {
	name: 'vidgold',
        url: `https://vidgold.net/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
	  
	       {
	name: 'zoryva',
        url: `https://zoryva.me/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
	         {
	name: 'zoryva',
        url: `https://zoryva.me/embed/anime/${this.anilistId}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	     {
	name: 'vumeto',
        url: `https://vumeto.xyz/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'tv'
      },
	  
	       {
	name: 'vumeto',
        url: `https://vumeto.xyz/embed/anime/tmdb/${this.currentDetail?.id}/${episode}?autoplay=1&muted=0&season=${season}&format=tv&dub=sub`,
        type: 'iframe',
		category: 'anime'
      },
	{
	name: 'animetvplus',
        url: `https://embed.animetvplus.site/${this.malId}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	{
	name: 'fmov',
        url: `https://fmov.my/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      }, 
	  //////////////////////////
{
	name: 'fmov',
        url: `https://fmov.my/embed/anime/${this.anilistId}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	   {
	name: 'framextv2',
        url: `https://framextv.cc/embed/${this.currentDetail?.id}/${season}/${episode}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'tv'
      },
	
	      {
	name: 'nxsha',
        url: `https://web.nxsha.app/embed/movie/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	     {
	name: 'vidbolt',
        url: `https://vidbolt.pro/movie/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
	  
	      {
	name: 'vidbolt',
        url: `https://vidbolt.pro/movie/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  
	{
		    name: 'embedwave',
        url: `https://embedwave.cc/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
        category: 'tv'
      },
		{
      name: 'play4u',
        url: `https://play4u.org/series/${imdbId}/s-0${season}/ep-0${episode}`,
        type: 'iframe',
      category: 'tv'
      },
		{
	    name: 'atlantic',
        url: `https://atlantic.st/watch/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	    name: 'cinelite',
        url: `https://cinelite.xyz/watch/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
    {
	    name: 'iembed',
        url: `https://iembed.codeera.dev/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
    	{
	    name: 'embedmaster',
        url: `https://embedmaster.link/tv/${this.currentDetail?.id}/${season}/${episode}?skin=onyx&welcome_page=off&autoplay=on`,
        type: 'iframe',
		category: 'tv'
      },
    	{
	    name: 'nexstream',
        url: `https://api.codespecters.com/embed/tv/${this.currentDetail?.id}/${season}/${episode}?apikey=nx_a55062a75523c9a2f31bea1d1d99d21d`,
        type: 'iframe',
		category: 'tv'
      },
		{
	    name: 'nexuswatch',
        url: `https://stream.v3xyservices.com/watch/${this.currentDetail?.id}?watch=true&type=tv&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'anime'
      },
      {
	    name: 'nexuswatch',
        url: `https://nexuswatch14.vercel.app/watch/${this.currentDetail?.id}?watch=true&type=tv&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
	   name: 'shuttletv',
        url: `https://shuttletv.su/watch/${this.currentDetail?.id}?s=${season}&e=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
	   name: 'vidstuck',
        url: `https://vidstuck.xyz/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
	   name: 'vidy.st',
        url: `https://www.vidy.st/tv/${this.currentDetail?.id}/${season}/${episode}?color=DC2626&nextEpisode=true&episodeSelector=true&autoplayNextEpisode=true&autoplay=true`,
        type: 'iframe',
		category: 'tv'
      },
	
			{
	   name: 'zx',
        url: `https://zxcstream.cc/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
			name: 'pvr',
        url: `https://pvrplay.site/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'bingr',
        url: `https://bingr.one/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'cinextream',
        url: `https://cinextream.net/api/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'framextv',
        url: `https://framextv.tech/embed/${this.currentDetail?.id}/${season}/${episode}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'mapple.fun',
        url: `https://mapple.fun/watch/tv/${this.currentDetail?.id}-${season}-${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'movienig',
        url: `https://movienig.ht/watch/series/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'cinehub',
        url: `https://cinehub.top/watch/${this.currentDetail?.id}?type=tv&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'lightflix.app',
        url: `https://lightflix.app/watch/tv/${this.currentDetail?.id}-${season}-${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  	{
	   name: 'primesrc',
        url: `https://primesrc.me/embed/tv?tmdb=${this.currentDetail?.id}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
		name: 'moviesapi',
        url: `https://moviesapi.to/tv/${this.currentDetail?.id}/${season}/${episode}?theme=8b5cf6`,
        type: 'iframe',
		category: 'tv'
      },
	{
		name: 'embos7',
        url: `https://embos.top/tv/?mid=${this.currentDetail?.id}&s=${season}&e=${episode}&sv=7`,
        type: 'iframe',
		category: 'tv'
      },
		{
			name: 'embos1',
        url: `https://embos.top/tv/?mid=${this.currentDetail?.id}&s=${season}&e=${episode}&sv=2`,
        type: 'iframe',
		category: 'tv'
      },
		{
			name: 'embos4',
        url: `https://embos.top/tv/?mid=${this.currentDetail?.id}&s=${season}&e=${episode}&sv=4`,
        type: 'iframe',
		category: 'tv'
      },
	{
	name: 'moviesapi(anime)',
        url: `https://moviesapi.to/tv/${this.currentDetail?.id}/${season}/${episode}?theme=8b5cf6`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'arrowtv',
        url: `https://arrowtv.net/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  	{
	   name: 'cinemaos',
        url: `https://cinemaos.live/tv/watch/${this.currentDetail?.id}?season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'livnet',
        url: `https://livnet.pages.dev/series/watch?id=${this.currentDetail?.id}&s=${season}&e=${episode}&fullscreen=true`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'livnet',
        url: `https://livnet.pages.dev/anime/watch?id=${this.malId || this.anilistId}&ep=${episode}&fullscreen=true`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'aurora',
        url: `https://www.aurorascreen.org/embed/tv/?id=${this.currentDetail?.id}&s=${season}&e=${episode}&poster=true`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: '67movies',
        url: `https://67movies.net/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		  {
	   name: 'stigstream',
        url: `https://stigstream.ru/tv/watch/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'nontongo(dub)',
        url: `https://nontongo.win/anime/${this.anilistId}/${episode}/play`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'NontonGo',
        url: `https://www.NontonGo.win/embed/tv/?id=${this.currentDetail?.id}&s=${season}&e=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vidking',
        url: `https://www.vidking.net/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		  {
	   name: 'meowtv',
        url: `https://meowtv.ru/play/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'watchott',
        url: `https://watchott.org/play?id=${this.currentDetail?.id}&type=tv&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vidcodin',
        url: `https://vidcodin.net/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'viduki1',
        url: `https://www.viduki.net/1/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'viduki2',
        url: `https://www.viduki.net/2/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'viduki3',
        url: `https://www.viduki.net/3/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'viduki4',
        url: `https://www.viduki.net/4/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'streamvaultsrc',
        url: `https://streamvaultsrc.click/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  	{
	   name: 'vidapi_',
        url: `https://vidapi.xyz/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'vidrift',
        url: `https://embed.vidrift.in/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
			name: 'vidrift(dub)',
        url: `https://embed.vidrift.in/embed/anime/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'vidsrc_1',
        url: `https://www.vidsrc.wtf/1/tv/${this.currentDetail?.id}/${season}/${episode}?color=e01621`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vidsrc_2',
        url: `https://www.vidsrc.wtf/2/tv/${this.currentDetail?.id}/${season}/${episode}?color=e01621`,
        type: 'iframe',
		category: 'tv'
      },
	{
	   name: 'vidsrc_3',
        url: `https://www.vidsrc.wtf/3/tv/${this.currentDetail?.id}/${season}/${episode}?color=e01621`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vidsrc_4',
        url: `https://www.vidsrc.wtf/4/tv/${this.currentDetail?.id}/${season}/${episode}?color=e01621`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'cinextream',
        url: `https://cinextream.net/api/anime/embed/lang/${this.anilistId}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'godriveplayer',
        url: `https://godriveplayer.space/player.php?type=series&tmdb=${this.currentDetail?.id}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'gaia',
        url: `https://gaiaflix.live/#/watch/tv/${this.currentDetail?.id}?season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  		{
	   name: 'cinezo',
        url: `https://player.cinezo.live/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=true&poster=true&chromecast=true&servericon=true&setting=true&pip=true&font=Roboto&fontcolor=6f63ff&fontsize=20&opacity=0.5&hidenextbutton=true&hideposter=true&hideepisodelist=true&hideservericon=true&hideprogresscontrol=true&hideautonext=true&hideautoplay=true&primarycolor=e8b86d&secondarycolor=0a0a12&iconcolor=ffffff`,
        type: 'iframe',
		category: 'tv'
      },
	  	{
	   name: 'cinezo',
        url: `https://player.cinezo.live/embed/anime/${this.anilistId}?autoplay=true&poster=true&chromecast=true&servericon=true&setting=true&pip=true&font=Roboto&fontcolor=6f63ff&fontsize=20&opacity=0.5&hidenextbutton=true&hideposter=true&hideepisodelist=true&hideservericon=true&hideprogresscontrol=true&hideautonext=true&hideautoplay=true&primarycolor=e8b86d&secondarycolor=0a0a12&iconcolor=ffffff`,
        type: 'iframe',
		category: 'anime'
      },
			{
	   name: 'cinezo2',
        url: `https://www.cinezo.net/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'cinezo2',
        url: `https://www.cinezo.net/watch/anime/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
		{
	   name: 'vidlove',
        url: `https://player.vidlove.cc/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=true&nextbutton=true&download=true&primarycolor=ff4d6d&secondarycolor=c49de8`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'vidsuper',
        url: `https://vidsuper.net/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
		name: '111movies',
        url: `https://111movies.net/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'vidspark',
        url: `https://vidspark.to/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'vidsrch',
        url: `https://vidsrc.hair/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=true`,
        type: 'iframe',
		category: 'tv'
      },
		   {
	  name: 'cinesrc',
        url: `https://cinesrc.st/embed/tv/${this.currentDetail?.id}?s=${season}&e=${episode}?autoPlay=true`,
        type: 'iframe',
		category: 'tv'
      },
			{
	  name: 'vidfast',
        url: `https://vidfast.vc/tv/${this.currentDetail?.id}/${season}/${episode}?nextButton=true&autoNext=true`,
        type: 'iframe',
		category: 'tv'
      },
		{
	  name: 'fmovies4',
        url: `https://fmovies4u.com/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true`,
        type: 'iframe',
		category: 'tv'
      },
			{
	   name: 'vidsrc.wiki',
        url: `https://vidsrc.wiki/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  	{
	   name: 'apiplayer',
        url: `https://apiplayer.ru/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
        name: 'vidlink',
        url: this.buildVidLinkUrl(
          `https://vidlink.pro/tv/${this.currentPlayItem?.id || this.currentDetail?.id || ''}/${season}/${episode}?primaryColor=bcb462&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&mute=false&nextbutton=true`,
          this.getVidLinkResumeTime(this.currentPlayItem)
        ),
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vid-src.top',
        url: `https://vid-src.top/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'vidsrc.link',
        url: `https://vidsrc.link/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'embed-api.stream',
        url: `https://player.embed-api.stream/?id=${this.currentDetail?.id}&s=${season}&e=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'autoembed',
        url: `https://player.autoembed.app/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	   name: 'net27',
        url: `https://net27.cc/#w=${this.currentDetail?.id}-tv-${season}-${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'vidcore',
        url: `https://www.vidcore.org/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	   name: 'vidsrc.to',
        url: ` https://vidsrc.to/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		  {
	   name: 'vidsrc.sbs',
        url: `https://vidsrc.sbs/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	    name: 'vidapi-qzz',
        url: `https://vidapi.qzz.io/tv/${imdbId}/${season}/${episode}?primaryColor=63b8bc&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=nf&title=true&poster=true&autoplay=true&nextbutton=true`,
        type: 'iframe',
		category: 'tv'
	  },
        {
	    name: 'vidapi',
        url: `https://vidapi.ru/embed/tv/${imdbId}/${season}/${episode}?skin=netflix&color=ffa500&title=false`,
        type: 'iframe',
		category: 'tv'
      },
		{
	    name: 'nexus(dub)',
        url: `https://anime-nexus-blue.vercel.app/anime/${this.anilistId}/${episode}/dub`,
        type: 'iframe',
		category: 'anime'
      },
		
		{
	    name: 'nexus(sub)',
        url: `https://anime-nexus-blue.vercel.app/anime/${this.anilistId}/${episode}/sub`,
        type: 'iframe',
		category: 'anime'
      },
      {
	   name: 'vidplus',
        url: `https://player.vidplus.to/embed/tv/${this.currentPlayItem?.id || this.currentDetail?.id || ''}/${season}/${episode}?autoplay=true&poster=true&title=true&download=true&watchparty=true&chromecast=true&servericon=true&setting=true&pip=true&primarycolor=6C63FF&secondarycolor=9F9BFF&iconcolor=FFFFFF&logourl=https%3A%2F%2Fi.ibb.co%2F67wTJd9R%2Fpngimg-com-netflix-PNG11.png&font=Roboto&fontcolor=FFFFFF&fontsize=20&opacity=0.5`,
        type: 'iframe',
		category: 'tv'
      },
      {
	   name: 'vidzee',
        url: ` https://player.vidzee.wtf/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	   name: 'videasy',
        url: `https://player.videasy.net/tv/${this.currentPlayItem?.id || this.currentDetail?.id || ''}/${season}/${episode}?nextEpisode=true&autoplayNextEpisode=true&episodeSelector=true&overlay=true&color=8B5CF6`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'vidfast',
        url: `https://vidfast.pro/show/${imdbId}/${season}/${episode}?autoPlay=true&hideServerControls=true`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	  name: 'vidnest',
        url: ` https://vidnest.fun/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	  name: 'vixsrc',
        url: ` https://vixsrc.to/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	  name: 'cinejoy',
        url: ` https://cinejoy.pk/watch/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	  name: '0i0i0',
        url: `https://0i0i0.com/${this.currentDetail?.id}-${season}-${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	  name: '0i0i0 (dub)',
        url: `https://0i0i0.com/${this.currentDetail?.id}-${season}-${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	  name: 'fmovies4 (dub)',
        url: `https://fmovies4u.com/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	  name: 'vidrock',
        url: `https://vidrock.ru/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true`,
        type: 'iframe',
		category: 'tv'
      },
	   {
	  name: 'peachify',
        url: `https://peachify.pro/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true`,
        type: 'iframe',
		category: 'tv'
      },
	  {
	  name: 'superembed',
        url: ` https://multiembed.mov/?video_id=${imdbId}&s=${season}&e=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
		name: 'shahflix',
        url: `https://www.shahflix.net/tv/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'tv'
      },
		{
	    name: 'streamrip',
        url: `https://streamrip-website-production.up.railway.app/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
		{
		name: 'streamrip',
        url: `https://streamrip-website-production.up.railway.app/anime/${this.anilistId}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
   {
        name: 'vidsrcme',
        url: `https://vidsrcme.su/embed/tv?imdb${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  	  {
        name: 'vidsrc-me',
        url: `https://vidsrc-me.su/embed/tv?imdb${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'vsembed',
        url: `https://vidsrcme.ru/embed/tv?imdb${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'VidBinge',
        url: `https://vidbinge.to/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'EmbedSU',
        url: `https://embed.su/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'AutoEmbed',
        url: `https://player.autoembed.cc/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'VidSrc-fyi',
        url: `https://vidsrc.fyi/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'vidsrcme.ru',
        url: `https://vidsrcme.ru/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'vidsrc.sh',
        url: `https://vidsrc.sh/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
	{
        name: 'vidsrcme.su',
        url: `https://vidsrcme.su/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
        name: 'vidsrc-me.ru',
        url: `https://vidsrc-me.ru/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	{
        name: 'vidsrc-me.su',
        url: `https://vidsrc-me.su/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'vidsrc-embed.ru',
        url: `https://vidsrc-embed.ru/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	  
      {
        name: 'vidsrc-embed.su',
        url: `https://vidsrc-embed.su/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
      {
        name: 'vsrc.su',
        url: `https://vsrc.su/embed/tv?imdb=${imdbId}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
      {
        name: 'HnEmbed',
        url: `https://hnembed.cc/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
      {
        name: '2Embed',
        url: `https://www.2embed.cc/embedtv/${imdbId}&s=${season}&e=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
      {
        name: 'imdb.su',
        url: `https://player.imdb.su/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'imdb.su (dub)',
        url: `https://player.imdb.su/embed/tv/${imdbId}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
        name: 'velarium',
        url: `https://velarium.cc/en/watch/tv/${this.currentDetail?.id}-${season}-${episode}?autoPlay=true&amp;theme=A8E6CF&amp;title=true&amp;poster=true&amp;startAt=0&amp;nextButton=true&amp;autoNext=true&amp;autoSkipIntro=false&amp;autoSkipOutro=false`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'StreamIMDb',
        url: `https://streamimdb.ru/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'tv'
      },
	   {
        name: 'StreamIMDb (dub)',
        url: `https://streamimdb.ru/embed/tv/${imdbId}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
        name: 'Directimdb',
        url: `https://www.directimdb.com/title/${imdbId}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
         name: 'Fastimdb',
        url: `https://www.fastimdb.com/title/${imdbId}`,
        type: 'iframe',
		category: 'tv'
      },
	  {
        name: 'Playimdb',
        url: `https://www.playimdb.com/title/${imdbId}`,
        type: 'iframe',
		category: 'tv'
      },
	     // CAST-ENABLED SOURCES (Chromecast/AirPlay support)
      {
        name: 'VidCast (Cast+Sub)',
        url: `https://vidcast.one/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true&theme=dark&nextEpisode=true&episodeSelector=true&seasonSelector=true&cast=true&airplay=true&captions=true`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
      {
        name: 'VidCast Pro (Cast)',
        url: `https://vidcast.pro/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true&cast=true&airplay=true&next=true`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
      {
        name: 'StreamCast (Cast)',
        url: `https://streamcast.one/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=true&chromecast=true&airplay=true&subtitles=true`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
      {
        name: 'CastStream (Cast)',
        url: `https://caststream.tv/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=1&cast=1&airplay=1`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
      {
        name: 'PlayCast (Cast)',
        url: `https://playcast.one/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoPlay=true&cast=true&nextEpisode=true`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
      {
        name: 'MultiCast (Cast)',
        url: `https://multicasts.com/embed/tv/${this.currentDetail?.id}/${season}/${episode}?autoplay=true&chromecast=true&airplay=true`,
        type: 'iframe',
        cast: true,
		category: 'tv'
      },
	  ///anime
		 {
	  name: 'vidnest',
        url: ` https://vidnest.fun/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
		{
	    name: 'vyla',
        url: `http://player.vyla.cc/?id=${this.currentDetail?.id}&season=${season}&episode=${episode}`,
        type: 'iframe',
		category: 'tv'
      },
			{
        name: 'vidlink (dub)',
        url: this.buildVidLinkUrl(
          `https://vidlink.pro/tv/${this.currentPlayItem?.id || this.currentDetail?.id || ''}/${season}/${episode}?primaryColor=bcb462&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&mute=false&nextbutton=true`,
          this.getVidLinkResumeTime(this.currentPlayItem)
        ),
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'vidcore (dub)',
        url: `https://www.vidcore.org/embed/tv/${this.currentDetail?.id}/${season}/${episode}`,
        type: 'iframe',
		category: 'anime'
      },
	   {
		name: 'videasy Anime',
        url: `https://player.videasy.net/anime/${this.anilistId}/${season}/${episode}?nextEpisode=true&autoplayNextEpisode=true&episodeSelector=true&overlay=true&color=8B5CF6`,
        type: 'iframe',
	 category: 'anime'
    },
	{
	   name: 'vidnest Anime',
       url: ` https://vidnest.fun/anime/${this.anilistId}/${episode}/dub`,
       type: 'iframe',
	category: 'anime'
	},
    {
	name: 'VidPlus Anime (Sub)',
    url: this.anilistId ? `https://player.vidplus.to/embed/anime/${this.anilistId}/${episode}?dub=false` : '',
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'VidPlus Anime (Dub)',
	url: this.anilistId ? `https://player.vidplus.to/embed/anime/${this.anilistId}/${episode}?dub=true` : '',
	type: 'iframe',
	category: 'anime'
	},
    {
	name: 'ANIME MEGAPLAY (mal-sub)',
    url: `https://animeplay.cfd/stream/mal/${this.malId}/${episode}/sub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (mal-dub)',
    url: `https://animeplay.cfd/stream/mal/${this.malId}/${episode}/dub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (anilist-dub)',
    url: `https://animeplay.cfd/stream/ani/${this.anilistId}/${episode}/dub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (anilist-sub)',
    url: `https://animeplay.cfd/stream/ani/${this.anilistId}/${episode}/sub`,
    type: 'iframe',
	category: 'anime'
	},
	{
     name: '4AniMo (Sub)',
     url: this.anilistId ? `https://cdn.4animo.xyz/embed/ani/${this.anilistId}/${episode}/sub?k=1&autoPlay=1&skipIntro=1&skipOutro=1` : '',
     type: 'iframe',
	category: 'anime'
    },
    {
     name: '4AniMo (Dub)',
     url: this.anilistId ? `https://cdn.4animo.xyz/embed/ani/${this.anilistId}/${episode}/dub?k=1&autoPlay=1&skipIntro=1&skipOutro=1` : '',
     type: 'iframe',
	category: 'anime'
    },
    ];
  },

  /* ---------------- MOVIES / ANIME MOVIES ---------------- */
  movie: function (imdbId, title, tmdbId) {
    return [
	
	
	        {
	name: 'stellar',
        url: `https://stellar.rip/en/watch/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  
	        {
	name: 'vidgold',
        url: `https://vidgold.net/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	    {
	name: 'zoryva',
        url: `https://zoryva.me/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  
	      {
	name: 'vumeto',
        url: `https://vumeto.xyz/embed/movie/${this.currentDetail?.id}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'movie'
      },
	  
	{
	name: 'fmov',
        url: `https://fmov.my/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      }, 
	  {
	name: 'framextv2',
        url: `https://framextv.cc/embed/${this.currentDetail?.id}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'movie'
      },
	    {
	name: 'nxsha',
        url: `https://web.nxsha.app/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	      {
	name: 'vidbolt',
        url: `https://vidbolt.pro/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	
	{
		name: 'embedwave',
        url: `https://embedwave.cc/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
     category: 'movie'
      },
		{
      name: 'play4u',
        url: `https://play4u.org/${imdbId}`,
        type: 'iframe',
       category: 'movie'
      },
		{
	   name: 'atlantic',
        url: `https://atlantic.st/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'cinelite',
        url: `https://cinelite.xyz/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
    {
	   name: 'iembed',
        url: `https://iembed.codeera.dev/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
    
    {
	   name: 'embedmaster',
        url: `https://embedmaster.link/movie/${this.currentDetail?.id}?skin=onyx&welcome_page=off&autoplay=on`,
        type: 'iframe',
		category: 'movie'
      },
    {
		name: 'nexstream',
        url: `https://api.codespecters.com/embed/movie/${this.currentDetail?.id}?apikey=nx_a55062a75523c9a2f31bea1d1d99d21d`,
        type: 'iframe',
		category: 'movie'
      },
		{
		name: 'nexuswatch',
        url: `https://nexuswatch14.vercel.app/watch/${this.currentDetail?.id}?watch=true&type=movie`,
        type: 'iframe',
		category: 'movie'
      },
	{
	   name: 'shuttletv',
        url: `https://shuttletv.su/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	{
	   name: 'vidstuck',
        url: `https://vidstuck.xyz/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	{
	   name: 'vidy.st',
        url: `https://www.vidy.st/movie/${this.currentDetail?.id}?color=DC2626&autoplay=true`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'zx',
        url: `https://zxcstream.cc/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'pvr',
        url: `https://pvrplay.site/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
		name: 'bingr',
        url: `https://bingr.one/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'cinextream',
        url: `https://cinextream.net/api/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'shahflix',
        url: `https://www.shahflix.net/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	{
	name: 'gaia',
        url: `https://gaiaflix.live/#/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	{
	name: 'framextv',
        url: `https://framextv.tech/embed/${this.currentDetail?.id}?autoplay=1&muted=0`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'aloso',
        url: `https://aloso.site/detail/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
{
	   name: 'mapple.fun',
        url: `https://mapple.fun/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },	
{
	   name: 'lightflix.app',
        url: `https://lightflix.app/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'primesrc',
        url: `https://primesrc.me/embed/movie?tmdb=${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'cinemaos',
        url: `https://cinemaos.live/movie/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'arrowtv',
        url: `https://arrowtv.net/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'livnet',
        url: `https://livnet.pages.dev/movies/watch?id=${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'movienig',
        url: `https://movienig.ht/watch/movie/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'aurora',
        url: `https://www.aurorascreen.org/embed/movie/?id=${this.currentDetail?.id}&poster=true`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'vidking',
        url: `https://www.vidking.net/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'net27',
        url: `https://net27.cc/#w=${this.currentDetail?.id}-movie`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'vidsrch',
        url: `https://vidsrc.hair/embed/movie/${this.currentDetail?.id}?autoplay=true`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'moviesapi',
        url: `https://moviesapi.to/movie/${this.currentDetail?.id}?theme=8b5cf6`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'stigstream',
        url: `https://stigstream.ru/movie/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'vidrift',
        url: `https://embed.vidrift.in/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'watchott',
        url: `https://watchott.org/play?id=${this.currentDetail?.id}&type=movie`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'vidlove',
        url: `https://player.vidlove.cc/embed/movie/${this.currentDetail?.id}?primarycolor=ff4d6d&secondarycolor=c49de8&autoplay=true&poster=true&pip=true`,
        type: 'iframe',
		category: 'movie'
      },
		{
		name: 'vidsuper',
        url: `https://vidsuper.net/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
		name: 'vidsuper',
        url: `https://vidsuper.net/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'cinezo',
        url: `https://www.cinezo.net/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: '67movies',
        url: `https://67movies.net/watch/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidcodin',
        url: `https://vidcodin.net/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'viduki1',
        url: `https://www.viduki.net/1/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'viduki2',
        url: `https://www.viduki.net/2/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'viduki3',
        url: `https://www.viduki.net/3/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'viduki4',
        url: `https://www.viduki.net/4/movie/${this.currentDetail?.id}`,
		category: 'movie'
      },
		{
	   name: 'embos2',
        url: `https://embos.top/movie/?mid=${this.currentDetail?.id}&sv=2`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'embos4',
        url: `https://embos.top/movie/?mid=${this.currentDetail?.id}&sv=4`,
        type: 'iframe',
		category: 'movie'
      },
		{
			name: 'embos7',
        url: `https://embos.top/movie/?mid=${this.currentDetail?.id}&sv=7`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'streamvaultsrc',
        url: `https://streamvaultsrc.click/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'NontonGo',
        url: `https://www.NontonGo.win/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'vidapi_',
        url: `https://vidapi.xyz/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc_1',
        url: `https://www.vidsrc.wtf/1/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc_2',
        url: `https://www.vidsrc.wtf/2/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc_3',
        url: `https://www.vidsrc.wtf/3/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc_4',
        url: `https://www.vidsrc.wtf/4/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'godriveplayer',
        url: `https://godriveplayer.space/player.php?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'fireflix',
        url: `https://fireflix.pages.dev/watch?id=${this.currentDetail?.id}&type=movie`,
        type: 'iframe',
		category: 'movie'
      },
	    {
	   name: 'cinezo',
        url: `https://player.cinezo.live/embed/movie/${this.currentDetail?.id}?autoplay=true&poster=true&chromecast=true&servericon=true&setting=true&pip=true&font=Roboto&fontcolor=6f63ff&fontsize=20&opacity=0.5&hidenextbutton=true&hideposter=true&hideepisodelist=true&hideservericon=true&hideprogresscontrol=true&hideautonext=true&hideautoplay=true&primarycolor=e8b86d&secondarycolor=0a0a12&iconcolor=ffffff`,
        type: 'iframe',
		category: 'movie'
      },
		
	  {
	   name: '111movies',
        url: `https://111movies.net/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  
	     {
	   name: 'vidspark',
        url: `https://vidspark.to/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	     {
	   name: 'cinesrc',
        url: `https://cinesrc.st/embed/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc.wiki',
        url: `https://vidsrc.wiki/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	 {
	   name: 'vidfast',
        url: `https://vidfast.vc/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'movie'
      },
	     {
	   name: 'fmovies',
        url: `https://fmovies4u.com/embed/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'movie'
      },
			{
	   name: 'cinejoy',
        url: `https://cinejoy.pk/watch/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
		{
	   name: 'meowtv',
        url: `https://meowtv.ru/play/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'apiplayer',
        url: `https://apiplayer.ru/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	{
        name: 'vidlink',
        url: this.buildVidLinkUrl(
          `https://vidlink.pro/movie/${this.currentPlayItem?.id || this.currentDetail?.id || ''}?primaryColor=bcb462&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&mute=false&nextbutton=false`,
          this.getVidLinkResumeTime(this.currentPlayItem)
        ),
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidcore',
        url: `https://www.vidcore.org/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'vid-src.top',
        url: `https://vid-src.top/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vidsrc.link',
        url: `https://vidsrc.link/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'player.autoembed',
        url: `https://player.autoembed.app/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'player.embed',
        url: `https://player.embed-api.stream/?id=${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'vidsrc.to',
        url: ` https://vidsrc.to/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	     {
	   name: 'vidsrc.sbs',
        url: `https://vidsrc.sbs/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	    {
	   name: 'vidsrc.sh',
        url: `https://vidsrc.sh/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	    name: 'vidfast',
        url: `https://vidfast.pro/movie/${imdbId}?autoPlay=true&theme=FF5733&title=false`,
        type: 'iframe',
		category: 'movie'
	  },
        {
	   name: 'videasy',
        url: `https://player.videasy.net/movie/${this.currentPlayItem?.id || this.currentDetail?.id || ''}?nextEpisode=false&autoplayNextEpisode=true&episodeSelector=true&overlay=true&color=8B5CF6`,
        type: 'iframe',
		category: 'movie'
      },
      {
	   name: 'vidzee',
        url: ` https://player.vidzee.wtf/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
      {
	   name: 'vidnest',
        url: ` https://vidnest.fun/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'vidplus',
        url: `https://player.vidplus.to/embed/movie/${this.currentPlayItem?.id || this.currentDetail?.id || ''}?autoplay=true&poster=true&title=true&download=true&watchparty=true&chromecast=true&servericon=true&setting=true&pip=true&primarycolor=6C63FF&secondarycolor=9F9BFF&iconcolor=FFFFFF&logourl=https%3A%2F%2Fi.ibb.co%2F67wTJd9R%2Fpngimg-com-netflix-PNG11.png&font=Roboto&fontcolor=FFFFFF&fontsize=20&opacity=0.5`,
        type: 'iframe',
		category: 'movie'
      },
	     {
	   name: 'streamrip',
        url: `https://streamrip-website-production.up.railway.app/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	   name: 'vixsrc',
        url: `https://vixsrc.to/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: '0i0i0',
        url: `https://0i0i0.com/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: '0i0i0 (dub)',
        url: `https://0i0i0.com/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'fmovies (dub)',
        url: `https://fmovies4u.com/embed/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'anime'
      },
	  {
	   name: 'vidrock',
        url: `https://vidrock.ru/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'peachify',
        url: `https://peachify.pro/embed/movie/${this.currentDetail?.id}?autoPlay=true`,
        type: 'iframe',
		category: 'movie'
      },
	  {
	   name: 'superembed',
        url: ` https://multiembed.mov/directstream.php?video_id=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
	  name: 'vidapi-qzz',
        url: `https://vidapi.qzz.io/movie/${imdbId}?skin=netflix&color=ffa500&title=false`,
        type: 'iframe',
		category: 'movie'
      },
	  
	  {
	  name: 'vidapi',
        url: `https://vidapi.ru/embed/movie/${imdbId}?skin=netflix&color=ffa500&title=false`,
        type: 'iframe',
		category: 'movie'
      },
   {
        name: 'VidSrc-fyi',
        url: `https://vidsrc.fyi/embed/movie/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  	  {
        name: 'vidsrcme.ru',
        url: `https://vidsrcme.ru/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
        name: 'vidsrcme.su',
        url: `https://vidsrcme.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
        name: 'vidsrc-me.ru',
        url: `https://vidsrc-me.ru/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
        name: 'vidsrc-me.su',
        url: `https://vidsrc-me.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
        name: 'vidsrc-embed.ru',
        url: `https://vidsrc-embed.ru/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
        name: 'vidsrc-embed.su',
        url: `https://vidsrc-embed.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	   {
        name: 'vsrc.su',
        url: `https://vsrc.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  
	{
        name: 'vidsrc-me',
        url: `https://vidsrc-me.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	{
        name: 'vidsrc-embed',
        url: `https://vidsrc-embed.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	{
        name: 'vidsrcme',
        url: `https://vidsrcme.su/embed/movie?imdb=${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
		{
        name: 'cinehub',
        url: `https://cinehub.top/watch/${this.currentDetail?.id}?type=movie`,
        type: 'iframe',
		category: 'movie'
      },
	  {
        name: 'HnEmbed',
        url: `https://hnembed.cc/embed/movie/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },

		{
        name: 'velarium',
        url: `https://velarium.cc/en/watch/movie/${this.currentDetail?.id}?autoPlay=true&amp;theme=A8E6CF&amp;title=true&amp;poster=true&amp;startAt=0`,
        type: 'iframe',
		category: 'movie'
      },
      {
        name: 'streamimdb',
        url: `https://streamimdb.ru/embed/movie/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
      {
        name: 'imdb.su',
        url: `https://player.imdb.su/embed/movie/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
      {
        name: 'Directimdb',
        url: `https://www.directimdb.com/title/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
      {
        name: 'Fastimdb',
        url: `https://www.fastimdb.com/title/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
      {
        name: 'imdbpl',
        url: `https://www.imdbpl.com/title/${imdbId}`,
        type: 'iframe',
		category: 'movie'
      },
	  {
        name: '456movie',
        url: `https://456movie.nl/movie/watch/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'movie'
      },
	      {
        name: 'VidCast (Cast+Sub)',
        url: `https://vidcast.one/embed/movie/${this.currentDetail?.id}?autoPlay=true&theme=dark&cast=true&airplay=true&captions=true`,
        type: 'iframe',
        cast: true,
		category: 'movie'
      },
	  ///anime
	{
        name: 'vidlink (dub)',
        url: this.buildVidLinkUrl(
          `https://vidlink.pro/movie/${this.currentPlayItem?.id || this.currentDetail?.id || ''}?primaryColor=bcb462&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&mute=false&nextbutton=false`,
          this.getVidLinkResumeTime(this.currentPlayItem)
        ),
        type: 'iframe',
		category: 'anime'
      },
	   {
	   name: 'vidcore (dub)',
        url: `https://www.vidcore.org/embed/movie/${this.currentDetail?.id}`,
        type: 'iframe',
		category: 'anime'
      },
	 {
	 name: 'videasy Anime',
     url: `https://player.videasy.net/anime/${this.currentPlayItem?.id || this.anilistId || ''}/1?nextEpisode=false&autoplayNextEpisode=true&episodeSelector=true&overlay=true&color=8B5CF6`,
     type: 'iframe',
	 category: 'anime'
    },
    {
	name: 'VidPlus Anime (Sub)',
	url: this.anilistId ? `https://player.vidplus.to/embed/anime/${this.anilistId}/1?dub=false` : '',
	type: 'iframe',
	category: 'anime'
	},
	{
	name: 'VidPlus Anime (Dub)',
	url: this.anilistId ? `https://player.vidplus.to/embed/anime/${this.anilistId}/1?dub=true` : '',
	type: 'iframe',
	category: 'anime'
	},
    {
	name: 'ANIME MEGAPLAY (mal-dub)',
    url: `https://animeplay.cfd/stream/mal/${this.malId}/1/dub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (mal-sub)',
    url: `https://animeplay.cfd/stream/mal/${this.malId || this.anilistId}/1/sub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (anilist-sub)',
    url: `https://animeplay.cfd/stream/ani/${this.anilistId}/1/sub`,
    type: 'iframe',
	category: 'anime'
	},
	{
	name: 'ANIME MEGAPLAY (anilist-dub)',
    url: `https://animeplay.cfd/stream/ani/${this.anilistId}/1/dub`,
    type: 'iframe',
	category: 'anime'
	},
	{
    name: '4AniMo (Sub)',
    url: this.anilistId ? `https://cdn.4animo.xyz/embed/ani/${this.anilistId}/1/sub?k=1&autoPlay=1&skipIntro=1&skipOutro=1` : '',
    type: 'iframe',
	category: 'anime'
    },
    {
    name: '4AniMo (Dub)',
    url: this.anilistId ? `https://cdn.4animo.xyz/embed/ani/${this.anilistId}/1/dub?k=1&autoPlay=1&skipIntro=1&skipOutro=1` : '',
    type: 'iframe',
	category: 'anime'
    },
    ];
  }

};
