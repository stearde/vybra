# Vybra

**→ [Open Vybra](https://stearde.github.io/vybra/)**

Vybra turns sound into Chladni figures. Music, your voice or a test tone shakes a simulated metal plate, and sand, salt or iron filings gather on the lines where the plate stands still. Every note has its own figure: the same note always draws the same shape, and higher notes draw denser ones.

## What it does

- **Sources:** an audio file, a YouTube link, the microphone or a test tone.
- **Plate:** square or round, from simple to dense figures. Up to a million grains, simulated on the GPU at 60 fps.
- **Listening:** Vybra finds the note being played, follows the harmony in a full mix and lets drums shake the sand without redrawing it.
- **Posters:** 20 layouts on a Müller-Brockmann grid, with colour maps, glow, grain and flow. Export as PNG in print (A-series), Instagram, Story, square or widescreen format.
- **Video:** record the live poster with its sound, as MP4 or WebM.

## On an LED wall

**[Vybra Stage](https://stearde.github.io/vybra/stage/)** is the Mac app for DJ sets: it listens to the mixer and drives the wall, Resolume or MadMapper live.

## Run it locally

It is a single HTML file with no build step and no dependencies. Serve the folder and open it:

```
python3 -m http.server 8080
```

Then go to http://localhost:8080. It must be served (not opened as a file) so the microphone and fonts work. It needs a browser with WebGL2: Safari, Chrome, Edge or Firefox.

YouTube's sound can't be read by a web page, so with a YouTube link Vybra listens through the microphone: play the video on speakers, not headphones.

## Credits

Typeface: [Familjen Grotesk](https://fonts.google.com/specimen/Familjen+Grotesk), SIL Open Font License.
