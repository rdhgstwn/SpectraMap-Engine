// =============================================================================
// SpectraMap-Engine (Google Earth Engine App) — v2.0 Multi-Sensor
// Author : Ridho Gustiawan (https://rdhgstwn.vercel.app | https://github.com/rdhgstwn)
// License: MIT
//
// Multi-sensor spectral index analysis engine (1984–2026) featuring:
//   - 41 ready-to-use spectral indices (35 universal + 6 Sentinel-2 Red-Edge)
//   - Normalized Difference & Custom Raster Calculator with interactive numpad
//   - 6 satellite sensor configurations: Sentinel-2 SR (10m + Cloud Score+),
//     Landsat 8+9 / 9 / 8 (30m), Landsat 5+7 Historical (30m, 1984–2022),
//     and MODIS Terra MOD09A1 (500m, 2000–2026)
//   - Modern AOI boundaries: FAO GAUL 2025, geoBoundaries v6.0.0, FAO GAUL 2015,
//     GEE Asset scanner, and manual Polygon / Rectangle drawing
//   - 26 scientific palettes, live thresholding, click-to-inspect pixel values,
//     zonal area charts, and GeoTIFF Tasks + direct download link.
// =============================================================================

// -----------------------------------------------------------------------------
// 1. MULTI-SENSOR CATALOG, 41 INDICES, 26 PALETTES, STATE & GRAPHITE PRO TOKENS
// -----------------------------------------------------------------------------
var CFG = {
  startDate: '2024-01-01',
  endDate:   '2024-12-31',
  cloudMax:  25
};

var SENSORS = {
  'Sentinel-2 SR (10m · 2017–2026)': {
    key:       'Sentinel-2 SR (10m · 2017–2026)',
    shortName: 'Sentinel-2',
    cols:      ['COPERNICUS/S2_SR_HARMONIZED'],
    cloudProp: 'CLOUDY_PIXEL_PERCENTAGE',
    scaleType: 'S2',
    scale:     10,
    statsScale: 30,
    usesCloudSlider: true,
    startYear: 2017,
    endYear:   2026,
    bands:     ['B2','B3','B4','B5','B6','B7','B8','B8A','B11','B12'],
    map:       { B:'B2', G:'B3', R:'B4', RE1:'B5', RE2:'B6', RE3:'B7', NIR:'B8', NIR2:'B8A', SWIR1:'B11', SWIR2:'B12' },
    trueColor: ['B4','B3','B2'],
    noteEn:    '10m surface reflectance · All 41 spectral indices active (incl. 6 Red-Edge) + Cloud Score+.',
    noteId:    'Reflektansi permukaan 10m · Semua 41 indeks spektral aktif (termasuk 6 Red-Edge) + Cloud Score+.'
  },
  'Landsat 8 + 9 SR (30m · 2013–2026)': {
    key:       'Landsat 8 + 9 SR (30m · 2013–2026)',
    shortName: 'Landsat 8/9',
    cols:      ['LANDSAT/LC08/C02/T1_L2', 'LANDSAT/LC09/C02/T1_L2'],
    cloudProp: 'CLOUD_COVER',
    scaleType: 'L89',
    scale:     30,
    statsScale: 30,
    usesCloudSlider: true,
    startYear: 2013,
    endYear:   2026,
    bands:     ['SR_B2','SR_B3','SR_B4','SR_B5','SR_B6','SR_B7'],
    map:       { B:'SR_B2', G:'SR_B3', R:'SR_B4', NIR:'SR_B5', SWIR1:'SR_B6', SWIR2:'SR_B7' },
    trueColor: ['SR_B4','SR_B3','SR_B2'],
    noteEn:    '30m merged Landsat 8 & 9 Collection 2 L2 · 35 spectral indices + QA_PIXEL cloud mask.',
    noteId:    'Gabungan Landsat 8 & 9 Collection 2 L2 30m · 35 indeks spektral + masking awan QA_PIXEL.'
  },
  'Landsat 9 SR (30m · 2021–2026)': {
    key:       'Landsat 9 SR (30m · 2021–2026)',
    shortName: 'Landsat 9',
    cols:      ['LANDSAT/LC09/C02/T1_L2'],
    cloudProp: 'CLOUD_COVER',
    scaleType: 'L89',
    scale:     30,
    statsScale: 30,
    usesCloudSlider: true,
    startYear: 2021,
    endYear:   2026,
    bands:     ['SR_B2','SR_B3','SR_B4','SR_B5','SR_B6','SR_B7'],
    map:       { B:'SR_B2', G:'SR_B3', R:'SR_B4', NIR:'SR_B5', SWIR1:'SR_B6', SWIR2:'SR_B7' },
    trueColor: ['SR_B4','SR_B3','SR_B2'],
    noteEn:    '30m Landsat 9 OLI-2 Collection 2 L2 (14-bit) · 35 spectral indices + QA_PIXEL mask.',
    noteId:    'Landsat 9 OLI-2 Collection 2 L2 30m (14-bit) · 35 indeks spektral + masking QA_PIXEL.'
  },
  'Landsat 8 SR (30m · 2013–2026)': {
    key:       'Landsat 8 SR (30m · 2013–2026)',
    shortName: 'Landsat 8',
    cols:      ['LANDSAT/LC08/C02/T1_L2'],
    cloudProp: 'CLOUD_COVER',
    scaleType: 'L89',
    scale:     30,
    statsScale: 30,
    usesCloudSlider: true,
    startYear: 2013,
    endYear:   2026,
    bands:     ['SR_B2','SR_B3','SR_B4','SR_B5','SR_B6','SR_B7'],
    map:       { B:'SR_B2', G:'SR_B3', R:'SR_B4', NIR:'SR_B5', SWIR1:'SR_B6', SWIR2:'SR_B7' },
    trueColor: ['SR_B4','SR_B3','SR_B2'],
    noteEn:    '30m Landsat 8 OLI Collection 2 L2 · 35 spectral indices + QA_PIXEL cloud mask.',
    noteId:    'Landsat 8 OLI Collection 2 L2 30m · 35 indeks spektral + masking awan QA_PIXEL.'
  },
  'Landsat 5 + 7 Historical (30m · 1984–2022)': {
    key:       'Landsat 5 + 7 Historical (30m · 1984–2022)',
    shortName: 'Landsat 5/7',
    cols:      ['LANDSAT/LT05/C02/T1_L2', 'LANDSAT/LE07/C02/T1_L2'],
    cloudProp: 'CLOUD_COVER',
    scaleType: 'L57',
    scale:     30,
    statsScale: 30,
    usesCloudSlider: true,
    startYear: 1984,
    endYear:   2022,
    bands:     ['SR_B1','SR_B2','SR_B3','SR_B4','SR_B5','SR_B7'],
    map:       { B:'SR_B1', G:'SR_B2', R:'SR_B3', NIR:'SR_B4', SWIR1:'SR_B5', SWIR2:'SR_B7' },
    trueColor: ['SR_B3','SR_B2','SR_B1'],
    noteEn:    '30m historical archive (e.g. 1995, 2004, 2010) · 35 spectral indices + QA_PIXEL mask.',
    noteId:    'Arsip historis 30m (cth: 1995, 2004, 2010) · 35 indeks spektral + masking QA_PIXEL.'
  },
  'MODIS Terra MOD09A1 (500m · 2000–2026)': {
    key:       'MODIS Terra MOD09A1 (500m · 2000–2026)',
    shortName: 'MODIS 500m',
    cols:      ['MODIS/061/MOD09A1'],
    cloudProp: null,
    scaleType: 'MODIS',
    scale:     500,
    statsScale: 500,
    usesCloudSlider: false,
    startYear: 2000,
    endYear:   2026,
    bands:     ['sur_refl_b01','sur_refl_b02','sur_refl_b03','sur_refl_b04','sur_refl_b06','sur_refl_b07'],
    map:       { B:'sur_refl_b03', G:'sur_refl_b04', R:'sur_refl_b01', NIR:'sur_refl_b02', SWIR1:'sur_refl_b06', SWIR2:'sur_refl_b07' },
    trueColor: ['sur_refl_b01','sur_refl_b04','sur_refl_b03'],
    noteEn:    '500m 8-day surface reflectance · Fast provincial/island analysis with StateQA cloud masking (35 indices).',
    noteId:    'Reflektansi permukaan 8-hari 500m · Analisis cepat skala provinsi/pulau dengan filter StateQA (35 indeks).'
  }
};

var SENSOR_ORDER = [
  'Sentinel-2 SR (10m · 2017–2026)',
  'Landsat 8 + 9 SR (30m · 2013–2026)',
  'Landsat 9 SR (30m · 2021–2026)',
  'Landsat 8 SR (30m · 2013–2026)',
  'Landsat 5 + 7 Historical (30m · 1984–2022)',
  'MODIS Terra MOD09A1 (500m · 2000–2026)'
];

var INDICES_LOGIC = {
  'NDVI':     { label:'NDVI — Normalized Difference Vegetation Index', eq:'(NIR - R) / (NIR + R)', b1:'NIR', b2:'R', redEdge:false },
  'EVI':      { label:'EVI — Enhanced Vegetation Index', eq:'2.5 * ((NIR - R) / (NIR + 6.0 * R - 7.5 * B + 1.0))', b1:'NIR', b2:'R', redEdge:false },
  'EVI2':     { label:'EVI2 — Two-Band Enhanced Vegetation Index', eq:'2.5 * ((NIR - R) / (NIR + 2.4 * R + 1.0))', b1:'NIR', b2:'R', redEdge:false },
  'SAVI':     { label:'SAVI — Soil-Adjusted Vegetation Index', eq:'1.5 * ((NIR - R) / (NIR + R + 0.5))', b1:'NIR', b2:'R', redEdge:false },
  'MSAVI':    { label:'MSAVI / MSAVI2 — Modified Soil-Adjusted Vegetation Index', eq:'(2.0 * NIR + 1.0 - sqrt((2.0 * NIR + 1.0) ** 2 - 8.0 * (NIR - R))) / 2.0', b1:'NIR', b2:'R', redEdge:false },
  'OSAVI':    { label:'OSAVI — Optimized Soil-Adjusted Vegetation Index', eq:'(NIR - R) / (NIR + R + 0.16)', b1:'NIR', b2:'R', redEdge:false },
  'ARVI':     { label:'ARVI — Atmospherically Resistant Vegetation Index', eq:'(NIR - (2.0 * R) + B) / (NIR + (2.0 * R) - B)', b1:'NIR', b2:'R', redEdge:false },
  'VARI':     { label:'VARI — Visible Atmospherically Resistant Index', eq:'(G - R) / (G + R - B)', b1:'G', b2:'R', redEdge:false },
  'NDWI':     { label:'NDWI — Normalized Difference Water Index (Gao)', eq:'(NIR - SWIR1) / (NIR + SWIR1)', b1:'NIR', b2:'SWIR1', redEdge:false },
  'MNDWI':    { label:'MNDWI — Modified NDWI (Xu 2006)', eq:'(G - SWIR1) / (G + SWIR1)', b1:'G', b2:'SWIR1', redEdge:false },
  'NDBI':     { label:'NDBI — Normalized Difference Built-up Index', eq:'(SWIR1 - NIR) / (SWIR1 + NIR)', b1:'SWIR1', b2:'NIR', redEdge:false },
  'BSI':      { label:'BSI — Bare Soil Index', eq:'((SWIR1 + R) - (NIR + B)) / ((SWIR1 + R) + (NIR + B))', b1:'SWIR1', b2:'B', redEdge:false },
  'NBR':      { label:'NBR — Normalized Burn Ratio', eq:'(NIR - SWIR2) / (NIR + SWIR2)', b1:'NIR', b2:'SWIR2', redEdge:false },
  'AFRI2100': { label:'AFRI2100 — Aerosol Free Vegetation Index', eq:'(NIR - 0.5 * SWIR2) / (NIR + 0.5 * SWIR2)', b1:'NIR', b2:'SWIR2', redEdge:false },
  'SLAVI':    { label:'SLAVI — Specific Leaf Area Vegetation Index', eq:'NIR / (R + SWIR2)', b1:'NIR', b2:'R', redEdge:false },
  'SR':       { label:'SR — Simple Ratio', eq:'NIR / R', b1:'NIR', b2:'R', redEdge:false },
  'TRVI':     { label:'TRVI — Transformed Ratio Vegetation Index', eq:'sqrt(NIR / R)', b1:'NIR', b2:'R', redEdge:false },
  'MSR_Red':  { label:'MSR Red — Modified Simple Ratio (Red)', eq:'((NIR / R) - 1.0) / sqrt((NIR / R) + 1.0)', b1:'NIR', b2:'R', redEdge:false },
  'RDVI':     { label:'RDVI — Renormalized Difference Vegetation Index', eq:'(NIR - R) / sqrt(NIR + R)', b1:'NIR', b2:'R', redEdge:false },
  'DVI':      { label:'DVI — Difference Vegetation Index', eq:'NIR - R', b1:'NIR', b2:'R', redEdge:false },
  'IPVI':     { label:'IPVI — Infrared Percentage Vegetation Index', eq:'NIR / (NIR + R)', b1:'NIR', b2:'R', redEdge:false },
  'GRVI':     { label:'GRVI — Green Ratio Vegetation Index', eq:'NIR / G', b1:'NIR', b2:'G', redEdge:false },
  'GNDVI':    { label:'GNDVI — Green Normalized Difference Vegetation Index', eq:'(NIR - G) / (NIR + G)', b1:'NIR', b2:'G', redEdge:false },
  'GCI':      { label:'GCI (GCVI) — Green Chlorophyll Index', eq:'(NIR / G) - 1.0', b1:'NIR', b2:'G', redEdge:false },
  'MSR_Green':{ label:'MSR Green — Modified Simple Ratio (Green)', eq:'((NIR / G) - 1.0) / sqrt((NIR / G) + 1.0)', b1:'NIR', b2:'G', redEdge:false },
  'CVI':      { label:'CVI — Chlorophyll Vegetation Index', eq:'(NIR * R) / (G * G)', b1:'NIR', b2:'G', redEdge:false },
  'CCI':      { label:'CCI — Chlorophyll Carotenoid Index', eq:'(G - R) / (G + R)', b1:'G', b2:'R', redEdge:false },
  'GLI':      { label:'GLI — Green Leaf Index', eq:'(2.0 * G - B - R) / (2.0 * G + B + R)', b1:'G', b2:'R', redEdge:false },
  'NDYI':     { label:'NDYI — Normalized Difference Yellowness Index', eq:'(G - B) / (G + B)', b1:'G', b2:'B', redEdge:false },
  'TGI':      { label:'TGI — Triangular Greenness Index', eq:'-0.5 * (190.0 * (R - G) - 120.0 * (G - B))', b1:'G', b2:'R', redEdge:false },
  'TriVI':    { label:'TriVI — Triangular Vegetation Index', eq:'0.5 * (120.0 * (NIR - G) - 200.0 * (R - G))', b1:'NIR', b2:'G', redEdge:false },
  'SIPI':     { label:'SIPI — Structure Insensitive Pigment Index', eq:'(NIR - B) / (NIR - R)', b1:'NIR', b2:'B', redEdge:false },
  'PRI':      { label:'PRI (Proxy) — Photochemical Reflectance Index', eq:'(B - G) / (B + G)', b1:'B', b2:'G', redEdge:false },
  'NNIR':     { label:'NNIR — Normalized Near-Infrared', eq:'NIR / (NIR + R + G)', b1:'NIR', b2:'R', redEdge:false },
  'CAI':      { label:'CAI (Proxy) — Cellulose Absorption Index', eq:'SWIR2 / SWIR1', b1:'SWIR2', b2:'SWIR1', redEdge:false },
  'NDREI':    { label:'NDREI — Normalized Difference Red-Edge Index', eq:'(NIR - RE1) / (NIR + RE1)', b1:'NIR', b2:'RE1', redEdge:true },
  'RENDVI':   { label:'RENDVI — Red Edge NDVI', eq:'(RE2 - RE1) / (RE2 + RE1)', b1:'RE2', b2:'RE1', redEdge:true },
  'CIRE':     { label:'CIRE — Chlorophyll Index Red Edge', eq:'(NIR / RE1) - 1.0', b1:'NIR', b2:'RE1', redEdge:true },
  'MCARI':    { label:'MCARI — Modified Chlorophyll Absorption Ratio Index', eq:'((RE1 - R) - 0.2 * (RE1 - G)) * (RE1 / R)', b1:'RE1', b2:'R', redEdge:true },
  'MTCI':     { label:'MTCI — MERIS Terrestrial Chlorophyll Index', eq:'(RE2 - RE1) / (RE1 - R)', b1:'RE2', b2:'RE1', redEdge:true },
  'mRE_SR':   { label:'mRE-SR — Modified Red Edge Simple Ratio', eq:'((NIR / RE1) - 1.0) / sqrt((NIR / RE1) + 1.0)', b1:'NIR', b2:'RE1', redEdge:true }
};

