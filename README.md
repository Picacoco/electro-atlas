# Electro atlas

An interactive globe, timeline and ranking of underground electro, from Kraftwerk to today: who influenced whom, and how much.

- **Globe:** artists sit in their cities. Zoom in, or type a city in the search box, to spread them out.
- **Timeline:** the same artists by year, in rows by scene.
- **Ranking:** influence, direct and passed on.
- **Sequencer:** 16 steps that play the history forward.

## How reliable is it?

Weights run from 1 to 5 and are an editorial judgement. Close to half of the links rest on an article, an interview, a release or shared members, and most of those show their source. The rest are judged by style and scene, and each one says so. Many start years are approximate. "On record by" means the first release was not found.

Corrections are welcome: open an issue with the artist, the change and, if possible, a source.

## Editing

Everything is in `data.js`, one artist or link per line:

```
id|name|city|year|scene|start with|note
from>to|weight 1-5|kind|source|why
```

A `?` after the city means it is still to confirm, and after the year means "on record by".

Kinds: `d` documented, `p` same people, `r` released on the same label or record (counts for very little), blank for a judgement. Compilations sit at the end of `data.js`; they link artists without adding influence.

There is no build step. Open `index.html` through any web server.

## Credits

Map data: Natural Earth, via world-atlas. Globe and scales: [D3](https://d3js.org) (ISC license). Typeface: Archivo.
