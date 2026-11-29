---
project: AI Models
title: AI Models Catalog Corrects Its Download Inventory
summary: A catalog refresh corrected old download statuses and added a repeatable way to compare its entries with stored files.
---
My model catalog was telling me that completed downloads were still waiting. I updated it to match the files recorded on my storage and added a way to make the comparison again. The point is simple: a list of models is only useful if its status is believable.

On November 16, the [project record](https://github.com/itrimble/aimodels-site/pull/3) says 16 listed builds had been marked waiting or in progress even though their downloads were complete. It also corrected one model's on-disk size and updated the backup status for the 39 models cataloged on my Macs. A new script can inventory the storage, rebuild the catalog and show the changes; it does not publish them or run on a schedule by itself.

The [previous day’s catalog update](/aimodels-site/2026-11-15/) introduced the Mac inventory. Those counts describe the recorded inventory on that day. I have not repeated the storage scan or verified every file for this entry, and a downloaded file is not proof that a model runs or that its license permits every use.
