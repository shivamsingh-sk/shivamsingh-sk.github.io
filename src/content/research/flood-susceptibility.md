---
title: "Integrating Physical Modelling and Machine Learning for Flood Susceptibility Mapping in Kathmandu Valley"
date: 2026-01-01
timeline: "2026"
venue: "Kathmandu Valley, Nepal"
description: "A hybrid framework that couples physics-based hydrological-hydrodynamic modelling with a Random Forest algorithm to map flood susceptibility."
permalink: flood-susceptibility
image: /images/research/flood-cover.jpg
order: 1
---

## Study in short

<div class="split">
<figure><img src="/images/research/flood-study-area.jpg" alt="Location map of the Kathmandu Valley." loading="lazy"><figcaption>Location map of the Kathmandu Valley.</figcaption></figure>
<div><p>Flooding in Kathmandu Valley (KV) has become more frequent and intense in recent years, driven by climate and land-cover changes. Machine learning (ML) models have become popular for flood analysis. However, the observed flood inventories from historical records and satellite imagery used in existing studies are sparse and insufficient to develop accurate ML models.</p><p>This study develops a hybrid framework that combines a physics-based coupled hydrological-hydrodynamic (H&amp;H) model with a Random Forest (RF) algorithm for flood susceptibility mapping (FSM) in the KV.</p></div>
</div>

## Methodology

<div class="split">
<figure><img src="/images/research/flood-method.jpg" alt="Flow chart of the methodology." loading="lazy"><figcaption>Flow chart of the methodology.</figcaption></figure>
<div><p>The workflow combines hydro-meteorological observations, geospatial data, H&amp;H modelling and an RF model for FSM.</p><p>H&amp;H modelling was performed separately to analyse the September 2024 flood in the KV. The RF model was trained with binary labels (flooded / non-flooded) from an inventory generated from the HEC-RAS flood extent, together with flood conditioning factors, to produce the flood susceptibility map.</p></div>
</div>
<div class="split">
<figure><img src="/images/research/flood-factors.jpg" alt="Flood conditioning factors." loading="lazy"><figcaption>Flood conditioning factors.</figcaption></figure>
<div><p>Twelve flood conditioning factors were selected based on the literature and data availability: elevation, slope, aspect, curvature, topographic wetness index (TWI), distance from river, river density, distance from road, stream power index (SPI), rainfall, normalized difference vegetation index (NDVI) and land use / land cover (LULC).</p></div>
</div>

## Results

### Multicollinearity analysis

<div class="split">
<figure><img src="/images/research/flood-vif.jpg" alt="VIF and tolerance of the conditioning factors." loading="lazy"><figcaption>VIF and tolerance of the conditioning factors.</figcaption></figure>
<div><p>To avoid collinearity among independent variables and to preserve model stability, a multicollinearity test was performed using the Variance Inflation Factor (VIF) and Tolerance (TOL).</p></div>
</div>

### Model performance

<div class="split">
<figure><img src="/images/research/flood-roc.jpg" alt="ROC curves: a) training and b) testing datasets." loading="lazy"><figcaption>ROC curves: a) training and b) testing datasets.</figcaption></figure>
<div><p>The RF model achieved an AUC of 0.98 for the training dataset and 0.97 for the testing dataset.</p></div>
</div>

### Flood inundation

<div class="split">
<figure><img src="/images/research/flood-inundation.jpg" alt="Simulated flood inundation map from HEC-RAS." loading="lazy"><figcaption>Simulated flood inundation map from HEC-RAS.</figcaption></figure>
<div><p>The inundation area extended along the main river channel and expanded into the relatively flat downstream floodplain. Flood depths exceeded 10 m in downstream areas, with the highest inundation near the Nakkhu-Bagmati confluence.</p></div>
</div>

### Flood susceptibility

<div class="split">
<figure><img src="/images/research/flood-susceptibility.jpg" alt="Spatial flood susceptibility map." loading="lazy"><figcaption>Spatial flood susceptibility map.</figcaption></figure>
<div><p>Of the total valley area, 7%, 10%, 11.8%, 15% and 56.2% fall under very high, high, medium, low and very low susceptibility respectively. Highly susceptible areas are generally distributed along the main river channel and floodplains in the central and downstream parts of the KV.</p></div>
</div>

## Conclusion

Coupling physical modelling with machine learning offers a practical way to map flood susceptibility where observed flood inventories are sparse. About 17% of the valley falls in the high and very high classes, concentrated along river corridors, which points to where mitigation and land-use control should be prioritised. Because the training labels come from simulated flood extent, the high AUC shows how well the RF model reproduces that simulation; independent flood observations would further test its reliability.