var PALETTES = {
  'RdYlGn':           ['d73027','f46d43','fdae61','fee08b','d9ef8b','a6d96a','66bd63','1a9850'],
  'NDVI_Custom':      ['FFFFFF','CE7E45','DF923D','F1B555','FCD163','99B718','74A901','66A000','529400','3E8601','207401','056201','004C00'],
  'Vegetation':       ['f7fcf5','e5f5e0','c7e9c0','a1d99b','74c476','41ab5d','238b45','006d2c','00441b'],
  'YlGn':             ['ffffe5','f7fcb9','d9f0a3','addd8e','78c679','41ab5d','238443','005a32'],
  'Agriculture':      ['3f260b','835216','c7a52f','e3e94b','7fc41d','2f800e','134504'],
  'Red2Green':        ['a50026','d73027','f46d43','fdae61','fee08b','ffffbf','d9ef8b','a6d96a','66bd63','1a9850','006837'],
  'YlOrRd (Heat)':    ['ffffcc','ffeda0','fed976','feb24c','fd8d3c','fc4e2a','e31a1c','bd0026','800026'],
  'RdBu (Diverging)': ['b2182b','ef8a62','fddbc7','f7f7f7','d1e5f0','67a9cf','2166ac'],
  'PuOr (Diverging)': ['7f3b08','b35806','e08214','fdb863','fee0b6','f7f7f7','d8daeb','b2abd2','8073ac','542788','2d004b'],
  'BrBG (Diverging)': ['543005','8c510a','bf812d','dfc27d','f6e8c3','f5f5f5','c7eae5','80cdc1','35978f','01665e','003c30'],
  'Water':            ['00008b','0000ff','00bfff','add8e6','ffffff'],
  'Ocean':            ['ffffd9','edf8b1','c7e9b4','7fcdbb','41b6c4','1d91c0','225ea8','253494','081d58'],
  'Blues':            ['f7fbff','deebf7','c6dbef','9ecae1','6baed6','4292c6','2171b5','084594'],
  'Turbo':            ['30123b','4145ab','4675ed','39a2fc','1bcfd4','24eca6','61fc6c','a4fc3c','d1e834','f3c63a','fea031','f3711b','db3a07','b01001','7a0403'],
  'Spectral':         ['d53e4f','f46d43','fdae61','fee08b','ffffbf','e6f598','abdda4','66c2a5','3288bd'],
  'Mako':             ['0b0405','221b34','3b3164','544797','6964b4','7986c7','89a8d5','9ccae1','bfe2eb','def3ee'],
  'Rocket':           ['03051a','1d1c4d','3b2a6b','5d3278','813476','a6366d','c93c5c','e74c44','f8702b','fca51a','f6d833','fae68b'],
  'Viridis':          ['440154','414487','2a788e','22a884','7ad151','fde725'],
  'Magma':            ['000004','3b0f70','8c2981','de4968','fe9f6d','fcfdbf'],
  'Inferno':          ['000004','20114b','57157e','912281','cb4679','eb7852','fdb32f','f0f921'],
  'Plasma':           ['0d0887','46039f','7201a8','9c179e','bd3786','d8576b','ed7953','fb9f3a','fdca26','f0f921'],
  'Cividis':          ['00204d','00336f','164870','345e75','50737b','6e8a83','8ea28c','b0bb98','d3d4a6','f6edb3'],
  'Terrain':          ['006600','009900','33cc33','ffff00','ff9900','cc6600','993300','ffffff'],
  'Urban':            ['1a9850','a6d96a','fee08b','fdae61','f46d43','d73027'],
  'Greys':            ['ffffff','f0f0f0','d9d9d9','bdbdbd','969696','737373','525252','252525'],
  'Rainbow':          ['ff0000','ff7f00','ffff00','00ff00','0000ff','4b0082','8b00ff']
};

var STATE = {
  roi:             null,
  roiLayer:        null,
  rgbLayer:        null,
  indexLayer:      null,
  rawImage:        null,
  composite:       null,
  sData:           null,
  autoMin:         -1,
  autoMax:         1,
  meanVal:         null,
  visParams:       { min: -1, max: 1, palette: [] },
  layerName:       'NDVI_2024',
  selectedPalette: 'RdYlGn',
  sceneCount:      0,
  chartData:       null,
  rightPanelShown: true
};

// Graphite Pro + Deep Pine GIS tokens (1:1 rdhgstwn GEE Design System)
var THEME = {
  canvasBg:      '#F5F5F7',
  cardBg:        '#FFFFFF',
  subtleBg:      '#F5F5F7',
  headerBg:      '#1D1D1F',
  border:        '#E5E5EA',
  borderStrong:  '#D2D2D7',
  textPrimary:   '#1D1D1F',
  textSecondary: '#515154',
  textMuted:     '#6E6E73',
  textInverse:   '#FFFFFF',
  accent:        '#047857',
  accentDark:    '#065F46',
  accentSoft:    '#ECFDF5',
  accentPill:    '#DCFCE7',
  accentLink:    '#34D399',
  successBg:     '#ECFDF5',
  successBorder: '#A7F3D0',
  successText:   '#065F46',
  warnBg:        '#FFFBEB',
  warnBorder:    '#FDE68A',
  warnText:      '#92400E',
  dangerBg:      '#FEF2F2',
  dangerBorder:  '#FECACA',
  dangerText:    '#B91C1C'
};

// -----------------------------------------------------------------------------
// 2. BILINGUAL DICTIONARY (EN / ID)
// -----------------------------------------------------------------------------
var LANG = 'EN';
var langElems = [];

