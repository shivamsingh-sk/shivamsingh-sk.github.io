---
title: "Spatial Modelling of Landslides by Integrating Geospatial Intelligence and Machine Learning Classifiers in West Rukum District, Nepal"
date: 2026-01-01
timeline: "2026"
venue: "West Rukum District, Karnali Province, Nepal"
description: "Landslide susceptibility mapping with RF, SVM, XGBoost, ANN and an ensemble model."
permalink: landslide-west-rukum
image: /images/research/landslide-cover.jpg
order: 3
---

## Study in short

<div class="split">
<figure><img src="/images/research/landslide-study-area.jpg" alt="Location of West Rukum with historical landslide points and river network." loading="lazy"><figcaption>Location of West Rukum with historical landslide points and river network.</figcaption></figure>
<div><p>Landslides are among the most frequent natural hazards in mountainous regions and cause substantial socio-economic loss. A landslide susceptibility map (LSM) identifies areas prone to landslides and is a critical first step in managing landslide risk.</p><p>This study develops a landslide susceptibility model for West Rukum (WR) district using four machine learning (ML) models, Random Forest (RF), Support Vector Machine (SVM), Extreme Gradient Boosting (XGBoost) and Artificial Neural Network (ANN), together with an ensemble technique.</p></div>
</div>

## Methodology

<div class="split">
<figure><img src="/images/research/landslide-method.jpg" alt="Flow chart of the detailed methodology." loading="lazy"><figcaption>Flow chart of the detailed methodology.</figcaption></figure>
<div><p>The workflow consists of analysing geospatial data, finalising the landslide inventory and training ML models for susceptibility mapping.</p><p>Landslide points were obtained from the Department of Mines and Geology (DMG), Government of Nepal. Because an equal number of absence points is essential to train the model, 650 absence points were generated using the buffer-controlled sampling method.</p></div>
</div>
<div class="split">
<figure><img src="/images/research/landslide-factors.jpg" alt="Landslide conditioning factors." loading="lazy"><figcaption>Landslide conditioning factors.</figcaption></figure>
<div><p>A diverse set of topographical, geological, morphological, hydrological, anthropogenic and environmental factors that control landslides was selected based on the literature and data availability.</p></div>
</div>

## Results

### Multicollinearity and feature importance

<div class="split">
<figure><img src="/images/research/landslide-vif.jpg" alt="VIF and TOL metrics." loading="lazy"><figcaption>VIF and TOL metrics.</figcaption></figure>
<div><p>To ensure the reliability and interpretability of the trained models and to avoid potential correlation among factors, the variance inflation factor (VIF) and tolerance (TOL) test was performed.</p></div>
</div>
<div class="split">
<figure><img src="/images/research/landslide-importance.jpg" alt="Feature importance of the conditioning factors across ML models." loading="lazy"><figcaption>Feature importance of the conditioning factors across ML models.</figcaption></figure>
<div><p>Topographic and anthropogenic factors were important across all models. NDVI was the most significant factor, followed by slope. LULC, elevation, rainfall, distance to road and distance to river showed moderate importance, while geology, TWI, aspect and curvature had considerably low influence.</p></div>
</div>

### Model evaluation and validation

<div class="split">
<figure><img src="/images/research/landslide-roc.jpg" alt="ROC curves of the ML models for the training and testing datasets." loading="lazy"><figcaption>ROC curves of the ML models for the training and testing datasets.</figcaption></figure>
<div><p>The area under the ROC curve (AUC) was used as the benchmark. The ensemble model achieved AUC values of 0.927 for the training dataset and 0.911 for the testing dataset.</p></div>
</div>

### Susceptibility maps

<div class="split">
<figure><img src="/images/research/landslide-models.jpg" alt="Susceptibility maps from the individual ML models." loading="lazy"><figcaption>Susceptibility maps from the individual ML models.</figcaption></figure>
<div><p>In the ANN, RF, SVM and XGBoost models, 9.6%, 4.7%, 7.7% and 5.1% of the total area respectively falls under very high susceptibility.</p></div>
</div>
<div class="split">
<figure><img src="/images/research/landslide-ensemble.jpg" alt="Ensemble susceptibility map and area distribution by class." loading="lazy"><img src="/images/research/landslide-distribution.jpg" alt="Ensemble susceptibility map and area distribution by class." loading="lazy"><figcaption>Ensemble susceptibility map and area distribution by class.</figcaption></figure>
<div><p>For the ensemble model, 6.09% of the area lies under very high susceptibility, followed by 10.63%, 13.17%, 28.34% and 41.77% under high, medium, low and very low susceptibility.</p></div>
</div>

## Conclusion

Four ML classifiers (RF, SVM, ANN and XGBoost) and an ensemble model were used to assess landslide susceptibility in West Rukum with a balanced landslide inventory and 12 conditioning factors. The results highlight the role of heterogeneous terrain combined with vegetation cover and human activity in disturbing slope stability. The ensemble model performed consistently well, and about 17% of the district falls in the high and very high classes, a useful starting point for field verification, road planning and land-use decisions.
