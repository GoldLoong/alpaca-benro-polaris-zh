# Alpaca Benro Polaris 简体中文改版

这是 [ogecko/alpaca-benro-polaris](https://github.com/ogecko/alpaca-benro-polaris) 2.2.0 的简体中文改版。驱动不修改百诺 Polaris 固件，用自己的指向、跟踪和导星，把云台接到 Stellarium、NINA、PHD2、CCDciel 等 ASCOM Alpaca 软件。

本仓库相对上游增加的是：

- Pilot 界面语言由 `driver/config.toml` 的 `language = 'zh-CN'` 切换，文案在 `driver/locales/zh-CN.json`
- `config.toml` 的中文注释
- 中文深空星表 `pilot/public/catalog_top25_lg_zh.json`

`driver/locales/zh-CN.json` 可以当作语言包模板：复制该文件，保留英文原文作为键、只改写译文，再用 BCP 47 语言代码命名（例如 `ja.json`），并把 `config.toml` 里的 `language` 设成同一个代码，即可加上自己的界面语言。文件中没有对应译文的条目会回退显示英文。

文档、许可证和版权仍是上游的。Copyright (c) 2024, 2025 oGecko Solutions。许可证正文为 MIT，文件开头写明面向其 Kickstarter 支持者分发。这不是百诺官方软件。

---

<p align="center">
  <img alt="The Alpaca logo and a Benro Polaris against the Carina Nebula" src="docs/images/abp-hero.jpg" width="100%">
</p>

<p align="center">
  <strong>
    An open-source ASCOM Alpaca driver that turns the
    Benro Polaris into a capable astrophotography mount
  </strong>
</p>

<p align="center">
  <a href="https://github.com/ogecko/alpaca-benro-polaris/actions/workflows/docs.yml"><img
    src="https://github.com/ogecko/alpaca-benro-polaris/actions/workflows/docs.yml/badge.svg"
    alt="Documentation"
  /></a>
  <a href="https://github.com/ogecko/alpaca-benro-polaris/releases"><img
    src="https://img.shields.io/github/v/release/ogecko/alpaca-benro-polaris?label=Release"
    alt="Latest release"
  /></a>
  <a href="https://ascom-standards.org/"><img
    src="https://img.shields.io/badge/ASCOM-Alpaca-blue"
    alt="ASCOM Alpaca"
  /></a>
  <a href="https://www.python.org/"><img
    src="https://img.shields.io/badge/Python-3.13%2B-blue?logo=python&logoColor=white"
    alt="Python 3.13+"
  /></a>
  <a href="https://discord.gg/GVTwNmpBpE"><img
    src="https://img.shields.io/discord/1290107966313201695?logo=discord&logoColor=white&label=Discord&color=5865F2&cacheSeconds=3600"
    alt="Discord"
  /></a>
  <a href="https://github.com/ogecko/alpaca-benro-polaris/stargazers"><img
    src="https://img.shields.io/github/stars/ogecko/alpaca-benro-polaris?label=Stars"
    alt="GitHub stars"
  /></a>
</p>

<p align="center">
  <a href="https://ogecko.github.io/alpaca-benro-polaris/"><strong>Documentation</strong></a>
  &middot;
  <a href="https://www.kickstarter.com/projects/jdmorriso/alpaca-benro-polaris-driver-v20?ref=7xf94o"><strong>Kickstarter</strong></a>
  &middot;
  <a href="https://www.youtube.com/@jdm5001/featured"><strong>Videos</strong></a>
  &middot;
  <a href="https://buymeacoffee.com/DavidMorrison"><strong>Buy Me a Coffee</strong></a>
</p>

<p align="center">
The Alpaca Driver replaces the Benro app as the controller for the Benro Polaris Astro Edition, without modifying its firmware. Its own pointing model, tracking and guiding algorithms improve accuracy and minimise drift, and unlock features such as Multi-Point Alignment, plate solving, sync and pulse guiding, orbital tracking and precision panoramas. It integrates with Stellarium, NINA, PHD2, CCDciel and other ASCOM Alpaca applications.
</p>

<p align="center">
Together, they turn the Polaris from a simple panorama platform into a capable deep-sky astrophotography mount, with accurate tracking, guided long exposures and advanced imaging workflows.
</p>

<p align="center">
  <img alt="Images captured with a Benro Polaris and the Alpaca Driver" src="docs/images/abp-gallery.jpg" width="100%">
</p>

<p align="center">
  <em>
    Visit the documentation at
    <a href="https://ogecko.github.io/alpaca-benro-polaris/">ogecko.github.io/alpaca-benro-polaris</a>.
  </em>
</p>

## Getting the Driver

The driver is distributed to backers of the [Kickstarter project](https://www.kickstarter.com/projects/jdmorriso/alpaca-benro-polaris-driver-v20?ref=7xf94o). See the [LICENSE](./LICENSE) for terms, then follow [Getting Started](https://ogecko.github.io/alpaca-benro-polaris/v2.2/getting-started/) to install and connect it.
