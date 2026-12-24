<div align="center">

<img src="assets/img/logo-bsr.png" width="96" alt="蓝天队务" />

# 蓝天队务 · BSR Team OS

**把队务交给系统，把时间还给救援。**

面向公益救援队的微信小程序队务系统——宣传招新、队员核验、训练考勤、晋级成长、捐赠公示，一套配齐。

**公益 · 开源 · 免费部署**

[![官网](https://img.shields.io/badge/官网-在线浏览-F26B1D?style=flat-square)](https://iorchid.github.io/bsr-os/)
[![公益](https://img.shields.io/badge/公益-不收部署费与服务费-F26B1D?style=flat-square)](#-申请开通)
[![免费部署](https://img.shields.io/badge/公益救援队-免费部署-0B2F5B?style=flat-square)](#-申请开通)
[![License](https://img.shields.io/badge/License-MIT-1E5FB4?style=flat-square)](LICENSE)
[![Pages](https://img.shields.io/github/actions/workflow/status/iOrchid/bsr-os/pages.yml?branch=main&label=Pages&style=flat-square)](https://github.com/iOrchid/bsr-os/actions/workflows/pages.yml)
[![Stars](https://img.shields.io/github/stars/iOrchid/bsr-os?style=flat-square&color=1E5FB4)](https://github.com/iOrchid/bsr-os/stargazers)
[![Visitors](https://visitor-badge.laobi.icu/badge?page_id=iOrchid.bsr-os&left_text=访问量)](https://github.com/iOrchid/bsr-os)

![微信小程序](https://img.shields.io/badge/微信小程序-07C160?style=flat-square&logo=wechat&logoColor=white)
![CloudBase](https://img.shields.io/badge/微信云开发-0052D9?style=flat-square&logo=tencentqq&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![Vue](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

[在线官网](https://iorchid.github.io/bsr-os/) · [核心能力](#-核心能力) · [界面预览](#-界面预览) · [两种形态](#-两种形态) · [申请开通](#-申请开通) · [免责声明](#-免责声明)

</div>

---

## ✦ 为什么做这个

救援队的骨干大多是兼职志愿者。招新靠转发、训练靠群接龙、考勤靠表格、晋级靠记忆、捐赠公示靠手工排版——事情不难，但琐碎、易漏、难传承。

蓝天队务把这些日常收进一个微信小程序：**队员打开即用，队部一目了然，换届也不丢数据。**

## ✦ 核心能力

| 对外 · 宣传与公信 | 队员 · 每天都在用 | 队部 · 管得清楚 |
| --- | --- | --- |
| **品牌宣传** 首页横幅、队伍介绍、出队纪实 | **队员核验** 电子队员证、编号与档位，扫码即认 | **训练发布** 名额、地点、装备要求一次写清 |
| **招新拉新** 队规确认、报名、审核进度全流程 | **训练日历** 月视图看全队安排，一键报名 | **作训态势** 出勤率、服务时长、到岗实时看板 |
| **捐赠公示** 善款物资逐笔登记、按月公开 | **考勤打卡** 签到签退，服务时长自动累计 | **装备台账** 入库、借还、到期预警 |
| **蓝天表情包** 队伍专属表情，聊天也能传播 | **晋级成长** 新人 → 志愿者 → 预备 → 正式 | **分工权限** 队长、秘书、教官、队员各司其职 |

## ✦ 界面预览

**小程序**

<p align="center">
  <img src="assets/screenshots/miniapp/01-home.jpg" width="24%" alt="首页" />
  <img src="assets/screenshots/miniapp/02-join.jpg" width="24%" alt="加入我们" />
  <img src="assets/screenshots/miniapp/04-verify.jpg" width="24%" alt="队员核验" />
  <img src="assets/screenshots/miniapp/05-calendar.jpg" width="24%" alt="训练日历" />
</p>
<p align="center">
  <img src="assets/screenshots/miniapp/06-about.jpg" width="24%" alt="关于队伍" />
  <img src="assets/screenshots/miniapp/07-donation.jpg" width="24%" alt="捐赠公示" />
  <img src="assets/screenshots/miniapp/08-news.jpg" width="24%" alt="队务资讯" />
  <img src="assets/screenshots/miniapp/09-me.jpg" width="24%" alt="队员中心" />
</p>
<p align="center">
  <img src="assets/screenshots/miniapp/10-stickers.jpg" width="24%" alt="蓝天表情包" />
</p>

**管理后台**

<p align="center">
  <img src="assets/screenshots/admin/admin-dashboard.jpg" width="49%" alt="工作台" />
  <img src="assets/screenshots/admin/admin-members.jpg" width="49%" alt="队员名册" />
  <img src="assets/screenshots/admin/admin-situation.jpg" width="49%" alt="作训态势" />
  <img src="assets/screenshots/admin/admin-bigscreen.jpg" width="49%" alt="态势大屏" />
  <img src="assets/screenshots/admin/admin-gear.jpg" width="49%" alt="装备台账" />
  <img src="assets/screenshots/admin/admin-news.jpg" width="49%" alt="资讯管理" />
</p>

> 截图中的队伍名称、队员与数据均为演示内容。

## ✦ 两种形态

| | 轻量版 | 完整版 |
| --- | --- | --- |
| 适合 | 单支队伍，几十到上百人 | 规模较大或下设多支分队的组织 |
| 管理方式 | 队长、秘书在小程序内直接管理 | 小程序 + 网页管理后台双端联动 |
| 能力 | 宣传、招新、核验、训练、考勤、晋级、公示 | 轻量版全部能力 + 名册治理、审核、态势、装备、月报、多级权限 |
| 运维 | 无需服务器，志愿者即可自运营 | 独立部署，多队数据互相隔离 |

## ✦ 申请开通

**公益救援队免费部署，不收部署费与服务费。** 我们负责部署、品牌配置（队名、队徽、口号、求助电话）与名册导入，并提供使用培训。微信小程序认证、云资源等第三方平台费用，按平台规定由队伍以自有主体承担。

- 📝 在线申请：[官网申请表](https://iorchid.github.io/bsr-os/#apply)
- 📱 小程序内：设置 › 队伍开通与合作

## ✦ 免责声明

> 🆘 **本系统不是紧急求助渠道。** 遇险或发现他人遇险，请立即拨打 **110 / 119 / 120**，或联系当地救援队求助电话。

1. **自行部署，不持有任何数据**：本项目供各蓝天救援队及公益救援组织自行部署使用，系统与数据均运行在各队伍自有的小程序主体、云环境或服务器中。本项目方不持有、不存储、不接触任何队伍及队员数据，数据管理与个人信息保护合规由各使用队伍自行负责。
2. **非官方项目与标识说明**：本项目为独立开发的公益开源队务工具，与蓝天救援官方组织及各地救援队无隶属、代理或授权关系。「蓝天救援 / Blue Sky Rescue / BSR」相关名称与标识归其权利人所有，不在开源协议授权范围内。
3. **纯公益，不募捐、不代收款**：本项目不以任何救援队或公益组织名义募集、代收善款或物资，不收取部署费与服务费。「捐赠公示」功能仅供各队公示其自有账目，资金往来由各队依法自行负责。
4. **不作为紧急救援依据**：本系统仅用于队伍日常行政、训练与考勤管理，不能替代 110、119、120 或现场救援指挥，不对任何救援行动及其结果承担责任。
5. **演示截图与素材声明**：截图中的队伍名称、人员、编号、金额与资讯均为演示内容，部分地名已做打码处理。演示素材与图片权利归原作者所有，如权利人要求删除请随时联系。
6. **开源按现状提供 · 第三方费用**：本项目免费开源、按现状提供，不作任何明示或默示担保，详见 [LICENSE](LICENSE)。微信小程序认证、云资源、域名等第三方平台费用，按平台规定由各队伍以自有主体承担。

---

<div align="center">
<sub>守护生命，救在身边 · BSR Team OS · <a href="LICENSE">MIT License</a></sub>
</div>
