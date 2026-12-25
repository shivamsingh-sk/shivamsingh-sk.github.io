---
title: "A Comprehensive Analysis of Flood Susceptibility Modelling by Integrating GIS, Remote Sensing and Machine Learning: A Case Study of the 2024 Flood in Kathmandu Valley"
description: Oral presentation at RTSTI 2025
---

**Presented by:** Shivam Kumar Singh, Department of Civil Engineering, Cosmos College of Management and Technology, Pokhara University, Lalitpur, Nepal

**Supervised by:** Pawan Kumar Bhattarai, Department of Civil Engineering, Pulchowk Campus, Institute of Engineering, Tribhuvan University, Lalitpur, Nepal

*4th Conference on Recent Trends in Science, Technology and Innovation, March 19–21, 2025*

![Presenting at the conference](/images/conferences/presenting.jpg)

## Context of the study

- Floods are a global issue and among the most destructive natural disasters, causing significant loss of life and financial losses every year (Seydi et al., 2022).
- Nepal, a Himalayan country, has faced severe floods many times (NDRMA, 2021). Its unique geography, fragile geology, challenging terrain and concentrated monsoons make it highly vulnerable to catastrophic floods (Maharjan et al., 2024; DWIDP, 2013).
- In Kathmandu Valley, fluvial flooding due to intense rainfall and rapid encroachment along the Bagmati River and its tributaries is most common (Danegulu et al., 2024).
- In 2024, excessive floods and heavy rainfall caused 224 deaths across Nepal, with 24 people unaccounted for and 158 injured (NDRRMA, 2024).
- On September 28–29, 2024 the valley recorded about 322.2 mm of rainfall in 24 hours, the highest in 54 years (Gopal Sharma, 2024). The resulting flooding (Uprety, 2024) caused 56 deaths in the valley alone.

A robust flood susceptibility model is therefore a crucial step in disaster risk assessment and sustainable development.

## Problem statement

Flood susceptibility mapping (FSM) approaches fall into two categories: traditional and machine learning (Seydi et al., 2022).

| Traditional method | Limitation |
| --- | --- |
| Qualitative | Relies on expert knowledge to weight factors (Swain et al., 2020; Vojtek and Vojteková, 2019) |
| Physical hydrological | Needs high-quality input data (Riazi et al., 2023); calibration and accuracy are limitations (Ongdas et al., 2020) |
| Statistical | Linear form struggles to represent the nonlinear nature of floods (Bhattarai et al., 2024) |

Machine learning has addressed several of these limitations and shown improved performance (Duwal et al., 2023; Hitouri et al., 2024). This study used Random Forest (RF), XGBoost, Artificial Neural Network (ANN) and Dagging.

## Objectives

1. Prepare and compare FSMs using ML algorithms and identify flood-prone regions in Kathmandu Valley.
2. Quantify the area under four susceptibility levels: very high, high, medium and low.
3. Support land-use planning and empower local communities by identifying flood-prone areas, and inform national authorities and policy makers.

## Study area

![Study area location map](/images/conferences/study-area.jpg)

The valley comprises Kathmandu, Bhaktapur and Lalitpur districts (27°32′13″–27°49′10″ N, 85°11′31″–85°31′38″ E). Major rivers are the Bagmati, Bishnumati, Dhobi Khola, Hanumante, Manahara, Tukucha, Balkhu and Nakkhu Khola.

## Methodological framework

1. **Flood inventory:** field observations and Sentinel-1 SAR (flood = 1, non-flood = 0).
2. **Conditioning factors:** normalised to 0–1 and screened using correlation and Information Gain Ratio (IGR).
3. **Model training:** RF, XGBoost, ANN and Dagging (70% training, 30% validation).
4. **Outputs:** susceptibility maps and area under each class.

## Results and discussion

### Feature selection

![Correlation of conditioning factors](/images/conferences/screening-correlation.jpg)

![Information Gain Ratio of conditioning factors](/images/conferences/screening-igr.jpg)

A correlation of 0.8 and an IGR of 0 were taken as thresholds. Elevation, LULC, NDVI and distance from road were major factors, a pattern similar to Nguyen et al. (2023).

### Model validation

![Training ROC curves](/images/conferences/roc.jpg)

All models performed very well (AUC > 0.9), with Dagging performing best.

| Model | F1-score | Recall | AUC-ROC |
| --- | --- | --- | --- |
| RF | 0.8783 | 0.8557 | 0.9693 |
| XGBoost | 0.8211 | 0.8041 | 0.9233 |
| ANN | 0.8318 | 0.8193 | 0.9233 |
| Dagging | 0.9648 | 0.9897 | 0.9885 |

### Flood susceptibility maps

![Susceptibility maps of the four models](/images/conferences/susceptibility.jpg)

![Flood points and river network over the DEM](/images/conferences/susceptibility-overlay.jpg)

Areas with a dense river network and recorded flood points show high susceptibility, especially in the central part of the valley.

### Area under each class

<div class="grid2">
<img src="/images/conferences/area-a.jpg" alt="Area shares, RF">
<img src="/images/conferences/area-b.jpg" alt="Area shares, XGBoost">
<img src="/images/conferences/area-c.jpg" alt="Area shares, ANN">
<img src="/images/conferences/area-d.jpg" alt="Area shares, Dagging">
</div>

About 78–82% of the valley has medium to low susceptibility (81.6% in the best-performing Dagging model), consistent with about 80% reported by Chaudhary et al. (2024).

## Limitations

- Ensemble models are time-consuming, complex and more expensive to implement (Ren et al., 2024; Saikh and Mondal, 2023; Pham et al., 2020).
- Obtaining high-quality radar data from SAR imagery remains challenging, especially for detecting flooding in complex urban areas (Rane et al., 2024; Hitouri et al., 2024; Halder et al., 2024).
- There is no standard criterion for selecting flood susceptibility models. Future studies should integrate in situ and remote sensing techniques to identify flood drivers correctly.

## Conclusion

- Combining open-source remote sensing data with machine learning is beneficial for preparing FSMs in Kathmandu Valley.
- Low-lying, high-rainfall areas near rivers in the central part of the valley are highly vulnerable.
- About 7–10% of the area, mostly in the central plain, is very highly susceptible and needs urgent mitigation and collaborative action.
- The maps can help authorities and policy makers develop early warning systems.
