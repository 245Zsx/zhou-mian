(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var SITE_URL = "https://245zsx.github.io/zhou-mian/";
  var CONTACT = {
    phone: "13729375070",
    email: "2452330030@qq.com",
    site: SITE_URL,
    systemUser: "admin",
    systemPass: "admin123"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }

  var videos = [
    {
      id: "uav-track",
      title: "无人机轨道实时检测",
      desc: "无人机视角下的轨道扣件实时检测，逐帧标注轨道扣件位置。",
      tags: ["无人机", "轨道巡检", "实时检测"],
      duration: "00:12",
      w: 960,
      h: 544,
      featured: true
    },
    {
      id: "uav-track-2",
      title: "无人机轨道实时检测 2",
      desc: "无人机巡检画面的另一种增强显示效果，实时标出轨道区域与结构走向。",
      tags: ["无人机", "轨道巡检"],
      duration: "00:12",
      w: 960,
      h: 540
    },
    {
      id: "qwen-vl",
      title: "Qwen-VL 实时交互检测",
      desc: "通过 Qwen-VL 对摄像头画面进行实时理解与交互问答。",
      tags: ["Qwen-VL", "多模态", "实时交互"],
      duration: "00:06",
      w: 960,
      h: 540
    },
    {
      id: "rk3588",
      title: "RK3588 实时检测",
      desc: "基于 RK3588 开发板的实时视觉检测演示。",
      tags: ["RK3588", "端侧部署"],
      duration: "00:28",
      w: 640,
      h: 1138
    },
    {
      id: "esp32-hbb",
      title: "ESP32-HBB 端侧检测",
      desc: "ESP32 采集端画面并完成 HBB 检测，实时画面同步至调试终端。",
      tags: ["ESP32", "端侧推理", "HBB"],
      duration: "00:33",
      w: 960,
      h: 540
    },
    {
      id: "esp32-pose",
      title: "ESP32 人体姿态估计",
      desc: "基于 ESP32 摄像头画面的人体检测与骨骼关键点识别。",
      tags: ["ESP32", "姿态估计"],
      duration: "00:22",
      w: 820,
      h: 674
    },
    {
      id: "esp32-seg",
      title: "ESP32 实时分割",
      desc: "对画面中的人物、座椅、行李箱、冰箱等目标进行实时像素级分割。",
      tags: ["ESP32", "图像分割"],
      duration: "00:21",
      w: 800,
      h: 632
    }
  ];

  var papers = [
    { no: 1, type: "sci", title: "一种用于实时铁路施工人员检测的混合深度学习与改进SVM框架及多尺度特征优化" },
    { no: 2, type: "sci", title: "一种集成ICSL深度学习的多目标优化框架，用于公共卫生应急事件中医疗物资供需预测与调度" },
    { no: 3, type: "ei", title: "基于LSTM的消费行为特征变化规则挖掘" },
    { no: 4, type: "ei", title: "基于改进线性可分支持向量机的学生贫困水平预测" },
    { no: 5, type: "ei", title: "基于Fp-growth算法和Apriori算法的交通事故特征挖掘分析" },
    { no: 6, type: "ei", title: "基于XGBOOST的交通事故预警模型" },
    { no: 7, type: "ei", title: "地铁客流的出行时间特征及短时客流预测" },
    { no: 8, type: "ei", title: "铁路缺陷检测技术的开发与应用研究" },
    { no: 9, type: "ei", title: "高速公路应急车道激活模型的研究进展" },
    { no: 10, type: "ei", title: "中国低碳经济发展绩效时空特征的实证分析与探索" },
    { no: 11, type: "ei", title: "中国低碳经济发展绩效评价指标体系构建研究" },
    { no: 12, type: "ei", title: "基于均值滤波的YOLO轨道紧固件损伤检测优化研究" },
    { no: 13, type: "ei", title: "基于多源时空数据的隧道变形协同预测" },
    { no: 14, type: "ei", title: "基于YOLOv12-MobileViTv1的铁路施工人员边缘实时监控" },
    { no: 15, type: "ei", title: "基于YOLOv12-PSAF模型的桥梁缺陷检测研究" }
  ];

  var patents = [
    {
      id: "patent-01",
      title: "一种辣椒素检测用提取装置",
      no: "ZL 2024 2 1131031.6",
      pub: "CN 222481931 U",
      filed: "2024.05.22",
      granted: "2025.02.14",
      owner: "南宁学院",
      inventors: "盘艳芳、周世宣、王诗雨、潘琪、顾国斌、陈建球、娄本潇、熊欢、席馨怡、王相、丰晓露",
      w: 900,
      h: 1273
    },
    {
      id: "patent-02",
      title: "一种辣椒种子质量检测用育苗装置",
      no: "ZL 2024 2 1131122.X",
      pub: "CN 222054018 U",
      filed: "2024.05.23",
      granted: "2024.11.26",
      owner: "南宁学院",
      inventors: "盘艳芳、周世宣、王诗雨、卢柳青、潘琪、刘博特、顾国斌、席馨怡、王相、丰晓露、黄乐源",
      w: 900,
      h: 1273
    },
    {
      id: "patent-03",
      title: "一种隧道管片的加固修复结构",
      no: "ZL 2024 2 1085633.2",
      pub: "CN 221823811 U",
      filed: "2024.05.18",
      granted: "2024.10.11",
      owner: "南宁学院",
      inventors: "顾国斌、黄乐源、陈建球、庞彦知、文旭光、娄本潇、王诗雨、刘博特、席馨怡、熊欢、丰晓露、周世宣",
      w: 900,
      h: 1273
    },
    {
      id: "patent-04",
      title: "一种隧道内地铁信号机安装装置",
      no: "ZL 2024 2 1175515.0",
      pub: "CN 221943886 U",
      filed: "2024.05.28",
      granted: "2024.11.01",
      owner: "南宁学院",
      inventors: "顾国斌、黄静思、黄乐源、庞彦知、陈建球、文旭光、王相、娄本潇、刘博特、王诗雨、周世宣、席馨怡、唐远非",
      w: 900,
      h: 1273
    }
  ];

  var awards = [
    {
      id: "award-01",
      title: "AI 赋能千行百业超级联赛交通行业创新大赛",
      award: "国际赛道 · 优胜奖",
      levelKey: "national",
      levelLabel: "国家级 · 国际级",
      year: "2026",
      note: "全国综合交通运输大模型智能体创新应用大赛 · 国际赛道｜项目：面向高速公路低空巡检的实时事件检测与动态风险评估系统｜2026.11",
      w: 900,
      h: 1274
    },
    {
      id: "award-02",
      title: "中国国际大学生创新大赛（2025）“建行杯”广西赛区选拔赛",
      award: "金奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "项目：隧道无“缝”——隧道管片高效安全加固修复方案的开创者",
      w: 900,
      h: 632
    },
    {
      id: "award-03",
      title: "第十二届“挑战杯”广西大学生课外学术科技作品竞赛",
      award: "省赛一等奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "作品：基于星形网络和双向特征金字塔的轨道损伤检测多尺度自适应框架｜2025.06",
      w: 900,
      h: 637
    },
    {
      id: "award-04",
      title: "美国数学建模大赛（MCM/ICM）",
      award: "H 奖",
      levelKey: "national",
      levelLabel: "国际级",
      year: "2025",
      note: "Honorable Mention",
      w: 900,
      h: 696
    },
    {
      id: "award-05",
      title: "中国国际大学生创新大赛（2025）“建行杯”广西赛区选拔赛",
      award: "银奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "项目：天纵科技——无人机地空协同轨道巡检领航者",
      w: 900,
      h: 631
    },
    {
      id: "award-06",
      title: "中国国际大学生创新大赛（2025）“建行杯”广西赛区选拔赛",
      award: "银奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "项目：辣椒质检——高光谱水果彩椒全类别检测的破题者",
      w: 900,
      h: 631
    },
    {
      id: "award-07",
      title: "中国国际大学生创新大赛（2025）“建行杯”广西赛区选拔赛",
      award: "铜奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "项目：滴“水”不漏——隧道永久防渗防漏加固创新技术的缔造者",
      w: 900,
      h: 637
    },
    {
      id: "award-08",
      title: "中国国际大学生创新大赛（2025）“建行杯”广西赛区选拔赛",
      award: "铜奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2025",
      note: "项目：顺“藤”摸“瓜”——生鲜农产品溯源称重标签一体化系统的开创者",
      w: 900,
      h: 637
    },
    {
      id: "award-09",
      title: "中国国际大学生创新大赛（2025）南宁学院选拔赛",
      award: "金奖",
      levelKey: "school",
      levelLabel: "校级",
      year: "2025",
      note: "项目：天纵科技——无人机地空协同轨道巡检领航者",
      w: 900,
      h: 631
    },
    {
      id: "award-10",
      title: "中国国际大学生创新大赛（2025）南宁学院选拔赛",
      award: "铜奖",
      levelKey: "school",
      levelLabel: "校级",
      year: "2025",
      note: "项目：辣椒质检——高光谱水果彩椒全类别检测的破题者",
      w: 900,
      h: 631
    },
    {
      id: "award-11",
      title: "“华数杯”全国大学生数学建模大赛",
      award: "全国赛一等奖",
      levelKey: "national",
      levelLabel: "国家级 · 国际级",
      year: "2024",
      note: "全国赛 · 一等奖",
      w: 900,
      h: 636
    },
    {
      id: "award-12",
      title: "第十届全国大学生统计建模大赛",
      award: "广西赛区一等奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2024",
      note: "参赛作品：基于 SAA–SVM 优化算法的学生贫困等级隐性认定与精准资助策略",
      w: 900,
      h: 637
    },
    {
      id: "award-13",
      title: "第八届全国大学生物流设计大赛",
      award: "优胜奖",
      levelKey: "national",
      levelLabel: "国家级 · 国际级",
      year: "2024",
      note: "全国赛 · 优胜奖",
      w: 900,
      h: 637
    },
    {
      id: "award-14",
      title: "中国国际大学生创新大赛（2024）“数广集团杯”广西赛区选拔赛",
      award: "银奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2024",
      note: "项目：隧道无缝——隧道管片高效安全加固修复方案的开创者｜2024.09",
      w: 900,
      h: 637
    },
    {
      id: "award-15",
      title: "中国国际大学生创新大赛（2024）“数广集团杯”广西赛区选拔赛",
      award: "银奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2024",
      note: "项目：“辣椒”质检——高光谱水果彩椒全类别检测的破题者｜2024.09",
      w: 900,
      h: 637
    },
    {
      id: "award-16",
      title: "正大杯第十三届全国大学生市场调查与分析大赛",
      award: "全国赛三等奖",
      levelKey: "national",
      levelLabel: "国家级 · 国际级",
      year: "2023",
      note: "全国赛 · 三等奖",
      w: 900,
      h: 666
    },
    {
      id: "award-17",
      title: "第四届广西壮族自治区企业竞争模拟大赛",
      award: "三等奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2023",
      note: "企业决策赛道｜2023.12",
      w: 900,
      h: 1269
    },
    {
      id: "award-18",
      title: "“链战风云”第六届全国大学生智慧供应链创新创业挑战赛",
      award: "校赛三等奖",
      levelKey: "school",
      levelLabel: "校级",
      year: "2023",
      note: "校赛 · 三等奖",
      w: 900,
      h: 642
    },
    {
      id: "award-19",
      title: "第六届长风学霸赛之运输传奇大战竞赛",
      award: "全国赛二等奖",
      levelKey: "national",
      levelLabel: "国家级 · 国际级",
      year: "2022",
      note: "全国赛 · 二等奖",
      w: 900,
      h: 641
    },
    {
      id: "award-20",
      title: "全国大学生数学建模竞赛",
      award: "广西赛区三等奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2022",
      note: "广西赛区（本科组）· 三等奖",
      w: 900,
      h: 652
    },
    {
      id: "award-21",
      title: "第十四届全国大学生数学竞赛（非数学类）",
      award: "区赛三等奖",
      levelKey: "regional",
      levelLabel: "省区级",
      year: "2022",
      note: "区赛 · 三等奖",
      w: 900,
      h: 662
    },
    {
      id: "award-22",
      title: "2021–2022 学年“三好学生”荣誉称号",
      award: "荣誉称号",
      levelKey: "school",
      levelLabel: "校级",
      year: "2022",
      note: "2021–2022 学年",
      w: 900,
      h: 639
    }
  ];

  var state = {
    paperFilter: "all",
    awardFilter: "all",
    visibleAwards: awards.slice(),
    videoIndex: 0,
    cert: { kind: "patent", items: [], index: 0 }
  };

  var $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  /* ---------- Render: videos ---------- */
  function mediaTags(tags, className) {
    return '<div class="' + (className || "media-tags") + '">' + tags.map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("") + "</div>";
  }

  function renderVideos() {
    var featuredWrap = $("#video-featured");
    var grid = $("#video-grid");
    var featured = videos.filter(function (v) { return v.featured; })[0] || videos[0];
    var rest = videos.filter(function (v) { return v !== featured; });

    featuredWrap.innerHTML =
      '<article class="featured-card">' +
        '<div class="media-frame media-frame--featured">' +
          '<img src="assets/posters/' + featured.id + '.webp" width="' + featured.w + '" height="' + featured.h + '" alt="' + esc(featured.title) + '演示画面" fetchpriority="high">' +
          '<span class="media-play">' + icon("play") + '</span>' +
          '<span class="media-duration">' + esc(featured.duration) + '</span>' +
        '</div>' +
        '<button type="button" class="card-hit" data-video="' + featured.id + '" aria-label="播放视频：' + esc(featured.title) + '"></button>' +
        '<div class="featured-body">' +
          '<div class="featured-top"><h3>' + esc(featured.title) + '</h3><span class="media-tagline">FEATURED · 01</span></div>' +
          '<p>' + esc(featured.desc) + '</p>' +
          mediaTags(featured.tags) +
        '</div>' +
      '</article>';

    grid.innerHTML = rest.map(function (v) {
      var pos = v.id === "rk3588" ? ' style="object-position:center 48%"' : "";
      return '<article class="video-card">' +
        '<div class="media-frame">' +
          '<img src="assets/posters/' + v.id + '.webp" width="' + v.w + '" height="' + v.h + '" loading="lazy" alt="' + esc(v.title) + '演示画面"' + pos + '>' +
          '<span class="media-play media-play--sm">' + icon("play") + '</span>' +
          '<span class="media-duration">' + esc(v.duration) + '</span>' +
        '</div>' +
        '<button type="button" class="card-hit" data-video="' + v.id + '" aria-label="播放视频：' + esc(v.title) + '"></button>' +
        '<div class="video-card-body">' +
          '<h3>' + esc(v.title) + '</h3>' +
          mediaTags(v.tags) +
        '</div>' +
      '</article>';
    }).join("");
  }

  /* ---------- Render: papers ---------- */
  function renderPapers() {
    var list = $("#paper-list");
    var items = papers.filter(function (paper) {
      return state.paperFilter === "all" || paper.type === state.paperFilter;
    });
    list.innerHTML = items.map(function (paper) {
      return '<li class="paper-item">' +
        '<span class="paper-no">' + String(paper.no).padStart(2, "0") + '</span>' +
        '<span class="paper-badge paper-badge--' + paper.type + '">' + paper.type.toUpperCase() + '</span>' +
        '<span class="paper-title">' + esc(paper.title) + '</span>' +
      '</li>';
    }).join("");
    var label = state.paperFilter === "all" ? "全部" : state.paperFilter.toUpperCase();
    $("#paper-status").textContent = "已显示" + label + "论文 " + items.length + " 篇";
  }

  /* ---------- Render: patents & awards ---------- */
  function renderPatents() {
    $("#patent-grid").innerHTML = patents.map(function (patent) {
      return '<button type="button" class="patent-card" data-cert="' + patent.id + '" data-kind="patent" aria-label="查看证书：' + esc(patent.title) + '">' +
        '<span class="patent-thumb"><img src="assets/certs/' + patent.id + '.webp" width="' + patent.w + '" height="' + patent.h + '" loading="lazy" alt=""></span>' +
        '<span class="patent-body">' +
          '<span class="level-tag">实用新型专利</span>' +
          '<span class="patent-title">' + esc(patent.title) + '</span>' +
          '<span class="patent-meta">专利号 ' + esc(patent.no) + '</span>' +
          '<span class="patent-meta">授权公告日 ' + esc(patent.granted) + '</span>' +
          '<span class="text-link">查看证书' + icon("arrow-right") + '</span>' +
        '</span>' +
      '</button>';
    }).join("");
  }

  function renderAwards() {
    var list = $("#award-list");
    var items = awards.filter(function (award) {
      return state.awardFilter === "all" || award.levelKey === state.awardFilter;
    });
    state.visibleAwards = items;
    list.innerHTML = items.map(function (award) {
      return '<button type="button" class="award-item" data-cert="' + award.id + '" data-kind="award" aria-label="查看证书：' + esc(award.title) + '，' + esc(award.award) + '">' +
        '<span class="award-thumb"><img src="assets/certs/' + award.id + '.webp" width="' + award.w + '" height="' + award.h + '" loading="lazy" alt=""></span>' +
        '<span class="award-main">' +
          '<span class="award-meta">' +
            '<span class="level-tag">' + esc(award.levelLabel) + '</span>' +
            '<span class="award-year">' + esc(award.year) + '</span>' +
            '<span class="award-result">' + esc(award.award) + '</span>' +
          '</span>' +
          '<span class="award-title">' + esc(award.title) + '</span>' +
          '<span class="award-note">' + esc(award.note) + '</span>' +
        '</span>' +
        '<span class="award-arrow">' + icon("chevron-right") + '</span>' +
      '</button>';
    }).join("");
    var labels = { all: "全部", national: "国家级及国际级", regional: "省区级", school: "校级" };
    $("#award-status").textContent = "已显示" + labels[state.awardFilter] + "荣誉 " + items.length + " 项";
  }

  /* ---------- Dialogs ---------- */
  var videoDialog = $("#video-dialog");
  var videoEl = $("#modal-video");
  var videoLoading = $("#video-loading");
  var certDialog = $("#cert-dialog");
  var certZoom = $("#cert-zoom");
  var certZoomTip = $("#cert-zoom-tip");
  var qrDialog = $("#qr-dialog");

  function syncBodyLock() {
    var anyOpen = videoDialog.open || certDialog.open || qrDialog.open;
    document.body.classList.toggle("modal-open", anyOpen);
  }

  function showDialog(dialog) {
    if (!dialog.open) {
      dialog.showModal();
    }
    syncBodyLock();
  }

  [videoDialog, certDialog, qrDialog].forEach(function (dialog) {
    dialog.addEventListener("close", function () {
      syncBodyLock();
      if (dialog === videoDialog) {
        videoEl.pause();
        videoEl.removeAttribute("src");
        videoEl.removeAttribute("poster");
        videoEl.load();
        videoLoading.hidden = true;
      }
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  });

  /* Video modal */
  function loadVideo(index, autoplay) {
    var total = videos.length;
    state.videoIndex = (index + total) % total;
    var video = videos[state.videoIndex];
    $("#video-dialog-title").textContent = video.title;
    $("#video-dialog-desc").textContent = video.desc;
    $("#video-dialog-tags").innerHTML = video.tags.map(function (tag) {
      return "<span>" + esc(tag) + "</span>";
    }).join("");
    $("#video-count").textContent = (state.videoIndex + 1) + " / " + total;
    videoLoading.innerHTML = '<span class="spinner" aria-hidden="true"></span>正在加载视频…';
    videoLoading.hidden = false;
    videoEl.pause();
    videoEl.poster = "assets/posters/" + video.id + ".webp";
    videoEl.src = "assets/videos/" + video.id + ".mp4";
    videoEl.load();
    if (autoplay) {
      var playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {});
      }
    }
  }

  ["playing", "canplay"].forEach(function (eventName) {
    videoEl.addEventListener(eventName, function () {
      videoLoading.hidden = true;
    });
  });

  videoEl.addEventListener("error", function () {
    if (!videoEl.getAttribute("src")) return;
    videoLoading.innerHTML = "视频加载失败，请检查网络后重试";
    videoLoading.hidden = false;
  });

  function openVideo(id) {
    var index = videos.findIndex(function (video) { return video.id === id; });
    if (index < 0) return;
    loadVideo(index, true);
    showDialog(videoDialog);
  }

  $("#video-prev").addEventListener("click", function () { loadVideo(state.videoIndex - 1, true); });
  $("#video-next").addEventListener("click", function () { loadVideo(state.videoIndex + 1, true); });

  /* Certificate modal */
  function detailRow(label, value, wide) {
    return '<div class="detail-row' + (wide ? " detail-row--wide" : "") + '"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  function resetCertZoom() {
    certZoom.classList.remove("is-zoomed");
    certZoom.setAttribute("aria-pressed", "false");
    certZoomTip.textContent = "点击图片放大查看";
    var viewer = $(".cert-viewer");
    viewer.classList.remove("is-zoomed");
    viewer.scrollLeft = 0;
    viewer.scrollTop = 0;
  }

  function loadCertificate() {
    var cert = state.cert;
    var item = cert.items[cert.index];
    if (!item) return;
    resetCertZoom();

    if (cert.kind === "patent") {
      $("#cert-kicker").textContent = "证书原件 / 实用新型专利";
      $("#cert-title").textContent = item.title;
      $("#cert-sub").textContent = "实用新型专利 · " + item.no;
      $("#cert-image").src = "assets/certs/" + item.id + ".webp";
      $("#cert-image").alt = item.title + "实用新型专利证书预览";
      $("#cert-details").innerHTML =
        detailRow("专利类型", "实用新型专利") +
        detailRow("专利号", item.no) +
        detailRow("授权公告号", item.pub) +
        detailRow("申请日", item.filed) +
        detailRow("授权公告日", item.granted) +
        detailRow("专利权人", item.owner) +
        detailRow("发明人", item.inventors, true);
    } else {
      $("#cert-kicker").textContent = "证书原件 / 竞赛荣誉";
      $("#cert-title").textContent = item.title;
      $("#cert-sub").textContent = item.levelLabel + " · " + item.award;
      $("#cert-image").src = "assets/certs/" + item.id + ".webp";
      $("#cert-image").alt = item.title + "获奖证书预览";
      var rows =
        detailRow("级别", item.levelLabel) +
        detailRow("奖项", item.award) +
        detailRow("年份", item.year);
      if (item.note) {
        rows += detailRow("说明", item.note, true);
      }
      $("#cert-details").innerHTML = rows;
    }

    $("#cert-pdf").href = "assets/files/" + item.id + ".pdf";
    $("#cert-count").textContent = (cert.index + 1) + " / " + cert.items.length;
  }

  function openCertificate(kind, items, id) {
    var index = items.findIndex(function (item) { return item.id === id; });
    if (index < 0) return;
    state.cert = { kind: kind, items: items, index: index };
    loadCertificate();
    showDialog(certDialog);
    $(".cert-viewer").scrollTop = 0;
  }

  function stepCertificate(delta) {
    var cert = state.cert;
    if (!cert.items.length) return;
    cert.index = (cert.index + delta + cert.items.length) % cert.items.length;
    loadCertificate();
    $(".cert-viewer").scrollTop = 0;
  }

  $("#cert-prev").addEventListener("click", function () { stepCertificate(-1); });
  $("#cert-next").addEventListener("click", function () { stepCertificate(1); });

  certZoom.addEventListener("click", function () {
    var zoomed = certZoom.classList.toggle("is-zoomed");
    var viewer = $(".cert-viewer");
    viewer.classList.toggle("is-zoomed", zoomed);
    certZoom.setAttribute("aria-pressed", String(zoomed));
    certZoomTip.textContent = zoomed ? "再次点击还原图片" : "点击图片放大查看";
    viewer.scrollLeft = 0;
    viewer.scrollTop = 0;
  });

  document.addEventListener("keydown", function (event) {
    if (certDialog.open && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      stepCertificate(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  /* ---------- Toast & copy ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1900);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function flashCopied(btn) {
    if (!btn) return;
    if (btn.dataset.copyTimer) {
      window.clearTimeout(Number(btn.dataset.copyTimer));
    }
    if (!btn.dataset.copyLabel) {
      btn.dataset.copyLabel = btn.classList.contains("copy-btn") ? btn.innerHTML : btn.textContent;
    }
    btn.classList.add("is-copied");
    if (btn.classList.contains("copy-btn")) {
      btn.innerHTML = icon("check");
    } else if (btn.classList.contains("demo-copy")) {
      btn.textContent = "已复制";
    }
    btn.dataset.copyTimer = String(window.setTimeout(function () {
      btn.classList.remove("is-copied");
      if (btn.classList.contains("copy-btn")) {
        btn.innerHTML = btn.dataset.copyLabel;
      } else if (btn.classList.contains("demo-copy")) {
        btn.textContent = btn.dataset.copyLabel;
      }
      delete btn.dataset.copyTimer;
    }, 1300));
  }

  function finishCopy(ok, successMessage, btn) {
    if (ok) flashCopied(btn);
    showToast(ok ? successMessage : "复制失败，请长按手动复制");
  }

  function copyText(text, successMessage, btn) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        finishCopy(true, successMessage, btn);
      }).catch(function () {
        finishCopy(legacyCopy(text), successMessage, btn);
      });
    } else {
      finishCopy(legacyCopy(text), successMessage, btn);
    }
  }

  /* ---------- Global click handling ---------- */
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;

    var closeBtn = target.closest("[data-close]");
    if (closeBtn) {
      var parentDialog = closeBtn.closest("dialog");
      if (parentDialog) parentDialog.close();
      return;
    }

    var videoBtn = target.closest("[data-video]");
    if (videoBtn) {
      openVideo(videoBtn.getAttribute("data-video"));
      return;
    }

    var certBtn = target.closest("[data-cert]");
    if (certBtn) {
      var kind = certBtn.getAttribute("data-kind");
      var id = certBtn.getAttribute("data-cert");
      if (kind === "patent") {
        openCertificate("patent", patents, id);
      } else {
        openCertificate("award", state.visibleAwards, id);
      }
      return;
    }

    var paperBtn = target.closest("[data-paper-filter]");
    if (paperBtn) {
      var paperFilter = paperBtn.getAttribute("data-paper-filter");
      if (paperFilter === state.paperFilter) return;
      state.paperFilter = paperFilter;
      document.querySelectorAll("[data-paper-filter]").forEach(function (btn) {
        var active = btn === paperBtn;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      renderPapers();
      return;
    }

    var awardBtn = target.closest("[data-award-filter]");
    if (awardBtn) {
      var awardFilter = awardBtn.getAttribute("data-award-filter");
      if (awardFilter === state.awardFilter) return;
      state.awardFilter = awardFilter;
      document.querySelectorAll("[data-award-filter]").forEach(function (btn) {
        var active = btn === awardBtn;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      renderAwards();
      return;
    }

    var qrBtn = target.closest("[data-open-qr]");
    if (qrBtn) {
      showDialog(qrDialog);
      return;
    }

    var copyBtn = target.closest("[data-copy]");
    if (copyBtn) {
      var field = copyBtn.getAttribute("data-copy");
      if (field === "phone") copyText(CONTACT.phone, "手机号已复制", copyBtn);
      if (field === "email") copyText(CONTACT.email, "邮箱已复制", copyBtn);
      if (field === "sys-user") copyText(CONTACT.systemUser, "演示账号 admin 已复制", copyBtn);
      if (field === "sys-pass") copyText(CONTACT.systemPass, "演示密码 admin123 已复制", copyBtn);
      if (field === "sys-both") {
        copyText("账号：" + CONTACT.systemUser + "\n密码：" + CONTACT.systemPass, "账号和密码已复制", copyBtn);
      }
      return;
    }

    var copyLink = target.closest("[data-copy-link]");
    if (copyLink) {
      copyText(CONTACT.site, "网站链接已复制", copyLink);
    }
  });

  /* ---------- Scroll progress & scroll spy ---------- */
  var spyIds = ["top", "work", "research", "evidence", "profile", "contact"];
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll("[data-spy]"));
  var progressBar = $("#scroll-progress");
  var header = $("#site-header");
  var ticking = false;

  function updateScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

    var headerH = header ? header.offsetHeight : 60;
    var line = y + headerH + window.innerHeight * 0.28;
    var current = "top";
    spyIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + y <= line) current = id;
    });
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      current = "contact";
    }

    spyLinks.forEach(function (link) {
      var active = link.getAttribute("data-spy") === current;
      link.classList.toggle("is-active", active);
      if (link.classList.contains("nav-link")) {
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    });
    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);

  /* ---------- Reveal transitions ---------- */
  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  /* ---------- Init ---------- */
  renderVideos();
  renderPapers();
  renderPatents();
  renderAwards();
  initReveal();
  updateScroll();
})();