var TXT = {
  EN: {
    appTitle:        'SpectraMap-Engine',
    appSub:          '41 Spectral Indices · Sentinel-2, Landsat 5–9 & MODIS',
    authorPrefix:    'Author:',
    secAoi:          'Area of Interest (AOI)',
    lblAoiSrc:       'Boundary Source',
    optGaul25:       'FAO GAUL 2025 (Latest UN/FAO)',
    optGeoBnd:       'geoBoundaries v6.0.0 (Open Global)',
    optGaul15:       'FAO GAUL 2015 (Legacy)',
    optAsset:        'My GEE Asset (Shapefile)',
    lblAdminLevel:   'Administrative Level',
    optLvl1:         'Province / State (Level 1)',
    optLvl2:         'Regency / City (Level 2)',
    optLvl0:         'Country (Level 0)',
    lblAdminName:    'Region Name',
    phAdmin:         'e.g. Jawa Barat, Kota Bogor, Indonesia',
    btnSearchAdmin:  'Search & Load Boundary',
    lblAssetFolder:  'GEE Asset Folder Path',
    phFolder:        'projects/your-project/assets',
    btnScanAsset:    'Scan',
    lblAssetSelect:  'Select Boundary Asset',
    btnLoadAsset:    'Load Selected Asset',
    selEmpty:        '-- Scan folder first --',
    lblDraw:         'Or Draw Custom Boundary',
    btnPoly:         'Draw Polygon',
    btnRect:         'Draw Rectangle',
    btnClear:        'Clear AOI',

    secSensor:       'Sensor & Date Range',
    lblSensor:       'Optical Satellite Sensor',
    lblTime:         'Date Range (YYYY-MM-DD)',
    lblCloud:        'Max Scene Cloud Cover',
    chkMask:         'Apply Pixel Cloud Masking',
    lblMaskMethod:   'Cloud Masking Algorithm',

    secCalc:         'Spectral Index Calculator',
    lblIdxMode:      'Calculation Mode',
    lblSelIdx:       'Ready-Use Index',
    lblFormula:      'Normalized Difference: (A − B) / (A + B)',
    lblExpr:         'Custom Band Expression',
    lblQuick:        'Quick Insert Index Formula',
    lblLayerName:    'Output Layer Name',
    btnRunRender:    'Compute & Render Map',

    secVis:          'Palette & Live Thresholding',
    chkReverse:      'Reverse Palette',
    chkEnableThresh: 'Enable Live Thresholding',
    lblThreshMode:   'Threshold Mode',
    lblRange:        'Min / Max Criteria',
    btnApplyThresh:  'Apply Range Filter',

    secExport:       'Export GeoTIFF & Direct Link',
    lblDest:         'Tasks Destination',
    lblTask:         'Task Name',
    lblFile:         'File Name',
    lblFolder:       'Drive Folder / Asset Path',
    lblScale:        'Export Scale (m)',
    lblCRS:          'CRS',
    btnExport:       'Queue Task & Generate Link',
    lblGuideExp:     'Direct links support ~32 MB max. Larger AOIs queue to Code Editor Tasks tab.',

    btnToggleHide:   'Hide Analytics',
    btnToggleShow:   'Show Analytics',
    resTitle:        'Analytics & Results',
    resSub:          'Index KPIs, 5-bin area distribution & charts',
    kpiMean:         'Mean Value',
    kpiRange:        'Min / Max',
    kpiAreaLbl:      'Area',
    kpiScenesLbl:    'Images',
    kpiScaleLbl:     'Scale',
    secLegend:       'Gradient Legend',
    clickHint:       'Click any pixel on the rendered index map to inspect its exact value.',
    emptyTitle:      'Quick Start Guide',
    step1:           'Load an AOI (FAO GAUL 2025 / geoBoundaries / Asset) or draw on the map.',
    step2:           'Pick a sensor (Sentinel-2 10m, Landsat 5–9 30m, or MODIS 500m) & date range.',
    step3:           'Choose one of 41 indices, Normalized Difference, or custom Raster Calculator.',
    step4:           'Click Compute & Render Map for live KPIs, charts, thresholding & GeoTIFF export.',
    secBins:         'Area by Index Range (Ha)',
    secCharts:       'Distribution Charts',
    chartBarTitle:   'Area per Range (Ha)',
    chartPieTitle:   'Range Proportion (%)',
    hAxisRange:      'Range',
    vAxisHa:         'Hectares',
    statusReady:     'Ready — load or draw an AOI to begin.'
  },
  ID: {
    appTitle:        'SpectraMap-Engine',
    appSub:          '41 Indeks Spektral · Sentinel-2, Landsat 5–9 & MODIS',
    authorPrefix:    'Penulis:',
    secAoi:          'Wilayah Kajian (AOI)',
    lblAoiSrc:       'Sumber Batas Wilayah',
    optGaul25:       'FAO GAUL 2025 (Terbaru UN/FAO)',
    optGeoBnd:       'geoBoundaries v6.0.0 (Global Terbuka)',
    optGaul15:       'FAO GAUL 2015 (Lama)',
    optAsset:        'Aset GEE Pribadi (Shapefile)',
    lblAdminLevel:   'Tingkat Administrasi',
    optLvl1:         'Provinsi (Level 1)',
    optLvl2:         'Kabupaten / Kota (Level 2)',
    optLvl0:         'Negara (Level 0)',
    lblAdminName:    'Nama Wilayah',
    phAdmin:         'cth: Jawa Barat, Kota Bogor, Indonesia',
    btnSearchAdmin:  'Cari & Muat Batas Wilayah',
    lblAssetFolder:  'Path Folder Aset GEE',
    phFolder:        'projects/proyek-anda/assets',
    btnScanAsset:    'Pindai',
    lblAssetSelect:  'Pilih Aset Batas Wilayah',
    btnLoadAsset:    'Muat Aset Terpilih',
    selEmpty:        '-- Pindai folder terlebih dahulu --',
    lblDraw:         'Atau Gambar Batas Manual',
    btnPoly:         'Gambar Poligon',
    btnRect:         'Gambar Kotak',
    btnClear:        'Hapus AOI',

    secSensor:       'Sensor & Rentang Waktu',
    lblSensor:       'Sensor Optik Satelit',
    lblTime:         'Rentang Tanggal (YYYY-MM-DD)',
    lblCloud:        'Batas Tutupan Awan Maks.',
    chkMask:         'Aktifkan Masking Awan Piksel',
    lblMaskMethod:   'Algoritma Masking Awan',

    secCalc:         'Kalkulator Indeks Spektral',
    lblIdxMode:      'Mode Kalkulasi',
    lblSelIdx:       'Indeks Siap Pakai',
    lblFormula:      'Normalized Difference: (A − B) / (A + B)',
    lblExpr:         'Ekspresi Band Kustom',
    lblQuick:        'Sisip Cepat Rumus Indeks',
    lblLayerName:    'Nama Layer Output',
    btnRunRender:    'Hitung & Tampilkan Peta',

    secVis:          'Palet Warna & Thresholding',
    chkReverse:      'Balik Urutan Palet',
    chkEnableThresh: 'Aktifkan Thresholding Live',
    lblThreshMode:   'Mode Threshold',
    lblRange:        'Kriteria Min / Maks',
    btnApplyThresh:  'Terapkan Filter Rentang',

    secExport:       'Ekspor GeoTIFF & Tautan Langsung',
    lblDest:         'Tujuan Tasks',
    lblTask:         'Nama Task',
    lblFile:         'Nama File',
    lblFolder:       'Folder Drive / Path Aset',
    lblScale:        'Skala Ekspor (m)',
    lblCRS:          'CRS',
    btnExport:       'Antrekan Task & Buat Link',
    lblGuideExp:     'Tautan langsung maksimal ~32 MB. AOI lebih luas masuk ke tab Tasks Code Editor.',

    btnToggleHide:   'Tutup Analisis',
    btnToggleShow:   'Buka Analisis',
    resTitle:        'Analisis & Hasil',
    resSub:          'Ringkasan indeks, distribusi luas 5 rentang & grafik',
    kpiMean:         'Nilai Rerata',
    kpiRange:        'Min / Maks',
    kpiAreaLbl:      'Luas',
    kpiScenesLbl:    'Citra',
    kpiScaleLbl:     'Skala',
    secLegend:       'Legenda Gradasi',
    clickHint:       'Klik titik mana saja di peta indeks untuk inspeksi nilai piksel presisi.',
    emptyTitle:      'Panduan Cepat',
    step1:           'Muat batas AOI (FAO GAUL 2025 / geoBoundaries / Aset) atau gambar di peta.',
    step2:           'Pilih sensor (Sentinel-2 10m, Landsat 5–9 30m, atau MODIS 500m) & rentang tanggal.',
    step3:           'Pilih salah satu dari 41 indeks, Normalized Difference, atau Raster Calculator.',
    step4:           'Klik Hitung & Tampilkan Peta untuk melihat KPI, grafik, thresholding & ekspor GeoTIFF.',
    secBins:         'Luas per Rentang Indeks (Ha)',
    secCharts:       'Grafik Distribusi',
    chartBarTitle:   'Luas per Rentang (Ha)',
    chartPieTitle:   'Proporsi Rentang (%)',
    hAxisRange:      'Rentang',
    vAxisHa:         'Hektar',
    statusReady:     'Siap — muat atau gambar AOI terlebih dahulu.'
  }
};

// -----------------------------------------------------------------------------
// 3. UI PRIMITIVES (1:1 GRAPHITE PRO GEE DESIGN ENGINE)
// -----------------------------------------------------------------------------
function T(id, type, w) {
  langElems.push({ id: id, type: type, w: w });
  return w;
}

function lbl(id, sz, col, bold, margin) {
  return T(id, 'label', ui.Label(TXT[LANG][id] || id, {
    fontSize: sz || '11px',
    color: col || THEME.textPrimary,
    fontWeight: bold ? 'bold' : 'normal',
    margin: margin || '4px 0 2px 0',
    backgroundColor: '#00000000'
  }));
}

function lblD(text, sz, col, bold, margin) {
  return ui.Label(text, {
    fontSize: sz || '11px',
    color: col || THEME.textPrimary,
    fontWeight: bold ? 'bold' : 'normal',
    margin: margin || '2px 0',
    backgroundColor: '#00000000'
  });
}

function fieldLbl(id) {
  return lbl(id, '10.5px', THEME.textSecondary, true, '7px 0 2px 0');
}

function btn(id, fn, variant, fixedWidth) {
  var style = {
    margin: '4px 0 2px 0',
    fontSize: '11px',
    fontWeight: 'bold',
    color: THEME.textPrimary
  };
  if (fixedWidth) {
    style.width = fixedWidth;
  } else {
    style.stretch = 'horizontal';
  }
  if (variant === 'primary') {
    style.color = THEME.accentDark;
    style.backgroundColor = THEME.accentSoft;
    style.border = '1px solid ' + THEME.accent;
    style.borderRadius = '5px';
    style.margin = '7px 0 2px 0';
  } else if (variant === 'danger') {
    style.color = THEME.dangerText;
    style.backgroundColor = THEME.dangerBg;
    style.border = '1px solid ' + THEME.dangerBorder;
    style.borderRadius = '5px';
    style.margin = '5px 0 2px 0';
  } else {
    style.fontWeight = 'normal';
    style.color = THEME.textPrimary;
  }
  return T(id, 'button', ui.Button({
    label: TXT[LANG][id] || id,
    style: style,
    onClick: fn
  }));
}

function inp(id, val, fixedWidth) {
  var style = {
    margin: '2px 0',
    fontSize: '11px',
    color: THEME.textPrimary
  };
  if (fixedWidth) {
    style.width = fixedWidth;
  } else {
    style.stretch = 'horizontal';
  }
  return T(id, 'textbox', ui.Textbox({
    placeholder: TXT[LANG][id] || '',
    value: val || '',
    style: style
  }));
}

function chk(id, val) {
  return T(id, 'checkbox', ui.Checkbox({
    label: TXT[LANG][id] || id,
    value: val,
    style: {
      fontSize: '11px',
      margin: '5px 0 2px 0',
      color: THEME.textPrimary,
      fontWeight: 'bold',
      backgroundColor: '#00000000'
    }
  }));
}

function sep(margin) {
  return ui.Label('', {
    backgroundColor: THEME.border,
    height: '1px',
    margin: margin || '8px 0',
    stretch: 'horizontal',
    padding: '0'
  });
}

function sldr(mn, mx, v, st) {
  return ui.Slider({
    min: mn,
    max: mx,
    value: v,
    step: st,
    style: { stretch: 'horizontal', margin: '1px 0 4px 0', backgroundColor: '#00000000' }
  });
}

function selBox(items, val) {
  return ui.Select({
    items: items,
    value: val,
    style: { stretch: 'horizontal', fontSize: '11px', margin: '2px 0' }
  });
}

function row2(a, b, gapMargin) {
  a.style().set('margin', gapMargin || '2px 4px 2px 0');
  b.style().set('margin', '2px 0 2px 4px');
  return ui.Panel([a, b], ui.Panel.Layout.flow('horizontal'), {
    stretch: 'horizontal',
    margin: '0',
    backgroundColor: '#00000000'
  });
}

function makeCard(stepNum, titleId) {
  var card = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: THEME.cardBg,
      border: '1px solid ' + THEME.border,
      borderRadius: '8px',
      padding: '11px 12px',
      margin: '0 0 10px 0',
      stretch: 'horizontal'
    }
  });
  if (titleId) {
    var headerRow = ui.Panel({
      layout: ui.Panel.Layout.flow('horizontal'),
      style: { margin: '0 0 6px 0', backgroundColor: '#00000000' }
    });
    if (stepNum) {
      headerRow.add(ui.Label(String(stepNum), {
        fontSize: '10px',
        fontWeight: 'bold',
        color: THEME.accentDark,
        backgroundColor: THEME.accentPill,
        padding: '2px 7px',
        borderRadius: '10px',
        margin: '1px 7px 0 0'
      }));
    }
    headerRow.add(lbl(titleId, '12px', THEME.textPrimary, true, '1px 0 0 0'));
    card.add(headerRow);
  }
  return card;
}

function makeSliderRow(labelId, initValText, sliderWidget) {
  var container = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: { margin: '4px 0 2px 0', backgroundColor: '#00000000' }
  });
  var topRow = ui.Panel({
    layout: ui.Panel.Layout.flow('horizontal'),
    style: { stretch: 'horizontal', margin: '0', backgroundColor: '#00000000' }
  });
  var titleLbl = lbl(labelId, '10.5px', THEME.textSecondary, true, '0 6px 0 0');
  var valLbl = ui.Label(initValText, {
    fontSize: '10.5px',
    fontWeight: 'bold',
    color: THEME.accentDark,
    margin: '0',
    backgroundColor: '#00000000'
  });
  topRow.add(titleLbl);
  topRow.add(valLbl);
  container.add(topRow);
  container.add(sliderWidget);
  return { panel: container, valueLabel: valLbl };
}

function syncSelectLabels(selectWidget, optionsSpec) {
  var currentVal = selectWidget.getValue();
  var items = optionsSpec.map(function(opt) {
    return { label: TXT[LANG][opt.key], value: opt.value };
  });
  var nextVal = items.some(function(it) { return it.value === currentVal; })
    ? currentVal
    : items[0].value;
  selectWidget.setValue(null, false);
  selectWidget.items().reset(items);
  selectWidget.setValue(nextVal, false);
}

// -----------------------------------------------------------------------------
// 4. ROOT LAYOUT & MAP CONFIGURATION (1:1 THREE-PANE + MAP HUD)
// -----------------------------------------------------------------------------
var mainMap = ui.root.widgets().get(0);
ui.root.clear();
ui.root.setLayout(ui.Panel.Layout.flow('horizontal'));

var leftPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    width: '350px',
    padding: '12px',
    backgroundColor: THEME.canvasBg,
    border: '1px solid ' + THEME.border
  }
});

var rightPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    width: '330px',
    padding: '12px',
    backgroundColor: THEME.canvasBg,
    border: '1px solid ' + THEME.border
  }
});

ui.root.add(leftPanel);
ui.root.add(mainMap);
ui.root.add(rightPanel);

mainMap.style().set({ cursor: 'crosshair' });
mainMap.setOptions('HYBRID');
mainMap.setControlVisibility({
  layerList: true,
  mapTypeControl: true,
  drawingToolsControl: true,
  scaleControl: true
});
mainMap.setCenter(107.6, -6.9, 8);

var drawingTools = mainMap.drawingTools();
drawingTools.setLinked(false);
function resetDrawingLayer() {
  while (drawingTools.layers().length() > 0) {
    drawingTools.layers().remove(drawingTools.layers().get(0));
  }
  drawingTools.layers().add(ui.Map.GeometryLayer({
    geometries: [],
    name: 'AOI',
    color: THEME.accent
  }));
}
resetDrawingLayer();

// Floating Map Status Banner (Top-Left)
var statusLabel = ui.Label(TXT[LANG].statusReady, {
  fontSize: '11px',
  fontWeight: 'bold',
  color: THEME.textPrimary,
  margin: '0',
  padding: '4px 8px',
  backgroundColor: '#00000000'
});

