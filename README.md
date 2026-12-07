# SpectraMap-Engine

An interactive Google Earth Engine (GEE) WebGIS application for multi-sensor spectral index calculation, live thresholding, area statistics, and GeoTIFF export on desktop and mobile screens.

**Live App:** https://ee-rdhgstwnn18.projects.earthengine.app/view/spectramap-engine

## Preview

### Rendered NDVI Analysis & Area Statistics
![SpectraMap-Engine NDVI analysis and area statistics](docs/preview-analysis.png)

### Workspace & Tools Panel
![SpectraMap-Engine tools panel and satellite map](docs/preview-tools.png)

## Features

- **Multi-Sensor Surface Reflectance**: Processes Sentinel-2 SR, Landsat 8 SR, and Landsat 9 SR with reflectance scaling and median compositing.
- **Cloud Masking**: Offers Cloud Score+ (`CS+`), ESA Scene Classification Layer (`SCL`), and `QA60` for Sentinel-2, plus `QA_PIXEL` bitmasking for Landsat 8 and 9.
- **Three Spectral Calculator Modes**:
  1. **Ready-to-Use Indices**: 41 built-in spectral indices (35 multi-sensor indices and 6 Sentinel-2 Red-Edge indices).
  2. **Normalized Difference**: Computes `(Band A - Band B) / (Band A + Band B)` from any two sensor bands.
  3. **Raster Calculator**: Evaluates custom band expressions using an interactive keypad and quick-insert index buttons.
- **Flexible Area of Interest (AOI)**: Draw a polygon or rectangle on the map, or load a `FeatureCollection` boundary from an accessible GEE Asset folder.
- **Palettes & Live Thresholding**: Includes 26 color palettes with palette reversal, auto min-max stretch, an optional True Color layer, and live pixel masking via lower-bound slider or min-max range.
- **Area Statistics & Charts**: Divides the rendered index into five equal intervals and calculates area in hectares (10 m for Sentinel-2, 30 m for Landsat 8/9) with interactive column and pie charts.
- **Export & Direct Download**: Creates instant GeoTIFF download links (~32 MB limit) and queues Google Drive or GEE Asset export tasks in the GEE Code Editor.
- **Bilingual UI**: Switch between English (`EN`) and Bahasa Indonesia (`ID`) from the top of the tools menu.

## Supported Datasets

| Sensor | GEE Collection ID | Cloud Masking Options | Area Stats Scale |
| :--- | :--- | :--- | :--- |
| Sentinel-2 SR | `COPERNICUS/S2_SR_HARMONIZED` | Cloud Score+ (`GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED`), SCL, QA60 | 10 m |
| Landsat 8 SR | `LANDSAT/LC08/C02/T1_L2` | `QA_PIXEL` bitmask | 30 m |
| Landsat 9 SR | `LANDSAT/LC09/C02/T1_L2` | `QA_PIXEL` bitmask | 30 m |

## Built-in Spectral Indices (41)

<details>
<summary>View full list of supported indices</summary>

- **Vegetation & Chlorophyll (29):** `NDVI`, `EVI`, `EVI2`, `SAVI`, `MSAVI`, `OSAVI`, `ARVI`, `VARI`, `AFRI2100`, `SLAVI`, `SR`, `TRVI`, `MSR_Red`, `RDVI`, `DVI`, `IPVI`, `GRVI`, `GNDVI`, `GCI`, `MSR_Green`, `CVI`, `CCI`, `GLI`, `NDYI`, `TGI`, `TriVI`, `SIPI`, `PRI`, `NNIR`
- **Water & Moisture (2):** `NDWI`, `MNDWI`
- **Built-up, Soil, Burn & Residue (4):** `NDBI`, `BSI`, `NBR`, `CAI`
- **Red-Edge (Sentinel-2 only, 6):** `NDREI`, `RENDVI`, `CIRE`, `MCARI`, `MTCI`, `mRE_SR`

</details>

## Usage

### Option 1: Open the Published GEE App

Open [SpectraMap-Engine on Earth Engine Apps](https://ee-rdhgstwnn18.projects.earthengine.app/view/spectramap-engine) in any desktop or mobile browser. You can view maps, compute charts, and download GeoTIFFs under the direct-link size limit without a Google Earth Engine account.

### Option 2: Run in Google Earth Engine Code Editor

Requires an active [Google Earth Engine](https://earthengine.google.com/) account.

1. Copy the contents of [`app.js`](app.js).
2. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
3. Paste the script into a new file and click **Run**.

### Basic Workflow

1. **Define an AOI**: Draw a polygon or rectangle, or enter a GEE Asset folder path and load a `FeatureCollection`.
2. **Select Sensor & Date Range**: Pick a sensor, set start and end dates (`YYYY-MM-DD`), adjust maximum cloud cover, and pick a cloud masking method.
3. **Configure Spectral Calculation**: Choose a ready-to-use index, two bands for normalized difference, or a custom expression.
4. **Style & Threshold**: Select a color palette and apply optional lower-bound or range thresholding.
5. **Run & Inspect**: Click **RUN & RENDER MAP** to display the layer, legend, and area breakdown charts.
6. **Export**: Pick export scale and CRS, then click **SEND TO TASKS & GET LINK** to generate a direct GeoTIFF download link (and queue a Drive/Asset task when running in the Code Editor).

## Notes & Limitations

- **GEE Apps vs. Code Editor Exports**: Published GEE Apps support direct GeoTIFF downloads up to ~32 MB. Larger regions require running `app.js` inside the GEE Code Editor to export via the **Tasks** tab (Google Drive or GEE Asset).
- **Red-Edge Indices**: Red-Edge indices (`NDREI`, `RENDVI`, `CIRE`, `MCARI`, `MTCI`, `mRE_SR`) appear only when you select **Sentinel-2 SR**.
- **Asset Loader**: The folder search filters for vector `FeatureCollection` (`Table`) assets readable by the signed-in account (or publicly shared assets).

## Repository Structure

```text
SpectraMap-Engine/
├── app.js                  # Single-file Google Earth Engine JavaScript application
├── docs/
│   ├── preview-analysis.png
│   └── preview-tools.png
├── LICENSE                 # MIT License
└── README.md               # Project documentation
```

## License

This project is licensed under the [MIT License](LICENSE).
