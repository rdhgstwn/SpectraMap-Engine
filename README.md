# SpectraMap-Engine

<p>
  <img src="https://img.shields.io/badge/Google_Earth_Engine-4285F4?style=flat&logo=googleearthengine&logoColor=FFFFFF" alt="Google Earth Engine" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=1D1D1F" alt="JavaScript" />
  <img src="https://img.shields.io/badge/41_Spectral_Indices-047857?style=flat" alt="41 Spectral Indices" />
  <img src="https://img.shields.io/badge/S2_%7C_Landsat_5--9_%7C_MODIS-B45309?style=flat" alt="Multi-Sensor Optical" />
  <img src="https://img.shields.io/badge/Bilingual-EN_%2F_ID-1D4ED8?style=flat" alt="Bilingual EN/ID" />
  <img src="https://img.shields.io/badge/License-MIT-334155?style=flat" alt="MIT License" />
</p>

Multi-sensor **Google Earth Engine (GEE)** application for computing **41 built-in spectral indices**, custom **Normalized Difference** ratios, and arbitrary **Raster Calculator** expressions across **1984–2026 (`10 m` to `500 m`)**, complete with 26 palettes, live thresholding, pixel inspection, zonal charts, and GeoTIFF export.

**[Open Live GEE App](https://ee-rdhgstwnn18.projects.earthengine.app/view/spectramap-engine)** · **[Portfolio (rdhgstwn.vercel.app)](https://rdhgstwn.vercel.app)**

![SpectraMap-Engine NDVI Analysis & Charts](assets/preview.png)

*Live GEE App showing Sentinel-2 10 m NDVI (2024, 34 scenes) over Kota Bogor (FAO GAUL 2025) with KPIs, 5-bin area breakdown, and interactive Column + Donut charts.*

---

## Supported Multi-Sensor Catalog (1984–2026)

| Sensor | GEE Collection ID | Native Scale | Temporal Span | Cloud Masking | Supported Indices |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **Sentinel-2 SR Harmonized** | `COPERNICUS/S2_SR_HARMONIZED` | `10 m` | `2017–2026` | Cloud Score+ (`CS+`), ESA `SCL`, `QA60` | **41** *(incl. 6 Red-Edge)* |
| **Landsat 8 & 9 SR** *(C2 T1 L2)* | `LANDSAT/LC08/C02/T1_L2`, `LC09` | `30 m` | `2013–2026` | `QA_PIXEL` bits 1–4 | **35** |
| **Landsat 5 & 7 Historical** *(C2 T1 L2)* | `LANDSAT/LT05/C02/T1_L2`, `LE07` | `30 m` | `1984–2022` | `QA_PIXEL` bits 1, 3, 4 | **35** |
| **MODIS Terra 8-Day SR** | `MODIS/061/MOD09A1` | `500 m` | `2000–2026` | `StateQA` clear cloud & shadow bits | **35** |

---

## Key Capabilities

- **Modern Multi-Source AOI Boundaries:**
  - **FAO GAUL 2025** (`FAO/GAUL/2025/level0..2`) — latest UN/FAO global boundaries.
  - **geoBoundaries v6.0.0** (`WM/geoLab/geoBoundaries/600/ADM0..ADM2`) — open-license boundaries reflecting modern provincial and regency splits.
  - **FAO GAUL 2015** (`FAO/GAUL/2015/level0..2`) — legacy compatibility fallback.
  - **Personal GEE Asset** folder scanner + interactive Polygon and Rectangle drawing tools.
- **Three Spectral Calculator Modes:**
  1. **Ready-Use Index (41 Indices):** One-click selection with automatic sensor band alias resolution.
  2. **Normalized Difference:** Compute `(A − B) / (A + B)` from any two native bands of the active sensor.
  3. **Custom Raster Calculator:** Build arbitrary band expressions using the interactive operator/band keypad and quick-insert formula buttons.
- **26 Scientific Palettes & Live Thresholding:** Visual gradient picker with instant palette reversal plus 1-criterion (lower bound) and 2-criteria (min/max range) live pixel masking.
- **KPIs, Click-to-Inspect & 5-Bin Area Analytics:** Computes Mean, Min/Max, Total Area (`Ha`), Image Count, Native Scale, click-anywhere pixel sampling, and Column + Donut distribution charts.
- **Dual Export & Direct GeoTIFF Download:** Generates instant GeoTIFF download links (~32 MB limit) and queues Google Drive or GEE Asset export tasks when run in the GEE Code Editor.
- **Bilingual Graphite Pro UI (`EN` / `ID`):** Unified three-pane card workspace with top-left status HUD and top-right language/analytics toolbar.

---

## Built-in Spectral Indices (41)

<details>
<summary>View full list of supported indices</summary>

- **Vegetation & Chlorophyll (29):** `NDVI`, `EVI`, `EVI2`, `SAVI`, `MSAVI`, `OSAVI`, `ARVI`, `VARI`, `AFRI2100`, `SLAVI`, `SR`, `TRVI`, `MSR_Red`, `RDVI`, `DVI`, `IPVI`, `GRVI`, `GNDVI`, `GCI`, `MSR_Green`, `CVI`, `CCI`, `GLI`, `NDYI`, `TGI`, `TriVI`, `SIPI`, `PRI`, `NNIR`
- **Water & Moisture (2):** `NDWI`, `MNDWI`
- **Built-up, Soil, Burn & Residue (4):** `NDBI`, `BSI`, `NBR`, `CAI`
- **Red-Edge (Sentinel-2 only, 6):** `NDREI`, `RENDVI`, `CIRE`, `MCARI`, `MTCI`, `mRE_SR`

</details>

---

## How to Run

### Option 1 — Live Earth Engine App (No Account Needed)
Open **[ee-rdhgstwnn18.projects.earthengine.app/view/spectramap-engine](https://ee-rdhgstwnn18.projects.earthengine.app/view/spectramap-engine)** in your browser.

### Option 2 — GEE Code Editor (Full Tasks Export & Private Assets)
1. Copy [`spectramap-engine.js`](./spectramap-engine.js) into [code.earthengine.google.com](https://code.earthengine.google.com/) and click **Run**.
2. Load or draw an AOI, pick a sensor (`Sentinel-2 10m`, `Landsat 5–9 30m`, or `MODIS 500m`) and date range.
3. Choose an index mode, click **Compute & Render Map**, adjust palettes/thresholds, and queue exports or generate a direct GeoTIFF link.

---

## Repository Structure

```text
SpectraMap-Engine/
├── .gitignore              # Excludes local rasters, shapefiles, and secrets
├── LICENSE                 # MIT License
├── README.md               # Sensor catalog, index reference, and usage guide
├── assets/
│   └── preview.png         # Live GEE App screenshot
└── spectramap-engine.js    # Complete GEE App source code (strict ES5)
```

---

## License & Author

Licensed under the [MIT License](./LICENSE) — built by **Ridho Gustiawan** ([Portfolio](https://rdhgstwn.vercel.app) · [GitHub](https://github.com/rdhgstwn) · [LinkedIn](https://www.linkedin.com/in/rdhgstwn)).
