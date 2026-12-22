# Arlington Drive — v2.0

An original 3D open-world driving and checkpoint-racing game for Arlington Heights, Illinois. Locally bundled Babylon.js/WebGL, the same rendering engine as Alpine Rush.

## Run it

**GitHub Pages:** Extract the ZIP. Upload all extracted files directly to the repository root (do not upload the ZIP itself). In Settings → Pages, select Deploy from a branch, select main (or your chosen branch), and choose / (root). No build step, API key, backend, or extra workflow is required.

**Local:** Open a terminal in the extracted directory and run python3 -m http.server 8000, then go to http://localhost:8000. Opening the HTML via file:// will not reliably load the bundled JSON. All rendering and geographic data, including real aerial imagery and sampled elevation, are bundled; no live map-server requests. The initial world load is larger than v1.0. A WebGL-capable browser is required. Portrait and landscape touch layouts are supported.

## Version 2.0 upgrades

- Full-area public-domain USDA NAIP aerial imagery from The National Map USGSNAIPImagery service, acquired as eight 2048 × 2048 georeferenced JPEG tiles. Export coverage is approximately 1.7–1.8 m per pixel and terrain textures stream by region.
- USGS 3DEP bare-earth elevation export covering the same bounds. 744 × 1406 sampled elevations (~10 m spatial intervals), quantized to 0.02 m for compact storage. Terrain geometry, road geometry, building foundations, camera, checkpoints and car pose follow the elevation grid. Elevation on the HUD is the approximate USGS elevation in feet.
- All 57,260 original building footprints and height records are preserved. Colors sampled from aerial imagery inform rooftop colors; footprint/height-derived walls, windows, doors, roofing and vegetation remain illustrative.
- 14,163 aerial-derived vegetation candidates, filtered for road/building/water proximity. This is heuristic dark-green canopy detection, not a surveyed inventory of individual trees.
- Original red 2020 Corvette C8-inspired mid-engine sports car model: sculpted silhouette, angular lighting, tail spoiler, side intakes, alloy spokes, calipers and tire treads. No downloaded manufacturer or game models.
- Wheel fix: front wheels use individual steering yaw pivots, all wheels roll about their own local lateral axle, with angular travel calculated from signed vehicle distance and front/rear tire radii. Spokes, rims and tires turn together; calipers remain on the non-rolling steering assembly. Reverse rolls in the opposite direction. Stationary wheels do not spin.
- Local streaming terrain, lightweight meshes and material grouping keep browser/phone performance in mind.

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
- USDA NAIP / USGS National Map natural-color aerial imagery (public domain): https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer
- USGS 3DEP bare-earth DEM dynamic service, public domain: https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer
- Babylon.js: https://www.babylonjs.com/ — locally bundled open-source rendering engine, Apache 2.0 license in BABYLON-LICENSE.md.
- Vehicle models, HUD, procedural streetscape and Web Audio engine sounds are original.

## Accuracy and limitations

Roads and building footprints are derived from actual public geographic datasets, not invented streets. Recent construction and private or missing roads may not be reflected. Road widths, lane markings, signs, foliage, roof geometry, colors and windows remain simplified game approximations. Building roofs use aerial-derived color estimates, not precise facade or roof photography. Terrain follows the 3DEP sampled DEM; bridges and grade separation are simplified. Mapillary street-level photos were not incorporated because local coverage, per-image attribution, and a suitable authenticated download were not verified. The game does not require Mapillary or Google API keys. No proprietary Street View assets. No live traffic, pedestrians, or multiplayer. Vehicle handling uses custom lightweight speed-dependent steering, braking, reverse, traction and footprint collision rather than Havok rigid-body physics.

city.json contains origin [lat,lon], bounds [[minX,minZ],[maxX,maxZ]], boundary polygons, roads [name,MTFCC,path], buildings [metersHeight,footprint], and water [name,polygon]. Coordinates are local east/north meters centered on 42.088° N, 87.98° W. Geometry streams in spatial tiles to limit rendering work. terrain.bin has a little-endian header (uint32 width, uint32 height, float32 vertical reference, float32 scale), followed by signed int16 elevations north-to-south. roof-colors.bin stores RGB triples corresponding to city.json building indices. canopy.bin stores float32 x/z pairs. aerial-x-y.jpg uses x = 0–1 west-to-east and y = 0–3 north-to-south, aligned to city.json bounds.

For virtual entertainment, not navigation or real-world driving instructions.