var statusPanel = ui.Panel({
  widgets: [statusLabel],
  style: {
    position: 'top-left',
    padding: '2px 4px',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    border: '1px solid ' + THEME.borderStrong,
    borderRadius: '8px',
    shown: true
  }
});
mainMap.add(statusPanel);

function statusBox(msg, level) {
  statusLabel.setValue(String(msg));
  if (level === true || level === 'error') {
    statusPanel.style().set('backgroundColor', THEME.dangerBg);
    statusPanel.style().set('border', '1px solid ' + THEME.dangerBorder);
    statusLabel.style().set('color', THEME.dangerText);
  } else if (level === 'success') {
    statusPanel.style().set('backgroundColor', THEME.successBg);
    statusPanel.style().set('border', '1px solid ' + THEME.successBorder);
    statusLabel.style().set('color', THEME.successText);
  } else if (level === 'warn') {
    statusPanel.style().set('backgroundColor', THEME.warnBg);
    statusPanel.style().set('border', '1px solid ' + THEME.warnBorder);
    statusLabel.style().set('color', THEME.warnText);
  } else {
    statusPanel.style().set('backgroundColor', 'rgba(255, 255, 255, 0.96)');
    statusPanel.style().set('border', '1px solid ' + THEME.borderStrong);
    statusLabel.style().set('color', THEME.textPrimary);
  }
}

// Floating Map Toolbar (Top-Right: EN | ID | Hide Analytics)
var btnEN = ui.Button({
  label: 'EN',
  style: { margin: '0 2px', padding: '0', fontSize: '11px', fontWeight: 'bold', color: THEME.accentDark },
  onClick: function() { switchLang('EN'); }
});
var btnID = ui.Button({
  label: 'ID',
  style: { margin: '0 4px 0 2px', padding: '0', fontSize: '11px', fontWeight: 'normal', color: THEME.textSecondary },
  onClick: function() { switchLang('ID'); }
});
var btnToggleResults = ui.Button({
  label: TXT[LANG].btnToggleHide,
  style: { margin: '0 2px', padding: '0', fontSize: '11px', fontWeight: 'bold', color: THEME.textPrimary },
  onClick: function() {
    STATE.rightPanelShown = !STATE.rightPanelShown;
    rightPanel.style().set('shown', STATE.rightPanelShown);
    btnToggleResults.setLabel(STATE.rightPanelShown ? TXT[LANG].btnToggleHide : TXT[LANG].btnToggleShow);
  }
});

var mapToolbar = ui.Panel({
  widgets: [btnEN, btnID, btnToggleResults],
  layout: ui.Panel.Layout.flow('horizontal'),
  style: {
    position: 'top-right',
    padding: '4px 6px',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: '8px',
    border: '1px solid ' + THEME.borderStrong
  }
});
mainMap.add(mapToolbar);

// -----------------------------------------------------------------------------
// 5. LEFT PANEL — BRAND HEADER & STEP CARDS 1..5
// -----------------------------------------------------------------------------
var brandHeader = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.headerBg,
    borderRadius: '8px',
    padding: '13px 14px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});
brandHeader.add(lbl('appTitle', '14px', THEME.textInverse, true, '0 0 2px 0'));
brandHeader.add(lbl('appSub', '10.5px', '#D2D2D7', false, '0 0 6px 0'));

var authorRow = ui.Panel([
  lbl('authorPrefix', '10px', '#A1A1A6', false, '0 4px 0 0'),
  ui.Label(
    'Ridho Gustiawan',
    {
      fontSize: '10px',
      color: THEME.accentLink,
      fontWeight: 'bold',
      textDecoration: 'underline',
      margin: '0 8px 0 0',
      backgroundColor: '#00000000'
    },
    'https://rdhgstwn.vercel.app'
  ),
  ui.Label(
    'GitHub',
    {
      fontSize: '10px',
      color: '#D2D2D7',
      textDecoration: 'underline',
      margin: '0',
      backgroundColor: '#00000000'
    },
    'https://github.com/rdhgstwn/SpectraMap-Engine'
  )
], ui.Panel.Layout.flow('horizontal'), { margin: '0', backgroundColor: '#00000000' });
brandHeader.add(authorRow);
leftPanel.add(brandHeader);

// --- CARD 1: AREA OF INTEREST (AOI) ---
var cardAoi = makeCard(1, 'secAoi');
cardAoi.add(fieldLbl('lblAoiSrc'));

var AOI_MODE_OPTS = [
  { key: 'optGaul25', value: 'GAUL_2025' },
  { key: 'optGeoBnd', value: 'GEOBOUNDARIES' },
  { key: 'optGaul15', value: 'GAUL_2015' },
  { key: 'optAsset',  value: 'ASSET' }
];
var selAoiMode = selBox(
  AOI_MODE_OPTS.map(function(o) { return { label: TXT[LANG][o.key], value: o.value }; }),
  'GAUL_2025'
);
cardAoi.add(selAoiMode);

var ADMIN_LEVEL_OPTS = [
  { key: 'optLvl1', value: 'LEVEL1' },
  { key: 'optLvl2', value: 'LEVEL2' },
  { key: 'optLvl0', value: 'LEVEL0' }
];
var selAdminLevel = selBox(
  ADMIN_LEVEL_OPTS.map(function(o) { return { label: TXT[LANG][o.key], value: o.value }; }),
  'LEVEL2'
);
var inpAdminName = inp('phAdmin', 'Kota Bogor');
var btnSearchAdmin = btn('btnSearchAdmin', searchAndLoadAdminROI, 'primary');

var panelPublicAoi = ui.Panel({
  widgets: [
    fieldLbl('lblAdminLevel'),
    selAdminLevel,
    fieldLbl('lblAdminName'),
    inpAdminName,
    btnSearchAdmin
  ],
  layout: ui.Panel.Layout.flow('vertical'),
  style: { margin: '2px 0', padding: '0', backgroundColor: '#00000000' }
});

var inpRoiFolder = inp('phFolder', 'projects/ee-rdhgstwnn18/assets');
var btnScanAsset = btn('btnScanAsset', function() {
  fetchAssetsToDropdown(inpRoiFolder.getValue().trim(), selRoiAsset);
}, 'default', '70px');
var selRoiAsset = selBox([TXT[LANG].selEmpty], TXT[LANG].selEmpty);
var btnLoadAsset = btn('btnLoadAsset', loadSelectedAsset, 'primary');

var panelAssetAoi = ui.Panel({
  widgets: [
    fieldLbl('lblAssetFolder'),
    row2(inpRoiFolder, btnScanAsset),
    fieldLbl('lblAssetSelect'),
    selRoiAsset,
    btnLoadAsset
  ],
  layout: ui.Panel.Layout.flow('vertical'),
  style: { margin: '2px 0', padding: '0', backgroundColor: '#00000000', shown: false }
});

selAoiMode.onChange(function(val) {
  var isAsset = (val === 'ASSET');
  panelPublicAoi.style().set('shown', !isAsset);
  panelAssetAoi.style().set('shown', isAsset);
});

cardAoi.add(panelPublicAoi);
cardAoi.add(panelAssetAoi);
cardAoi.add(sep('8px 0 4px 0'));
cardAoi.add(fieldLbl('lblDraw'));
cardAoi.add(row2(btn('btnPoly', drawPolygon), btn('btnRect', drawRectangle)));
cardAoi.add(btn('btnClear', clearGeometry, 'danger'));
leftPanel.add(cardAoi);

// --- CARD 2: SENSOR & DATE RANGE ---
var cardSensor = makeCard(2, 'secSensor');
cardSensor.add(fieldLbl('lblSensor'));
var selSensor = selBox(SENSOR_ORDER, SENSOR_ORDER[0]);
cardSensor.add(selSensor);

var lblSensorInfo = ui.Label(SENSORS[SENSOR_ORDER[0]].noteEn, {
  fontSize: '10px',
  color: THEME.textMuted,
  backgroundColor: THEME.subtleBg,
  border: '1px solid ' + THEME.border,
  borderRadius: '5px',
  padding: '5px 7px',
  margin: '3px 0 2px 0',
  stretch: 'horizontal'
});
cardSensor.add(lblSensorInfo);

var inpStart = ui.Textbox({
  value: CFG.startDate,
  style: { stretch: 'horizontal', fontSize: '11px', color: THEME.textPrimary }
});
var inpEnd = ui.Textbox({
  value: CFG.endDate,
  style: { stretch: 'horizontal', fontSize: '11px', color: THEME.textPrimary }
});
cardSensor.add(fieldLbl('lblTime'));
cardSensor.add(row2(inpStart, inpEnd));

var cloudSlider = sldr(5, 100, CFG.cloudMax, 5);
var cloudRow = makeSliderRow('lblCloud', CFG.cloudMax + '%', cloudSlider);
cloudSlider.onChange(function(v) {
  CFG.cloudMax = Math.round(v);
  cloudRow.valueLabel.setValue(CFG.cloudMax + '%');
});
cardSensor.add(cloudRow.panel);

var chkMaskW = chk('chkMask', true);
var selMaskMethod = selBox(['Cloud Score+ (CS+)', 'SCL — ESA', 'QA60 — Bitmask'], 'Cloud Score+ (CS+)');
chkMaskW.onChange(function(v) { selMaskMethod.setDisabled(!v); });
cardSensor.add(chkMaskW);
cardSensor.add(fieldLbl('lblMaskMethod'));
cardSensor.add(selMaskMethod);
leftPanel.add(cardSensor);

// --- CARD 3: SPECTRAL INDEX CALCULATOR & EXECUTE ---
var cardCalc = makeCard(3, 'secCalc');
cardCalc.add(fieldLbl('lblIdxMode'));
var selCalcMode = selBox(
  ['1. Ready-Use Index', '2. Normalized Difference', '3. Raster Calculator'],
  '1. Ready-Use Index'
);
cardCalc.add(selCalcMode);

var idxKeys = Object.keys(INDICES_LOGIC);
var selIdx = selBox(idxKeys, idxKeys[0]);
var lblIdxDesc = ui.Label(INDICES_LOGIC[idxKeys[0]].label, {
  fontSize: '10px',
  color: THEME.textMuted,
  backgroundColor: THEME.subtleBg,
  border: '1px solid ' + THEME.border,
  borderRadius: '5px',
  padding: '4px 7px',
  margin: '3px 0 4px 0',
  stretch: 'horizontal'
});

var selND1 = selBox(['B8'], 'B8');
var selND2 = selBox(['B4'], 'B4');
var inpExpr = inp('lblExpr', '');

var numpadGrid = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: { backgroundColor: '#00000000', margin: '2px 0' }
});

var panelMode1 = ui.Panel([fieldLbl('lblSelIdx'), selIdx, lblIdxDesc], ui.Panel.Layout.flow('vertical'), { backgroundColor: '#00000000' });
var panelMode2 = ui.Panel([fieldLbl('lblFormula'), row2(selND1, selND2)], ui.Panel.Layout.flow('vertical'), { backgroundColor: '#00000000', shown: false });
var panelMode3 = ui.Panel([fieldLbl('lblExpr'), inpExpr, numpadGrid], ui.Panel.Layout.flow('vertical'), { backgroundColor: '#00000000', shown: false });

cardCalc.add(panelMode1);
cardCalc.add(panelMode2);
cardCalc.add(panelMode3);

cardCalc.add(fieldLbl('lblLayerName'));
var inpLayerName = inp('lblLayerName', 'NDVI_2024');
cardCalc.add(inpLayerName);
cardCalc.add(btn('btnRunRender', runAnalysis, 'primary'));
leftPanel.add(cardCalc);

// --- CARD 4: PALETTE & LIVE THRESHOLDING ---
var cardVis = makeCard(4, 'secVis');
var activePaletteLabel = lblD('Active Palette: RdYlGn', '10.5px', THEME.accentDark, true, '0 0 4px 0');
cardVis.add(activePaletteLabel);

var paletteContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    margin: '2px 0 4px 0',
    padding: '5px',
    backgroundColor: THEME.subtleBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '6px',
    height: '130px'
  }
});
cardVis.add(paletteContainer);

function buildPaletteUI() {
  paletteContainer.clear();
  Object.keys(PALETTES).forEach(function(key) {
    var pArr = PALETTES[key];
    var pPanel = ui.Panel({
      layout: ui.Panel.Layout.flow('horizontal'),
      style: { margin: '1px 0', stretch: 'horizontal', backgroundColor: '#00000000' }
    });
    var btnSelect = ui.Button({
      label: key,
      style: { margin: '0 6px 0 0', padding: '0', fontSize: '10px', width: '112px', color: THEME.textPrimary },
      onClick: function() {
        STATE.selectedPalette = key;
        activePaletteLabel.setValue((LANG === 'EN' ? 'Active Palette: ' : 'Palet Aktif: ') + key);
        updateMapVis();
      }
    });
    var thumb = ui.Thumbnail({
      image: ee.Image.pixelLonLat().select(0),
      params: { bbox: [0, 0, 1, 0.1], dimensions: '120x10', format: 'png', min: 0, max: 1, palette: pArr },
      style: { stretch: 'horizontal', maxHeight: '10px', margin: '5px 0', border: '1px solid ' + THEME.borderStrong }
    });
    pPanel.add(btnSelect);
    pPanel.add(thumb);
    paletteContainer.add(pPanel);
  });
}
buildPaletteUI();

