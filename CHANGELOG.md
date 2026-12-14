# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-15

### Added
- Expanded sensor coverage across **1984–2026**: **Sentinel-2 SR (`10m`)**, **Landsat 5–9 (`30m`)**, and **MODIS `MOD09A1` (`500m`)** for continental/regional scale analysis.
- Included **41 spectral indices**, 3 raster calculator modes (Built-in Index, Normalized Difference Builder, Custom Band Math), 26 visualization palettes, and live interactive thresholding.
- Upgraded administrative AOI boundaries to **FAO GAUL 2025** and **geoBoundaries v6.0.0** alongside FAO GAUL 2015, custom GEE Asset, and interactive drawing.
- Standardized UI to the **Graphite Pro** 3-pane dashboard with English README and live Firefox-verified preview.

### Fixed
- Resolved cloud-masking dropdown reset state when switching satellite sensors.

## [1.0.0] - 2026-12-07

### Added
- Initial public release of `SpectraMap-Engine` for Sentinel-2 and Landsat spectral index exploration and GeoTIFF exports in Google Earth Engine.

[2.0.0]: https://github.com/rdhgstwn/SpectraMap-Engine/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/rdhgstwn/SpectraMap-Engine/releases/tag/v1.0.0
