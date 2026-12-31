# Danish Dynamic Wallpapers

Free Mac wallpapers of Denmark. The view changes throughout the day. Nyhavn is available in New Year, winter (snow and overcast), spring, summer, autumn and Christmas editions.

**[Choose a wallpaper](https://christianellehammer.github.io/danish-dynamic-wallpapers/)** · [Read the story of the Nyhavn wallpaper](https://christianellehammer.github.io/danish-dynamic-wallpapers/story.html) · [På dansk](https://christianellehammer.github.io/danish-dynamic-wallpapers/?lang=da)

![Nyhavn in Copenhagen](docs/share.jpg)

## Install on your Mac

1. Download a wallpaper and save it somewhere you can keep it, such as your Pictures folder.
2. In System Settings, open **Wallpaper** and choose **Add Photo**.
3. Select the file and choose **Dynamic**.

Each wallpaper contains 18 views of the same place. macOS picks a picture based on where the sun is. You can also find the files and older editions under [Releases](https://github.com/ChristianEllehammer/danish-dynamic-wallpapers/releases).

## How I make the wallpapers

Nyhavn started with a picture of Copenhagen where the houses were made up. I used a map and photos to show the AI agents what actually stood along the canal. They built it in Blender. When someone on the quay looked like they were sitting in mid-air, I asked the agents to check the chairs.

## Run the website locally

The website and its assets live in `docs/`. The Blender project files live separately.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost:8000](http://localhost:8000). Run `node scripts/check-site.mjs` to check the JavaScript and site assets.

## Credits and terms

The wallpapers are © 2026 Christian Ellehammer, [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The website code is [MIT licensed](LICENSE). Map data © OpenStreetMap contributors, ODbL. The [credits page](https://christianellehammer.github.io/danish-dynamic-wallpapers/credits.html) lists third-party sources and terms.

Found a problem with a download, or need a credit corrected? [Open an issue](https://github.com/ChristianEllehammer/danish-dynamic-wallpapers/issues).