var chkReverse = chk('chkReverse', false);
chkReverse.onChange(updateMapVis);
cardVis.add(chkReverse);
cardVis.add(sep('6px 0 4px 0'));

var chkEnableThresh = chk('chkEnableThresh', false);
cardVis.add(chkEnableThresh);

var threshContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    shown: false,
    backgroundColor: THEME.subtleBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '6px',
    padding: '7px 8px',
    margin: '4px 0 0 0'
  }
});
var selThreshMode = selBox(
  ['1 Criterion (Lower Bound)', '2 Criteria (Min & Max Range)'],
  '1 Criterion (Lower Bound)'
);
threshContainer.add(fieldLbl('lblThreshMode'));
threshContainer.add(selThreshMode);

var panThresh1 = ui.Panel({ layout: ui.Panel.Layout.flow('vertical'), style: { backgroundColor: '#00000000' } });
var lblThresh1 = lblD('Threshold >= -1.00', '10.5px', THEME.accentDark, true, '4px 0 0 0');
var sldrThresh = sldr(-1.0, 1.0, -1.0, 0.02);
panThresh1.add(lblThresh1);
panThresh1.add(sldrThresh);

var panThresh2 = ui.Panel({ layout: ui.Panel.Layout.flow('vertical'), style: { shown: false, backgroundColor: '#00000000' } });
var inpThreshMin = ui.Textbox({ placeholder: 'Min', value: '-1.0', style: { stretch: 'horizontal', margin: '2px 0', fontSize: '11px', color: THEME.textPrimary } });
var inpThreshMax = ui.Textbox({ placeholder: 'Max', value: '1.0', style: { stretch: 'horizontal', margin: '2px 0', fontSize: '11px', color: THEME.textPrimary } });
panThresh2.add(fieldLbl('lblRange'));
panThresh2.add(row2(inpThreshMin, inpThreshMax));
panThresh2.add(btn('btnApplyThresh', updateMapVis, 'primary'));

threshContainer.add(panThresh1);
threshContainer.add(panThresh2);
cardVis.add(threshContainer);

chkEnableThresh.onChange(function(v) {
  threshContainer.style().set('shown', v);
  updateMapVis();
});
selThreshMode.onChange(function(v) {
  panThresh1.style().set('shown', v.indexOf('1') === 0);
  panThresh2.style().set('shown', v.indexOf('2') === 0);
  updateMapVis();
});
sldrThresh.onChange(function(v) {
  lblThresh1.setValue('Threshold >= ' + v.toFixed(2));
  updateMapVis();
});
leftPanel.add(cardVis);

// --- CARD 5: EXPORT & DIRECT DOWNLOAD ---
var cardExport = makeCard(5, 'secExport');
cardExport.add(fieldLbl('lblDest'));
var selExportDest = selBox(['Google Drive', 'GEE Asset'], 'Google Drive');
cardExport.add(selExportDest);

var inpTaskName = ui.Textbox({ value: 'Task_NDVI_2024', style: { stretch: 'horizontal', fontSize: '11px', color: THEME.textPrimary } });
var inpFileName = ui.Textbox({ value: 'NDVI_2024', style: { stretch: 'horizontal', fontSize: '11px', color: THEME.textPrimary } });
cardExport.add(row2(
  ui.Panel([fieldLbl('lblTask'), inpTaskName], ui.Panel.Layout.flow('vertical'), { stretch: 'horizontal', backgroundColor: '#00000000' }),
  ui.Panel([fieldLbl('lblFile'), inpFileName], ui.Panel.Layout.flow('vertical'), { stretch: 'horizontal', backgroundColor: '#00000000' })
));

cardExport.add(fieldLbl('lblFolder'));
var inpExportFolder = ui.Textbox({ value: 'GEE_Exports', style: { stretch: 'horizontal', margin: '2px 0', fontSize: '11px', color: THEME.textPrimary } });
cardExport.add(inpExportFolder);

var selExportScale = selBox(['10', '20', '30', '100', '250', '500'], '10');
var selExportCRS = selBox(['EPSG:4326 (WGS 84)', 'EPSG:3857'], 'EPSG:4326 (WGS 84)');
cardExport.add(row2(
  ui.Panel([fieldLbl('lblScale'), selExportScale], ui.Panel.Layout.flow('vertical'), { stretch: 'horizontal', backgroundColor: '#00000000' }),
  ui.Panel([fieldLbl('lblCRS'), selExportCRS], ui.Panel.Layout.flow('vertical'), { stretch: 'horizontal', backgroundColor: '#00000000' })
));

cardExport.add(btn('btnExport', exportAndDownload, 'primary'));
cardExport.add(lbl('lblGuideExp', '10px', THEME.textMuted, false, '6px 0 0 0'));
var linkPanel = ui.Panel({ layout: ui.Panel.Layout.flow('vertical'), style: { backgroundColor: '#00000000', padding: '0', margin: '4px 0 0 0' } });
cardExport.add(linkPanel);
leftPanel.add(cardExport);

// -----------------------------------------------------------------------------
// 6. RIGHT PANEL — ANALYTICS HEADER, KPI CARD, GUIDE/CHARTS & LEGEND
// -----------------------------------------------------------------------------
var rightHeaderCard = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.cardBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '8px',
    padding: '11px 12px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});
rightHeaderCard.add(lbl('resTitle', '13px', THEME.textPrimary, true, '0 0 2px 0'));
rightHeaderCard.add(lbl('resSub', '10.5px', THEME.textMuted, false, '0'));
rightPanel.add(rightHeaderCard);

// KPI Summary Card
var kpiCard = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.cardBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '8px',
    padding: '10px 12px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});

function makeKpiTile(labelKey) {
  var tile = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: THEME.subtleBg,
      border: '1px solid ' + THEME.border,
      borderRadius: '6px',
      padding: '8px',
      stretch: 'horizontal'
    }
  });
  var title = lbl(labelKey, '9.5px', THEME.textMuted, true, '0 0 2px 0');
  var val = ui.Label('—', {
    fontSize: '14px',
    fontWeight: 'bold',
    color: THEME.textPrimary,
    margin: '0',
    backgroundColor: '#00000000'
  });
  tile.add(title);
  tile.add(val);
  return { panel: tile, valueLabel: val };
}

var kpiMean  = makeKpiTile('kpiMean');
var kpiRange = makeKpiTile('kpiRange');
kpiCard.add(row2(kpiMean.panel, kpiRange.panel));

var metaRow = ui.Panel({
  layout: ui.Panel.Layout.flow('horizontal'),
  style: { margin: '8px 0 0 0', backgroundColor: '#00000000' }
});
metaRow.add(lbl('kpiAreaLbl', '10px', THEME.textSecondary, true, '0 4px 0 0'));
var lblAreaVal = ui.Label('—', { fontSize: '10px', fontWeight: 'bold', color: THEME.accentDark, margin: '0 10px 0 0', backgroundColor: '#00000000' });
metaRow.add(lblAreaVal);
metaRow.add(lbl('kpiScenesLbl', '10px', THEME.textSecondary, true, '0 4px 0 0'));
var lblScenesVal = ui.Label('—', { fontSize: '10px', fontWeight: 'bold', color: THEME.textPrimary, margin: '0 10px 0 0', backgroundColor: '#00000000' });
metaRow.add(lblScenesVal);
metaRow.add(lbl('kpiScaleLbl', '10px', THEME.textSecondary, true, '0 4px 0 0'));
var lblScaleVal = ui.Label('—', { fontSize: '10px', fontWeight: 'bold', color: THEME.textPrimary, margin: '0', backgroundColor: '#00000000' });
metaRow.add(lblScaleVal);
kpiCard.add(metaRow);
rightPanel.add(kpiCard);

// Dynamic Analytics / Quick Start Card
var statCard = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.cardBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '8px',
    padding: '11px 12px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});
rightPanel.add(statCard);

function renderQuickStart() {
  statCard.clear();
  statCard.add(lblD(TXT[LANG].emptyTitle, '11.5px', THEME.textPrimary, true, '0 0 8px 0'));
  var steps = [TXT[LANG].step1, TXT[LANG].step2, TXT[LANG].step3, TXT[LANG].step4];
  steps.forEach(function(text, idx) {
    var numBadge = ui.Label(String(idx + 1), {
      fontSize: '9.5px',
      fontWeight: 'bold',
      color: THEME.accentDark,
      backgroundColor: THEME.accentPill,
      padding: '1px 6px',
      borderRadius: '10px',
      margin: '2px 8px 0 0'
    });
    var desc = ui.Label(text, {
      fontSize: '10.5px',
      color: THEME.textSecondary,
      width: '234px',
      margin: '1px 0 5px 0',
      backgroundColor: '#00000000'
    });
    statCard.add(ui.Panel([numBadge, desc], ui.Panel.Layout.flow('horizontal'), {
      margin: '0 0 2px 0',
      backgroundColor: '#00000000'
    }));
  });
}

// Gradient Legend Card
var legendCard = makeCard(null, 'secLegend');
var legendBody = ui.Panel({ layout: ui.Panel.Layout.flow('vertical'), style: { backgroundColor: '#00000000', margin: '0' } });
legendCard.add(legendBody);
legendCard.add(sep('8px 0 6px 0'));
legendCard.add(lbl('clickHint', '10px', THEME.textMuted, false, '0'));
rightPanel.add(legendCard);

function renderLegend(title, minVal, maxVal, paletteArr) {
  legendBody.clear();
  if (!paletteArr || paletteArr.length === 0) {
    legendBody.add(lblD(LANG === 'EN' ? 'Run analysis to generate legend.' : 'Jalankan analisis untuk menampilkan legenda.', '10.5px', THEME.textMuted, false, '0'));
    return;
  }
  legendBody.add(lblD(title, '11px', THEME.textPrimary, true, '0 0 4px 0'));
  legendBody.add(ui.Thumbnail({
    image: ee.Image.pixelLonLat().select(0),
    params: { bbox: [0, 0, 1, 0.1], dimensions: '280x14', format: 'png', min: 0, max: 1, palette: paletteArr },
    style: { stretch: 'horizontal', maxHeight: '14px', margin: '2px 0 4px 0', border: '1px solid ' + THEME.borderStrong }
  }));
  var ticks = [0, 0.25, 0.5, 0.75, 1].map(function(f) {
    return ui.Label((minVal + f * (maxVal - minVal)).toFixed(2), {
      fontSize: '9.5px',
      color: THEME.textSecondary,
      stretch: 'horizontal',
      textAlign: 'center',
      backgroundColor: '#00000000'
    });
  });
  legendBody.add(ui.Panel(ticks, ui.Panel.Layout.flow('horizontal'), { stretch: 'horizontal', margin: '0', backgroundColor: '#00000000' }));
}

// -----------------------------------------------------------------------------
// 7. AOI LOADERS & DRAWING HANDLERS
// -----------------------------------------------------------------------------
function clearOldResults() {
  if (STATE.rgbLayer) { mainMap.remove(STATE.rgbLayer); STATE.rgbLayer = null; }
  if (STATE.indexLayer) { mainMap.remove(STATE.indexLayer); STATE.indexLayer = null; }
  STATE.rawImage = null;
  STATE.composite = null;
  STATE.chartData = null;
  STATE.sceneCount = 0;
  kpiMean.valueLabel.setValue('—');
  kpiRange.valueLabel.setValue('—');
  lblAreaVal.setValue('—');
  lblScenesVal.setValue('—');
  lblScaleVal.setValue('—');
  linkPanel.clear();
  renderQuickStart();
  renderLegend('', 0, 1, []);
}

function applyRoiLayer(fc, title) {
  clearOldResults();
  resetDrawingLayer();
  if (STATE.roiLayer) { mainMap.remove(STATE.roiLayer); STATE.roiLayer = null; }
  STATE.roi = fc;
  STATE.roiLayer = mainMap.addLayer(
    fc.style({ color: '#DC2626', fillColor: '#DC262614', width: 2 }),
    {},
    title,
    true
  );
  mainMap.centerObject(fc);
}

