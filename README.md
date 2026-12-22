# Arlington Drive — v1.0

An original 3D open-world driving and checkpoint-racing game for Arlington Heights, Illinois. Locally bundled Babylon.js/WebGL, the same rendering engine as Alpine Rush.

## Run it

**GitHub Pages:** Extract the ZIP. Upload all six extracted files directly to the repository root (do not upload the ZIP itself). In Settings → Pages, select Deploy from a branch, select main (or your chosen branch), and choose / (root). No build step, API key, backend, or extra workflow is required.

**Local:** Open a terminal in the extracted directory and run python3 -m http.server 8000, then go to http://localhost:8000. Opening the HTML via file:// will not reliably load the bundled JSON. All rendering and geographic data are bundled; no live map-server requests. A WebGL-capable browser is required. Portrait and landscape touch layouts are supported.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Accelerate | W / Up | GAS |
| Brake; reverse from stopped | S / Down | BRAKE/REV |
| Steering | A/D or Left/Right | ‹ / › |
| Handbrake | Space | ↶ |
| Camera (chase, hood, high) | C | View |
| Reset downtown | R | Reset |
| Overview / relocate | M | Tap minimap; tap road to relocate |
| Change free drive / race | Race button | Race button |
| Sound | Sound button | Sound button |

Hold gas and steering simultaneously. Release controls to coast. Off-road speed is limited. Buildings and mapped water act as collision zones.

## Modes

- Free drive: Explore the mapped road network. Current street, speed and mileage appear in the HUD.
- Checkpoint sprint: Generates a sequence of checkpoints from a connected portion of the street network near the current car. Cross green checkpoints in order; the minimap indicates the next target and HUD shows time and distance. Return to free drive and select Race again to generate another sprint. Best time is stored locally. Routes may differ in length.
- Map: North-up overview shows the village boundary and surrounding streets; tap a road to relocate. Relocation restarts a sprint.

## City data and sources

- 3,724 mapped road features from 2025 US Census TIGER/Line ALL ROADS Cook County (17031) and Lake County (17097). Selected driveable MTFCC classes include primary, secondary, local, ramps/service and private/service roads. Road aliases may count separately. Real geographical centerlines and a municipal boundary are used, with a buffer of nearby roads.
- 57,260 mapped building footprints: 56,937 Cook County GIS 2022 LiDAR-derived outlines with GIS height values (converted from feet and constrained to practical game heights) and 323 Lake County GIS outlines in the north-edge area (estimated heights).
- 17 mapped water polygons from Cook County TIGER/Line area water data.

Sources:
- Census TIGER/Line roads: https://www.census.gov/cgi-bin/geo/shapefiles/index.php?layergroup=Roads&year=2025
- Cook County roads: https://www2.census.gov/geo/tiger/TIGER2025/ROADS/tl_2025_17031_roads.zip
- Lake County roads: https://www2.census.gov/geo/tiger/TIGER2025/ROADS/tl_2025_17097_roads.zip
- Illinois place boundaries: https://www2.census.gov/geo/tiger/TIGER2025/PLACE/tl_2025_17_place.zip
- Cook County water: https://www2.census.gov/geo/tiger/TIGER2025/AREAWATER/tl_2025_17031_areawater.zip
- Cook County GIS Building Footprints 2022: https://gis.cookcountyil.gov/traditional/rest/services/buildingFootprint_2022/MapServer/0
- Lake County GIS Building Outlines: https://services3.arcgis.com/HESxeTbDliKKvec2/arcgis/rest/services/LakeCounty_Planimetrics/FeatureServer/1
- Babylon.js: https://www.babylonjs.com/ — locally bundled open-source rendering engine, Apache 2.0 license in BABYLON-LICENSE.md.
- Vehicle models, HUD, procedural streetscape and Web Audio engine sounds are original.

## Accuracy and limitations

Roads and building footprints are derived from actual public geographic datasets, not invented streets. Recent construction and private or missing roads may not be reflected. Road widths, lane markings, signs, foliage, rooftops, colors, windows, and elevation are simplified game approximations. Buildings are not photographic recreations; there are no proprietary Street View assets. Terrain is flat; bridges and grade separation are simplified. No live traffic, pedestrians, or multiplayer. Vehicle handling uses custom lightweight speed-dependent steering, braking, reverse, traction and footprint collision rather than Havok rigid-body physics.

city.json contains origin [lat,lon], bounds [[minX,minZ],[maxX,maxZ]], boundary polygons, roads [name,MTFCC,path], buildings [metersHeight,footprint], and water [name,polygon]. Coordinates are local east/north meters centered on 42.088° N, 87.98° W. Geometry streams in spatial tiles to limit rendering work.

For virtual entertainment, not navigation or real-world driving instructions.
