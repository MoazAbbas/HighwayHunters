# Highway Hunters

A highway driving game that lives in your browser's new tab. Steer with the mouse, squeeze past traffic, and try to catch the car when the back steps out.

![The car slides sideways, gets caught, and scores a save](docs/slide.gif)

It's free, runs offline, and collects nothing.

## Install

It works in Brave, Chrome, Edge, Opera and other Chromium browsers (version 121 or newer) on a computer.

1. Download this repository with **Code → Download ZIP** and unzip it somewhere you'll keep it.
2. Open your browser's extensions page: `brave://extensions`, `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the `extension` folder.
5. Open a new tab. If the browser asks about the changed new tab page, choose to keep it.

To update, replace the folder with the new version and click the reload arrow on the extensions page.

It doesn't work in Firefox, Safari or on phones.

## Controls

| Input | What it does |
|---|---|
| Move the mouse | Steer |
| Hold left click | Brake |
| Right-click or `P` | Pause and resume |
| `C` | Change camera: behind, hood, cockpit |
| `Space` | Start again after a crash |

You can also click the extension's icon to put the road along the bottom of a normal web page. Click it again to remove it.

## Survival mode

Turn it on in Settings. One crash ends the run, whether you hit a car or a wall, and only Survival runs count towards your best score.

The car drives normally until you turn too violently. The tyres screech as you get close to the limit. Go past it and the back steps out:

- **Do nothing, or correct too little:** you hit the wall.
- **Steer against the slide, then straighten in time:** you save it.
- **Hold the correction too long:** the car snaps the other way, and that one is harder to catch.

With Survival off, you smash through traffic for half the points.

![A supercar rolling over after hitting the barrier](docs/crash.jpg)

## Score

| What you do | Points |
|---|---|
| Drive 1 km | 500 |
| Pass a car in the next lane | 15 to 25 |
| Pass really close | 100 |
| Almost touch it | 200 |
| Save a slide | 2,500, plus 1,000 for each time it snapped the other way |

Close passes within 6 seconds of each other build a combo, up to x5. Everything is then multiplied by your settings:

| Setting | Multiplier |
|---|---|
| Speed: Easy / Fast / Flat out | x0.7 / x1 / x1.5 |
| Traffic: Light / Normal / Rush hour | x0.7 / x1 / x1.5 |
| Grip: Sticky / Normal / Slippery (Survival only) | x1 / x1.2 / x1.5 |
| Cars change lanes | x1.3 |
| Survival off | x0.5 |

## Cars

Seven cars, all original designs. Each has its own speed, steering, weight, engine sound and interior.

![Six of the interiors](docs/interiors.jpg)

| Car | How it drives |
|---|---|
| Sport sedan | Quick and balanced |
| Estate | A little heavier |
| Hot hatch | Small and sharp, the easiest to dodge with |
| Supercar | The fastest, with very sharp steering |
| Off-roader | Slower to turn, heavy |
| Delivery van | Big and heavy |
| Truck | Slow and wide |

You can also change the paint, number plate, time of day, traffic, speed, grip, mouse sensitivity and volume.

## Privacy

Highway Hunters makes no network requests. Settings and records are saved in the extension's own storage on your computer.

| Permission | Why |
|---|---|
| `storage` | Remembers your settings and best score |
| `activeTab` and `scripting` | Puts the road on a page, only when you click the extension's icon |

## Are the scores fair?

Reasonably. The game can't be reached from the console, and a saved record is signed and stored with the drive that earned it. If the signature is wrong, or the score couldn't come from that drive, the record is thrown away.

It isn't cheat-proof. The game runs on your computer and the code is public, so someone determined can still build a cheating version. A screenshot of a score isn't proof.

## Build it yourself

You need [Node.js](https://nodejs.org) 18 or newer. The built files are already in `extension`, so this is only for changing the game.

```sh
npm install
npm run build     # bundles src/ into extension/
npm run watch     # rebuilds on every change
```

The tests play the game in a real browser:

```sh
npx playwright install chromium   # first time only
npm test
```

| File | What's in it |
|---|---|
| `src/drive.js` | The road, traffic, physics, crashes and score |
| `src/cars.js` | Car models and how each one handles |
| `src/pov.js`, `src/gauges.js` | Hood and cockpit views, interiors and instruments |
| `src/sound.js` | Every sound, made in code with no audio files |
| `src/records.js` | Signing and checking best scores |
| `src/newtab.js`, `src/store.js` | The new tab page, settings and saving |
| `src/dock.js`, `extension/inject.js` | The road on a normal web page |
| `extension/` | The extension itself: load this folder in the browser |

`extension/newtab.js` and `extension/dock.js` are generated, so edit the files in `src` instead.

## Credits

Built with [three.js](https://threejs.org) (MIT) and the [Overpass](https://overpassfont.org) font (SIL Open Font License). See [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

## License

[MIT](LICENSE)