function searchAndLoadAdminROI() {
  var query = inpAdminName.getValue();
  if (!query || query.trim() === '') {
    statusBox(LANG === 'EN' ? 'Enter a region name first.' : 'Masukkan nama wilayah terlebih dahulu.', 'warn');
    return;
  }
  query = query.trim();
  var src = selAoiMode.getValue() || 'GAUL_2025';
  var lvlKey = selAdminLevel.getValue();
  var assetPath = '';
  var filter = null;
  var srcLabel = '';

  if (src === 'GAUL_2025') {
    srcLabel = 'FAO GAUL 2025';
    var gNum = lvlKey === 'LEVEL2' ? '2' : (lvlKey === 'LEVEL0' ? '0' : '1');
    assetPath = 'FAO/GAUL/2025/level' + gNum;
    filter = ee.Filter.or(
      ee.Filter.stringContains('gaul' + gNum + '_name', query),
      ee.Filter.stringContains('GAUL' + gNum + '_NAME', query)
    );
  } else if (src === 'GEOBOUNDARIES') {
    srcLabel = 'geoBoundaries v6.0.0';
    var admTag = lvlKey === 'LEVEL2' ? 'ADM2' : (lvlKey === 'LEVEL0' ? 'ADM0' : 'ADM1');
    assetPath = 'WM/geoLab/geoBoundaries/600/' + admTag;
    filter = ee.Filter.stringContains('shapeName', query);
  } else {
    srcLabel = 'FAO GAUL 2015';
    var lNum = lvlKey === 'LEVEL2' ? '2' : (lvlKey === 'LEVEL0' ? '0' : '1');
    assetPath = 'FAO/GAUL/2015/level' + lNum;
    filter = ee.Filter.stringContains('ADM' + lNum + '_NAME', query);
  }

  statusBox((LANG === 'EN' ? 'Searching ' : 'Mencari ') + srcLabel + ': ' + query + '...', 'info');
  var filtered = ee.FeatureCollection(assetPath).filter(filter);
  filtered.size().evaluate(function(sz, err) {
    if (err || !sz || sz === 0) {
      statusBox(
        LANG === 'EN'
          ? 'Region "' + query + '" not found in ' + srcLabel + '.'
          : 'Wilayah "' + query + '" tidak ditemukan di ' + srcLabel + '.',
        'error'
      );
      return;
    }
    applyRoiLayer(filtered, 'AOI: ' + query + ' (' + srcLabel + ')');
    statusBox(
      (LANG === 'EN' ? 'AOI loaded: ' : 'AOI dimuat: ') + query + ' · ' + srcLabel + ' (' + sz + (LANG === 'EN' ? ' feature(s)).' : ' fitur).'),
      'success'
    );
  });
}

function fetchAssetsToDropdown(inputName, dropdownWidget) {
  if (!inputName) {
    statusBox(LANG === 'EN' ? 'Enter a GEE Asset folder path first.' : 'Masukkan path folder Aset GEE terlebih dahulu.', 'warn');
    return;
  }
  var loadTxt = LANG === 'EN' ? 'Scanning...' : 'Memindai...';
  dropdownWidget.items().reset([loadTxt]);
  dropdownWidget.setValue(loadTxt, false);

  var cleaned = inputName.replace(/\/+$/, '');
  var possiblePaths = [];
  if (cleaned.indexOf('/') > -1) {
    possiblePaths.push(cleaned);
    if (cleaned.indexOf('projects/') !== 0 && cleaned.indexOf('users/') !== 0) {
      var parts = cleaned.split('/');
      possiblePaths.push('projects/' + parts[0] + '/assets/' + parts.slice(1).join('/'));
      possiblePaths.push('users/' + cleaned);
    }
  } else {
    possiblePaths.push('projects/' + cleaned + '/assets');
    possiblePaths.push('users/' + cleaned);
  }

  function tryPath(idx) {
    if (idx >= possiblePaths.length) {
      statusBox(LANG === 'EN' ? 'No FeatureCollection assets found.' : 'Tidak ditemukan aset FeatureCollection.', 'error');
      dropdownWidget.items().reset([TXT[LANG].selEmpty]);
      dropdownWidget.setValue(TXT[LANG].selEmpty, false);
      return;
    }
    var currentPath = possiblePaths[idx];
    statusBox((LANG === 'EN' ? 'Scanning: ' : 'Memindai: ') + currentPath, 'info');
    ee.data.getList({ id: currentPath }, function(list, err) {
      if (err || !list) { tryPath(idx + 1); return; }
      var tables = [];
      list.forEach(function(asset) {
        var t = String(asset.type).toUpperCase();
        if (t === 'TABLE' || t === 'FEATURECOLLECTION' || t === 'FEATURE_COLLECTION') { tables.push(asset.id); }
      });
      if (tables.length === 0) { tryPath(idx + 1); }
      else {
        dropdownWidget.items().reset(tables);
        dropdownWidget.setValue(tables[0], false);
        statusBox((LANG === 'EN' ? 'Found ' : 'Ditemukan ') + tables.length + ' asset(s).', 'success');
      }
    });
  }
  tryPath(0);
}

function loadSelectedAsset() {
  var assetId = selRoiAsset.getValue();
  if (!assetId || assetId.indexOf('--') > -1 || assetId.indexOf('...') > -1) {
    statusBox(LANG === 'EN' ? 'Select a valid vector asset first.' : 'Pilih aset vektor yang valid terlebih dahulu.', 'warn');
    return;
  }
  statusBox(LANG === 'EN' ? 'Loading selected asset...' : 'Memuat aset terpilih...', 'info');
  try {
    var asset = ee.FeatureCollection(assetId);
    asset.size().evaluate(function(sz, err) {
      if (err || !sz) { statusBox(LANG === 'EN' ? 'Failed to load asset.' : 'Gagal memuat aset.', 'error'); return; }
      applyRoiLayer(asset, 'AOI Asset');
      statusBox((LANG === 'EN' ? 'Asset loaded (' : 'Aset dimuat (') + sz + (LANG === 'EN' ? ' feature(s)).' : ' fitur).'), 'success');
    });
  } catch (e) {
    statusBox(LANG === 'EN' ? 'Invalid asset ID.' : 'ID aset tidak valid.', 'error');
  }
}

function clearGeometry() {
  clearOldResults();
  STATE.roi = null;
  if (STATE.roiLayer) { mainMap.remove(STATE.roiLayer); STATE.roiLayer = null; }
  resetDrawingLayer();
  statusBox(LANG === 'EN' ? 'AOI cleared. Load or draw a new boundary.' : 'AOI dihapus. Muat atau gambar batas baru.', 'info');
}

function drawPolygon() {
  clearGeometry();
  drawingTools.setShape('polygon');
  drawingTools.draw();
  statusBox(LANG === 'EN' ? 'Drawing polygon — click vertices on map.' : 'Mode poligon — klik titik batas di peta.', 'warn');
}

function drawRectangle() {
  clearGeometry();
  drawingTools.setShape('rectangle');
  drawingTools.draw();
  statusBox(LANG === 'EN' ? 'Drawing rectangle — drag box on map.' : 'Mode kotak — tarik kotak area di peta.', 'warn');
}

drawingTools.onDraw(ui.util.debounce(function() {
  var layers = drawingTools.layers();
  if (layers.length() > 0 && layers.get(0).geometries().length() > 0) {
    var geom = layers.get(0).geometries().get(0);
    var fc = ee.FeatureCollection([ee.Feature(geom)]);
    layers.get(0).setShown(false);
    drawingTools.setShape(null);
    applyRoiLayer(fc, 'Custom AOI');
    statusBox(LANG === 'EN' ? 'Custom AOI ready — click Compute & Render Map.' : 'AOI siap — klik Hitung & Tampilkan Peta.', 'success');
  }
}, 400));

// -----------------------------------------------------------------------------
// 8. SPECTRAL INDEX FORMULA RESOLVER & SENSOR UI SYNC
// -----------------------------------------------------------------------------
function resolveAlias(alias, sData) {
  return sData.map[alias] || alias;
}

function resolveEquation(eq, sData) {
  var aliasOrder = ['SWIR2', 'SWIR1', 'NIR2', 'NIR', 'RE3', 'RE2', 'RE1', 'R', 'G', 'B'];
  aliasOrder.forEach(function(a) {
    eq = eq.replace(new RegExp('\\b' + a + '\\b', 'g'), resolveAlias(a, sData) || a);
  });
  return eq;
}

function getExprForIndex(idxKey) {
  var sData = SENSORS[selSensor.getValue()];
  return resolveEquation(INDICES_LOGIC[idxKey].eq, sData);
}

function getAvailableIndexKeys(sData) {
  var hasRedEdge = !!(sData && sData.map && sData.map.RE1 && sData.map.RE2);
  return idxKeys.filter(function(k) { return !INDICES_LOGIC[k].redEdge || hasRedEdge; });
}

function rebuildNumpad(availKeys) {
  numpadGrid.clear();
  var sData = SENSORS[selSensor.getValue()];
  var mathBtns = ['+', '-', '*', '/', '(', ')', '^', 'sqrt(', '**'];
  var ctrlBtns = ['DEL', 'CLR'];
  var keysToShow = availKeys || getAvailableIndexKeys(sData);

  var p1 = ui.Panel({
    layout: ui.Panel.Layout.flow('horizontal', { wrap: true }),
    style: { backgroundColor: '#00000000', margin: '2px 0' }
  });
  var p2 = ui.Panel({
    layout: ui.Panel.Layout.flow('horizontal', { wrap: true }),
    style: {
      backgroundColor: THEME.subtleBg,
      border: '1px solid ' + THEME.border,
      borderRadius: '5px',
      padding: '4px',
      margin: '2px 0',
      maxHeight: '115px'
    }
  });

  mathBtns.concat(sData.bands).concat(ctrlBtns).forEach(function(l) {
    var isCtrl = (l === 'DEL' || l === 'CLR');
    p1.add(ui.Button({
      label: l,
      style: {
        margin: '1px',
        padding: '0',
        fontSize: '10px',
        color: isCtrl ? THEME.dangerText : THEME.textPrimary,
        fontWeight: isCtrl ? 'bold' : 'normal'
      },
      onClick: function() {
        var v = inpExpr.getValue() || '';
        if (l === 'CLR') inpExpr.setValue('');
        else if (l === 'DEL') inpExpr.setValue(v.slice(0, -1));
        else inpExpr.setValue(v + l);
      }
    }));
  });

  keysToShow.forEach(function(idx) {
    p2.add(ui.Button({
      label: idx,
      style: { margin: '1px', padding: '0', fontSize: '9.5px', color: THEME.textPrimary },
      onClick: function() {
        var v = inpExpr.getValue() || '';
        var eq = getExprForIndex(idx);
        inpExpr.setValue(v + '(' + eq + ')');
      }
    }));
  });

  numpadGrid.add(p1);
  numpadGrid.add(fieldLbl('lblQuick'));
  numpadGrid.add(p2);
}

function updateSelectedIndexDetails() {
  var sData = SENSORS[selSensor.getValue()];
  var selKey = selIdx.getValue();
  if (selKey && INDICES_LOGIC[selKey]) {
    var logic = INDICES_LOGIC[selKey];
    lblIdxDesc.setValue(logic.label);
    var b1 = resolveAlias(logic.b1, sData);
    var b2 = resolveAlias(logic.b2, sData);
    if (sData.bands.indexOf(b1) > -1) selND1.setValue(b1, false);
    if (sData.bands.indexOf(b2) > -1) selND2.setValue(b2, false);
    inpExpr.setValue(getExprForIndex(selKey));
  }
}

function updateBandsAndFormulas() {
  var sData = SENSORS[selSensor.getValue()] || SENSORS[SENSOR_ORDER[0]];
  lblSensorInfo.setValue(LANG === 'EN' ? sData.noteEn : sData.noteId);
  cloudRow.panel.style().set('shown', sData.usesCloudSlider);

  // Auto-adjust date range if current dates fall outside the chosen sensor's archive
  var curYr = parseInt(String(inpStart.getValue()).slice(0, 4), 10);
  if (!isNaN(curYr)) {
    if (sData.scaleType === 'L57' && (curYr < 1984 || curYr > 2022)) {
      inpStart.setValue('2004-01-01');
      inpEnd.setValue('2004-12-31');
    } else if (sData.scaleType === 'S2' && curYr < 2017) {
      inpStart.setValue('2024-01-01');
      inpEnd.setValue('2024-12-31');
    } else if (sData.scaleType === 'L89' && curYr < sData.startYear) {
      inpStart.setValue('2024-01-01');
      inpEnd.setValue('2024-12-31');
    } else if (sData.scaleType === 'MODIS' && curYr < 2000) {
      inpStart.setValue('2024-01-01');
      inpEnd.setValue('2024-12-31');
    }
  }

  selExportScale.setValue(String(sData.scale), false);

  var c1 = selND1.getValue();
  var c2 = selND2.getValue();
  selND1.items().reset(sData.bands);
  selND2.items().reset(sData.bands);
  selND1.setValue(c1 && sData.bands.indexOf(c1) > -1 ? c1 : sData.bands[0], false);
  selND2.setValue(c2 && sData.bands.indexOf(c2) > -1 ? c2 : sData.bands[1], false);

  selMaskMethod.setValue(null, false);
  if (sData.scaleType === 'S2') {
    selMaskMethod.items().reset(['Cloud Score+ (CS+)', 'SCL — ESA', 'QA60 — Bitmask']);
    selMaskMethod.setValue('Cloud Score+ (CS+)', false);
  } else if (sData.scaleType === 'MODIS') {
    selMaskMethod.items().reset(['StateQA — MODIS 8-Day']);
    selMaskMethod.setValue('StateQA — MODIS 8-Day', false);
  } else {
    selMaskMethod.items().reset(['QA_PIXEL — Landsat C2']);
    selMaskMethod.setValue('QA_PIXEL — Landsat C2', false);
  }

  var availKeys = getAvailableIndexKeys(sData);
  var curIdx = selIdx.getValue();
  var nextIdx = (curIdx && availKeys.indexOf(curIdx) > -1) ? curIdx : availKeys[0];
  selIdx.setValue(null, false);
  selIdx.items().reset(availKeys);
  selIdx.setValue(nextIdx, false);

  rebuildNumpad(availKeys);
  updateSelectedIndexDetails();
}

