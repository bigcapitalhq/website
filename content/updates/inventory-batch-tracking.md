---
title: 'Inventory batch tracking'
description: "Track batch numbers and expiry dates in Bigcapital, find stock that expires soon, and allocate items from several batches to one invoice."
date: '2026-11-14'
---

When you have three batches of the same product on the shelf, which one should you sell first? Turn on **Batch Tracking** in **Preferences → Features** and record the batch number, manufacturing date, and expiry date as stock arrives. The **Batch Details Report** flags batches that expire soon and shows how much of each batch you have left.

![Batch Details Report showing three batches of House Espresso, including six packs in a batch marked Expiring Soon](/images/updates/inventory-batch-tracking/inventory-batch-tracking.png)

## Fill one order from several batches

Say a customer orders 24 packs of House Espresso. The batch that expires first has just six left. On the invoice, open **Allocate batches** and take those six from batch ESP-097 and the other 18 from ESP-118. You can trace the sale back to both batches while keeping all 24 packs on one invoice line.

![An invoice for 24 packs of House Espresso with six allocated from ESP-097 and 18 from ESP-118](/images/updates/inventory-batch-tracking/invoice-batch-allocation.png)

*If you self-host Bigcapital, Batch Tracking requires an Enterprise license.*

[Release notes for v0.25.46](https://github.com/bigcapitalhq/bigcapital/releases/tag/v0.25.46)
