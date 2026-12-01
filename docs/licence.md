---
title: Developer licence | AANCER Developers
description: Ask for a free AANCER developer licence: every feature, 3 users, 90 days, renewed free of charge, for the developer edition on your own machine.
---

## Developer licence

The developer licence is free. It unlocks every feature for 3 users for 90 days and is renewed free of charge. It runs on the developer edition only, and every screen shows a "not for production" banner.

## Before you ask

1. Install the developer edition: `bash install.sh --dev` (Kubernetes: `bash setup.sh --dev`). See [Developer edition](/developers#developer-edition).
2. Open the licence page of your installation and copy its **fingerprint**. The licence is issued for that installation.

## After you receive it

1. Activate the licence on the licence page.
2. Give the automation runner the same licence: `AANCER_DEV_LICENSE` in `.env` on Docker, `--set devLicense=...` on Kubernetes.

For a production licence or a free EVAL of the full platform, use the [contact page](https://aancer.ai/contact) instead.

## Request form