function updateCalcUI() {
  var m = selCalcMode.getValue().charAt(0);
  panelMode1.style().set('shown', m === '1');
  panelMode2.style().set('shown', m === '2');
  panelMode3.style().set('shown', m === '3');
}

selSensor.onChange(function() {
  updateBandsAndFormulas();
  statusBox(LANG === 'EN' ? 'Sensor updated.' : 'Sensor diperbarui.', 'info');
});
selIdx.onChange(updateSelectedIndexDetails);
selCalcMode.onChange(updateCalcUI);

// -----------------------------------------------------------------------------
// 9. MULTI-SENSOR PREPROCESSING, ANALYSIS & LIVE VISUALIZATION
// -----------------------------------------------------------------------------
function maskS2_QA60(image) {
  var qa = image.select('QA60');
  return image.updateMask(qa.bitwiseAnd(1 << 10).eq(0).and(qa.bitwiseAnd(1 << 11).eq(0)));
}

function maskLandsatQA(image, hasCirrusBit) {
  var qa = image.select('QA_PIXEL');
  var mask = qa.bitwiseAnd(1 << 1).eq(0)
    .and(qa.bitwiseAnd(1 << 3).eq(0))
    .and(qa.bitwiseAnd(1 << 4).eq(0));
  if (hasCirrusBit) {
    mask = mask.and(qa.bitwiseAnd(1 << 2).eq(0));
  }
  return image.updateMask(mask);
}

function maskModisStateQA(image) {
  var qa = image.select('StateQA');
  var clear = qa.bitwiseAnd(3).eq(0);
  var noShadow = qa.bitwiseAnd(1 << 2).eq(0);
  return image.updateMask(clear.and(noShadow));
}

function buildCollections(sData, ds, de, roiGeom) {
  var endDateExcl = ee.Date(de).advance(1, 'day');
  var applyMask = chkMaskW.getValue();
  var maskType = selMaskMethod.getValue() || '';
  var rawCol = null;
  var preppedCol = null;

  if (sData.scaleType === 'S2') {
    rawCol = ee.ImageCollection(sData.cols[0])
      .filterDate(ds, endDateExcl)
      .filterBounds(roiGeom)
      .filter(ee.Filter.lt(sData.cloudProp, CFG.cloudMax));

    if (applyMask) {
      if (maskType.indexOf('Cloud Score+') > -1) {
        var csPlus = ee.ImageCollection('GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED')
          .filterDate(ds, endDateExcl)
          .filterBounds(roiGeom);
        preppedCol = rawCol.linkCollection(csPlus, ['cs_cdf']).map(function(img) {
          return img.updateMask(img.select('cs_cdf').gte(0.60))
            .select(sData.bands)
            .divide(10000)
            .copyProperties(img, ['system:time_start']);
        });
      } else if (maskType.indexOf('SCL') > -1) {
        preppedCol = rawCol.map(function(img) {
          var scl = img.select('SCL');
          var mask = scl.neq(3).and(scl.neq(7)).and(scl.neq(8)).and(scl.neq(9)).and(scl.neq(10)).and(scl.neq(11));
          return img.updateMask(mask).select(sData.bands).divide(10000).copyProperties(img, ['system:time_start']);
        });
      } else {
        preppedCol = rawCol.map(function(img) {
          return maskS2_QA60(img).select(sData.bands).divide(10000).copyProperties(img, ['system:time_start']);
        });
      }
    } else {
      preppedCol = rawCol.map(function(img) {
        return img.select(sData.bands).divide(10000).copyProperties(img, ['system:time_start']);
      });
    }
  } else if (sData.scaleType === 'MODIS') {
    rawCol = ee.ImageCollection(sData.cols[0])
      .filterDate(ds, endDateExcl)
      .filterBounds(roiGeom);

    preppedCol = rawCol.map(function(img) {
      var out = applyMask ? maskModisStateQA(img) : img;
      return out.select(sData.bands).multiply(0.0001).clamp(0, 1).copyProperties(img, ['system:time_start']);
    });
  } else {
    var hasCirrus = (sData.scaleType === 'L89');
    sData.cols.forEach(function(colId) {
      var c = ee.ImageCollection(colId)
        .filterDate(ds, endDateExcl)
        .filterBounds(roiGeom)
        .filter(ee.Filter.lt(sData.cloudProp, CFG.cloudMax));
      var p = c.map(function(img) {
        var out = applyMask ? maskLandsatQA(img, hasCirrus) : img;
        return out.select(sData.bands).multiply(0.0000275).add(-0.2).clamp(0, 1).copyProperties(img, ['system:time_start']);
      });
      rawCol = rawCol ? rawCol.merge(c) : c;
      preppedCol = preppedCol ? preppedCol.merge(p) : p;
    });
  }

  return { rawCol: rawCol, preppedCol: preppedCol };
}

function computeIndexLogic(img, sData) {
  var bMap = {};
  sData.bands.forEach(function(b) { bMap[b] = img.select(b); });
  var mode = selCalcMode.getValue().charAt(0);
  if (mode === '1') {
    var matchKey = selIdx.getValue();
    if (!matchKey || !INDICES_LOGIC[matchKey]) throw new Error('Index not found');
    if (INDICES_LOGIC[matchKey].redEdge && (!sData.map.RE1 || !sData.map.RE2)) {
      throw new Error('Red-Edge indices require Sentinel-2.');
    }
    var eq = resolveEquation(INDICES_LOGIC[matchKey].eq, sData).replace(/\^/g, '**');
    return img.expression(eq, bMap);
  } else if (mode === '2') {
    return img.normalizedDifference([selND1.getValue(), selND2.getValue()]);
  } else {
    var expr = (inpExpr.getValue() || '').replace(/\^/g, '**');
    if (!expr) throw new Error('Expression is empty');
    return img.expression(expr, bMap);
  }
}

function applyThresholdMask(img) {
  if (!chkEnableThresh.getValue()) return img;
  var tMode = selThreshMode.getValue();
  if (tMode.indexOf('1') === 0) {
    return img.updateMask(img.gte(sldrThresh.getValue()));
  }
  var out = img;
  var tMin = parseFloat(inpThreshMin.getValue());
  var tMax = parseFloat(inpThreshMax.getValue());
  if (!isNaN(tMin)) out = out.updateMask(img.gte(tMin));
  if (!isNaN(tMax)) out = out.updateMask(img.lte(tMax));
  return out;
}

function updateMapVis() {
  if (!STATE.rawImage) return;
  var pArr = PALETTES[STATE.selectedPalette].slice();
  if (chkReverse.getValue()) pArr.reverse();
  STATE.visParams = { min: STATE.autoMin, max: STATE.autoMax, palette: pArr };

  var finalDisp = applyThresholdMask(STATE.rawImage);
  var wasShown = STATE.indexLayer ? STATE.indexLayer.getShown() : true;
  if (STATE.indexLayer) { mainMap.remove(STATE.indexLayer); }
  STATE.indexLayer = mainMap.addLayer(finalDisp, STATE.visParams, STATE.layerName, wasShown);
  renderLegend(STATE.layerName, STATE.autoMin, STATE.autoMax, pArr);
}

function runAnalysis() {
  if (!STATE.roi) {
    statusBox(LANG === 'EN' ? 'Load or draw an AOI first.' : 'Muat atau gambar AOI terlebih dahulu.', 'warn');
    return;
  }
  var ds = inpStart.getValue();
  var de = inpEnd.getValue();
  if (!ds || !de) {
    statusBox(LANG === 'EN' ? 'Enter valid start and end dates.' : 'Masukkan tanggal mulai dan akhir yang valid.', 'warn');
    return;
  }

  clearOldResults();
  STATE.sData = SENSORS[selSensor.getValue()] || SENSORS[SENSOR_ORDER[0]];
  var sData = STATE.sData;

  var mode = selCalcMode.getValue().charAt(0);
  var baseName = 'Index';
  if (mode === '1') {
    baseName = (selIdx.getValue() || 'Index').replace(/[^a-zA-Z0-9_]/g, '');
  } else if (mode === '2') {
    baseName = 'ND_' + selND1.getValue() + '_' + selND2.getValue();
  } else {
    baseName = 'CustomIdx';
  }
  var yrStart = String(ds).substring(0, 4);
  var yrEnd = String(de).substring(0, 4);
  var yrStr = (yrStart === yrEnd) ? yrStart : (yrStart + '_' + yrEnd);
  var autoName = baseName + '_' + yrStr;

  inpLayerName.setValue(autoName);
  inpFileName.setValue(autoName);
  inpTaskName.setValue('Task_' + autoName);
  STATE.layerName = autoName;

  statusBox((LANG === 'EN' ? 'Loading ' : 'Memuat ') + sData.shortName + ' (' + sData.scale + 'm)...', 'info');

  var roiGeom = STATE.roi.geometry();
  var bundle = buildCollections(sData, ds, de, roiGeom);

  bundle.rawCol.size().evaluate(function(count, err) {
    if (err || !count || count === 0) {
      statusBox(
        LANG === 'EN'
          ? 'No ' + sData.shortName + ' scenes found for ' + ds + ' to ' + de + '.'
          : 'Tidak ada citra ' + sData.shortName + ' untuk ' + ds + ' s.d. ' + de + '.',
        'error'
      );
      return;
    }

    STATE.sceneCount = count;
    lblScenesVal.setValue(String(count));
    lblScaleVal.setValue(sData.scale + 'm');

    STATE.composite = bundle.preppedCol.median().clip(roiGeom);
    try {
      STATE.rawImage = computeIndexLogic(STATE.composite, sData).rename(STATE.layerName);
    } catch (e) {
      statusBox('Error: ' + e, 'error');
      return;
    }

    statusBox((LANG === 'EN' ? 'Composite ready (' : 'Komposit siap (') + count + (LANG === 'EN' ? ' images). Computing stats...' : ' citra). Menghitung statistik...'), 'info');

    var statsReducer = ee.Reducer.mean().combine({ reducer2: ee.Reducer.minMax(), sharedInputs: true });
    STATE.rawImage.reduceRegion({
      reducer: statsReducer,
      geometry: roiGeom,
      scale: sData.statsScale,
      bestEffort: true,
      maxPixels: 1e10,
      tileScale: 8
    }).evaluate(function(stats, sErr) {
      if (sErr || !stats || stats[STATE.layerName + '_min'] === null || stats[STATE.layerName + '_min'] === undefined) {
        statusBox(LANG === 'EN' ? 'Statistics failed (try raising cloud cover or changing dates).' : 'Statistik gagal (coba naikkan batas awan atau ubah tanggal).', 'error');
        return;
      }
      STATE.autoMin = Number(stats[STATE.layerName + '_min']);
      STATE.autoMax = Number(stats[STATE.layerName + '_max']);
      STATE.meanVal = Number(stats[STATE.layerName + '_mean']);
      if (STATE.autoMin === STATE.autoMax) STATE.autoMax = STATE.autoMin + 0.1;

      kpiMean.valueLabel.setValue(STATE.meanVal.toFixed(3));
      kpiRange.valueLabel.setValue(STATE.autoMin.toFixed(2) + ' / ' + STATE.autoMax.toFixed(2));

      var pArr = PALETTES[STATE.selectedPalette].slice();
      if (chkReverse.getValue()) pArr.reverse();
      STATE.visParams = { min: STATE.autoMin, max: STATE.autoMax, palette: pArr };

      STATE.rgbLayer = mainMap.addLayer(
        STATE.composite.select(sData.trueColor),
        { min: 0.0, max: 0.28, gamma: 1.35 },
        sData.shortName + ' True Color (RGB)',
        false
      );
      STATE.indexLayer = mainMap.addLayer(
        applyThresholdMask(STATE.rawImage),
        STATE.visParams,
        STATE.layerName,
        true
      );
      renderLegend(STATE.layerName, STATE.autoMin, STATE.autoMax, pArr);

      if (!STATE.rightPanelShown) {
        STATE.rightPanelShown = true;
        rightPanel.style().set('shown', true);
        btnToggleResults.setLabel(TXT[LANG].btnToggleHide);
      }

      calculateAreaAndChart();
    });
  });
}

