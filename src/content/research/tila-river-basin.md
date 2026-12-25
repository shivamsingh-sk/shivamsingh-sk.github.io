---
title: "Unveiling the Dynamics of Flood Hazard under Changing Climate and Land Use: A Hybrid Approach in Tila River Basin, Nepal"
date: 2026-01-01
timeline: "2026 · Ongoing"
venue: "Tila River Basin, Nepal"
description: "Ongoing study of how future climate and land-use change may affect flood hazard in a Himalayan river basin."
permalink: tila-river-basin
image: /images/research/tila-cover.jpg
order: 4
---

*This study is ongoing. The results shown here are preliminary.*

## Study in short

<div class="split">
<figure><img src="/images/research/tila-study-area.jpg" alt="Tila River Basin with hydrological and meteorological stations." loading="lazy"><figcaption>Tila River Basin with hydrological and meteorological stations.</figcaption></figure>
<div><p>Changing land use and climate are fundamentally altering the natural landscape and hydrological cycle, increasing the risk of flooding, especially in Himalayan river basins (HRB). Detecting the response of such hydrological events to future climate and land-use change has therefore become more important than ever for sustainable development.</p></div>
</div>

## Methodology

The workflow combines GCM shortlisting, bias correction, formation of a multi-model ensemble (MME) and land use / land cover (LULC) projection, applied to simulate flood dynamics.

### Climate change assessment

This study analyses 13 bias-corrected and downscaled GCMs from the CMIP6 database for Nepal (Mishra et al., 2020) under two scenarios, SSP245 and SSP585.

### GCM shortlisting

<div class="split">
<figure><img src="/images/research/tila-gcm.jpg" alt="GCM importance ranking based on SHAP values." loading="lazy"><figcaption>GCM importance ranking based on SHAP values.</figcaption></figure>
<div><p>An XGBoost regression model with explainable SHapley Additive exPlanations (SHAP) is used to evaluate and prioritise the reliability of the GCMs.</p></div>
</div>

### Bias correction

Among the available bias correction techniques, quantile mapping (QM) has emerged as a prominent and effective method in HRBs. Since the basin is at high altitude, QM was used to correct the raw GCM data.

### Multi-model ensemble

An MME combines the outputs of different GCMs into a single model, improving reliability and accuracy. The simple arithmetic mean was used here.

### Future land-use change

A Multi-Layer Perceptron Neural Network and Cellular Automata (MLPNN-CA) model in QGIS is used to simulate future LULC. Historical LULC data of 2001, 2011 and 2022, with elevation, slope, aspect, distance from road and distance from river as inputs, are used to predict LULC for 2050 and 2080.

## Preliminary results

<div class="split">
<figure><img src="/images/research/tila-rainfall.jpg" alt="Spatio-temporal trend in mean annual rainfall." loading="lazy"><figcaption>Spatio-temporal trend in mean annual rainfall.</figcaption></figure>
<div><p>Mean annual rainfall shows an increasing trend at all five stations under both SSP245 and SSP585 in the near future (NF) and far future (FF).</p></div>
</div>
<div class="split">
<figure><img src="/images/research/tila-discharge.jpg" alt="Annual average discharge under historical and future scenarios." loading="lazy"><figcaption>Annual average discharge under historical and future scenarios.</figcaption></figure>
<div><p>The average annual discharge at Serighat station shows an overall increasing pattern in both the historical and future periods.</p></div>
</div>

## Interim conclusion

The projected increases in rainfall and discharge suggest that flood hazard assessment based only on past conditions may underestimate future risk in the basin. The next step is to combine these climate projections with the future LULC scenarios in flood simulations, and to examine the uncertainty across GCMs and scenarios.