function calculateAreaAndChart() {
  if (!STATE.rawImage || !STATE.roi || !STATE.sData) return;

  statCard.clear();
  statCard.add(lblD(
    LANG === 'EN' ? 'Computing 5-bin area distribution...' : 'Menghitung distribusi luas 5 rentang...',
    '11px', THEME.textMuted, false, '0'
  ));
  lblAreaVal.setValue('...');

  var finalImg = applyThresholdMask(STATE.rawImage);
  var min = STATE.autoMin;
  var max = STATE.autoMax;
  var step = (max - min) / 5;
  if (step === 0) step = 0.1;
  var b1 = min + step;
  var b2 = min + 2 * step;
  var b3 = min + 3 * step;
  var b4 = min + 4 * step;

  var classified = ee.Image(1)
    .where(finalImg.gte(b1).and(finalImg.lt(b2)), 2)
    .where(finalImg.gte(b2).and(finalImg.lt(b3)), 3)
    .where(finalImg.gte(b3).and(finalImg.lt(b4)), 4)
    .where(finalImg.gte(b4), 5)
    .updateMask(finalImg.mask())
    .rename('bin');

  var areaImg = ee.Image.pixelArea().addBands(classified);
  areaImg.reduceRegion({
    reducer: ee.Reducer.sum().group({ groupField: 1, groupName: 'bin' }),
    geometry: STATE.roi.geometry(),
    scale: STATE.sData.scale,
    maxPixels: 1e13,
    tileScale: 8,
    bestEffort: true
  }).evaluate(function(res, err) {
    if (err || !res || !res.groups) {
      STATE.chartData = null;
      statCard.clear();
      statCard.add(lblD(
        LANG === 'EN' ? 'Area breakdown timed out (try a smaller AOI or MODIS 500m).' : 'Kalkulasi luas timeout (coba AOI lebih kecil atau MODIS 500m).',
        '11px', THEME.dangerText, true, '0'
      ));
      statusBox(LANG === 'EN' ? 'Index rendered (area chart timed out).' : 'Indeks tampil (grafik luas timeout).', 'warn');
      return;
    }
    STATE.chartData = res.groups;
    drawCharts();
    statusBox(
      STATE.layerName + ' · ' + STATE.sData.shortName + ' (' + STATE.sceneCount + (LANG === 'EN' ? ' images) ready.' : ' citra) siap.'),
      'success'
    );
  });
}

function drawCharts() {
  if (!STATE.chartData) return;
  statCard.clear();
  statCard.add(lblD(TXT[LANG].secBins, '11.5px', THEME.textPrimary, true, '0 0 6px 0'));

  var min = STATE.autoMin;
  var max = STATE.autoMax;
  var step = (max - min) / 5;
  if (step === 0) step = 0.1;

  var pArr = STATE.visParams.palette;
  var getBinColor = function(binIdx) {
    return '#' + pArr[Math.floor(((binIdx - 1) / 4) * (pArr.length - 1))];
  };

  var areaDict = {};
  var totalArea = 0;
  STATE.chartData.forEach(function(g) {
    var ha = g.sum / 10000;
    areaDict[g.bin] = ha;
    totalArea += ha;
  });

  lblAreaVal.setValue(totalArea >= 1000 ? (totalArea / 1000).toFixed(1) + 'k Ha' : totalArea.toFixed(1) + ' Ha');

  var dt = {
    cols: [
      { id: 'range', label: TXT[LANG].hAxisRange, type: 'string' },
      { id: 'area',  label: TXT[LANG].vAxisHa,    type: 'number' },
      { id: 'style', role: 'style',               type: 'string' }
    ],
    rows: []
  };
  var pieColors = [];

  for (var i = 1; i <= 5; i++) {
    var areaHa = areaDict[i] || 0;
    if (areaHa <= 0) continue;
    var pct = totalArea > 0 ? (areaHa / totalArea) * 100 : 0;
    var rangeStart = (min + (i - 1) * step).toFixed(2);
    var rangeEnd = (i === 5 ? max.toFixed(2) : (min + i * step).toFixed(2));
    var rangeStr = rangeStart + ' – ' + rangeEnd;
    var color = getBinColor(i);

    dt.rows.push({ c: [{ v: rangeStr }, { v: Number(areaHa.toFixed(2)) }, { v: color }] });
    pieColors.push(color);

    var swatch = ui.Label('', {
      backgroundColor: color,
      width: '10px',
      height: '10px',
      borderRadius: '2px',
      margin: '4px 8px 0 0',
      padding: '0',
      border: '1px solid rgba(0, 0, 0, 0.14)'
    });
    var rLbl = lblD(rangeStr, '10.5px', THEME.textPrimary, false, '1px 0');
    rLbl.style().set('width', '88px');
    var vLbl = ui.Label(areaHa.toFixed(1) + ' Ha (' + pct.toFixed(1) + '%)', {
      fontSize: '10.5px',
      fontWeight: 'bold',
      color: THEME.textPrimary,
      stretch: 'horizontal',
      textAlign: 'right',
      margin: '1px 0',
      backgroundColor: '#00000000'
    });
    statCard.add(ui.Panel([swatch, rLbl, vLbl], ui.Panel.Layout.flow('horizontal'), {
      stretch: 'horizontal',
      margin: '2px 0',
      backgroundColor: '#00000000'
    }));
  }

  if (totalArea > 0) {
    statCard.add(sep('8px 0'));
    statCard.add(lblD(TXT[LANG].secCharts, '11.5px', THEME.textPrimary, true, '0 0 6px 0'));

    var barChart = ui.Chart(dt, 'ColumnChart', {
      title: TXT[LANG].chartBarTitle,
      titleTextStyle: { color: THEME.textPrimary, fontSize: 11, bold: true },
      legend: { position: 'none' },
      vAxis: {
        title: TXT[LANG].vAxisHa,
        textStyle: { color: THEME.textSecondary, fontSize: 10 },
        titleTextStyle: { color: THEME.textSecondary, fontSize: 10 },
        gridlines: { color: THEME.border }
      },
      hAxis: { textStyle: { color: THEME.textSecondary, fontSize: 9.5 } },
      backgroundColor: THEME.cardBg,
      chartArea: { backgroundColor: THEME.cardBg, width: '76%', height: '66%' }
    });
    barChart.style().set({
      stretch: 'horizontal',
      height: '190px',
      margin: '0 0 8px 0',
      border: '1px solid ' + THEME.border,
      borderRadius: '6px'
    });

    var pieChart = ui.Chart(dt, 'PieChart', {
      title: TXT[LANG].chartPieTitle,
      titleTextStyle: { color: THEME.textPrimary, fontSize: 11, bold: true },
      pieHole: 0.42,
      colors: pieColors,
      backgroundColor: THEME.cardBg,
      legend: { textStyle: { color: THEME.textPrimary, fontSize: 10 } },
      pieSliceTextStyle: { color: THEME.cardBg, fontSize: 10 },
      chartArea: { width: '90%', height: '74%' }
    });
    pieChart.style().set({
      stretch: 'horizontal',
      height: '190px',
      margin: '0',
      border: '1px solid ' + THEME.border,
      borderRadius: '6px'
    });

    statCard.add(barChart);
    statCard.add(pieChart);
  }
}

// -----------------------------------------------------------------------------
// 10. CLICK-TO-INSPECT PIXEL INDEX VALUE
// -----------------------------------------------------------------------------
mainMap.onClick(function(coords) {
  if (!STATE.rawImage || !STATE.sData) return;
  var pt = ee.Geometry.Point([coords.lon, coords.lat]);
  statusBox(LANG === 'EN' ? 'Sampling pixel value...' : 'Membaca nilai piksel...', 'info');
  STATE.rawImage.reduceRegion({
    reducer: ee.Reducer.first(),
    geometry: pt,
    scale: STATE.sData.scale
  }).evaluate(function(res, err) {
    if (err || !res || res[STATE.layerName] === null || res[STATE.layerName] === undefined) {
      statusBox(LANG === 'EN' ? 'No index value at clicked point.' : 'Tidak ada nilai indeks pada titik klik.', 'warn');
      return;
    }
    var val = Number(res[STATE.layerName]).toFixed(4);
    statusBox(
      coords.lat.toFixed(4) + ', ' + coords.lon.toFixed(4) + '  |  ' + STATE.layerName + ': ' + val,
      'success'
    );
  });
});

// -----------------------------------------------------------------------------
// 11. EXPORT TASKS & DIRECT GEOTIFF DOWNLOAD LINK
// -----------------------------------------------------------------------------
function exportAndDownload() {
  if (!STATE.rawImage || !STATE.roi) {
    statusBox(LANG === 'EN' ? 'Compute an index map before exporting.' : 'Hitung peta indeks sebelum ekspor.', 'warn');
    return;
  }
  statusBox(LANG === 'EN' ? 'Preparing export task & download link...' : 'Menyiapkan antrean ekspor & tautan unduh...', 'info');

  var taskName = (inpTaskName.getValue() || 'Task_Index').replace(/\s+/g, '_');
  var fileName = (inpFileName.getValue() || 'Spectral_Index').replace(/\s+/g, '_');
  var folder = inpExportFolder.getValue() || 'GEE_Exports';
  var scale = parseInt(selExportScale.getValue(), 10) || (STATE.sData ? STATE.sData.scale : 30);
  var crs = (selExportCRS.getValue() || 'EPSG:4326').split(' ')[0];
  var dest = selExportDest.getValue();
  var roiGeom = STATE.roi.geometry();

  var taskQueued = false;
  try {
    if (typeof Export !== 'undefined' && Export.image) {
      if (dest === 'Google Drive') {
        Export.image.toDrive({
          image: STATE.rawImage,
          description: taskName,
          folder: folder,
          fileNamePrefix: fileName,
          region: roiGeom,
          scale: scale,
          crs: crs,
          maxPixels: 1e13,
          fileFormat: 'GeoTIFF'
        });
      } else {
        var assetPath = folder.replace(/\/$/, '') + '/' + taskName;
        Export.image.toAsset({
          image: STATE.rawImage,
          description: taskName,
          assetId: assetPath,
          region: roiGeom,
          scale: scale,
          crs: crs,
          maxPixels: 1e13
        });
      }
      taskQueued = true;
    }
  } catch (e) {
    taskQueued = false;
  }

  STATE.rawImage.getDownloadURL({
    name: fileName,
    bands: [STATE.layerName],
    region: roiGeom,
    scale: scale,
    crs: crs,
    format: 'GEO_TIFF'
  }, function(url, err) {
    if (err) {
      var errPrefix = taskQueued
        ? (LANG === 'EN' ? 'Task queued; direct link skipped (>32 MB): ' : 'Task terkirim; tautan langsung dilewati (>32 MB): ')
        : (LANG === 'EN' ? 'Direct link failed (AOI may exceed ~32 MB): ' : 'Tautan langsung gagal (AOI melebihi ~32 MB): ');
      statusBox(errPrefix + err, taskQueued ? 'warn' : 'error');
    } else {
      statusBox(
        taskQueued
          ? (LANG === 'EN' ? 'Task queued & direct GeoTIFF link ready.' : 'Task terkirim & tautan GeoTIFF siap.')
          : (LANG === 'EN' ? 'Direct GeoTIFF link ready.' : 'Tautan unduh GeoTIFF siap.'),
        'success'
      );
      linkPanel.clear();
      linkPanel.add(ui.Label({
        value: LANG === 'EN' ? 'Download GeoTIFF (' + scale + 'm)' : 'Unduh GeoTIFF (' + scale + 'm)',
        targetUrl: url,
        style: {
          color: THEME.accentDark,
          fontWeight: 'bold',
          textDecoration: 'underline',
          margin: '4px 0',
          fontSize: '11.5px',
          backgroundColor: '#00000000'
        }
      }));
    }
  });
}

// -----------------------------------------------------------------------------
// 12. LANGUAGE SWITCHER & INITIALIZATION
// -----------------------------------------------------------------------------
function switchLang(nextLang) {
  LANG = nextLang;
  btnEN.style().set('fontWeight', nextLang === 'EN' ? 'bold' : 'normal');
  btnEN.style().set('color', nextLang === 'EN' ? THEME.accentDark : THEME.textSecondary);
  btnID.style().set('fontWeight', nextLang === 'ID' ? 'bold' : 'normal');
  btnID.style().set('color', nextLang === 'ID' ? THEME.accentDark : THEME.textSecondary);
  btnToggleResults.setLabel(STATE.rightPanelShown ? TXT[LANG].btnToggleHide : TXT[LANG].btnToggleShow);

  langElems.forEach(function(e) {
    var text = TXT[LANG][e.id];
    if (!text) return;
    if (e.type === 'label') { e.w.setValue(text); }
    else if (e.type === 'button' || e.type === 'checkbox') { e.w.setLabel(text); }
    else if (e.type === 'textbox') { e.w.setPlaceholder(text); }
  });

  syncSelectLabels(selAoiMode, AOI_MODE_OPTS);
  syncSelectLabels(selAdminLevel, ADMIN_LEVEL_OPTS);

  var curSensor = SENSORS[selSensor.getValue()] || SENSORS[SENSOR_ORDER[0]];
  lblSensorInfo.setValue(LANG === 'EN' ? curSensor.noteEn : curSensor.noteId);
  activePaletteLabel.setValue((LANG === 'EN' ? 'Active Palette: ' : 'Palet Aktif: ') + STATE.selectedPalette);

  if (selRoiAsset.items().get(0) === TXT.EN.selEmpty || selRoiAsset.items().get(0) === TXT.ID.selEmpty) {
    selRoiAsset.items().reset([TXT[LANG].selEmpty]);
    selRoiAsset.setValue(TXT[LANG].selEmpty, false);
  }

  if (STATE.rawImage) {
    var pArr = PALETTES[STATE.selectedPalette].slice();
    if (chkReverse.getValue()) pArr.reverse();
    renderLegend(STATE.layerName, STATE.autoMin, STATE.autoMax, pArr);
    if (STATE.chartData) { drawCharts(); }
  } else {
    renderQuickStart();
    renderLegend('', 0, 1, []);
  }

  if (!STATE.roi && !STATE.rawImage) {
    statusBox(TXT[LANG].statusReady, 'info');
  }
}

updateBandsAndFormulas();
updateCalcUI();
switchLang('EN');
