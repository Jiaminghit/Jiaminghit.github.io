import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const resume = JSON.parse(await readFile(path.join(root, 'data/resume.json'), 'utf8'));
const stylesheetVersion = createHash('sha256').update(await readFile(path.join(root, 'assets/css/home.css'))).digest('hex').slice(0, 12);
const escape = (value) => String(value).replace(/[&<>"']/g, (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
const download = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5"/></svg>';
const github = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.3a5.7 5.7 0 0 0-1.5-4 5.2 5.2 0 0 0-.1-4s-1.3-.4-4.2 1.5a14.5 14.5 0 0 0-7.6 0C4.5-.4 3.2 0 3.2 0a5.2 5.2 0 0 0-.1 4 5.7 5.7 0 0 0-1.5 4c0 5.7 3.5 6.9 6.8 7.3A3.5 3.5 0 0 0 7.5 18v4" transform="translate(1 1) scale(.9)"/></svg>';
const label = (text) => escape(text.replace(/^[^：:]{1,80}[：:]\s*/, ''));
const ui = {
  zh: {
    lang: 'zh-CN', name: '杨佳明', otherName: 'Jiaming Yang', title: '杨佳明 · 三维视觉与数据工程',
    description: '杨佳明，哈尔滨工业大学控制科学与工程硕士研究生。研究航拍与地面 SfM 模型的对齐与结构融合，面向三维高斯联合建模，曾参与赛力斯智驾数据云平台建设。',
    nav: ['研究', '工程实践', '教育与教学', '技术栈'], skip: '跳转至正文', menu: '展开导航',
    download: '中文简历', bilingual: '中英双语简历', language: 'English', languageLabel: 'View this page in English',
    eyebrow: '哈尔滨工业大学 · 控制科学与工程', hero: '三维视觉研究，<br>与数据工程实践。',
    intro: '我是杨佳明，哈尔滨工业大学在读硕士，预计于 2028 年毕业。我研究如何结合航拍与地面图像，恢复相机位姿和两种视角共享的三维结构。我也曾在赛力斯参与智驾数据的算法集成、质量评估与云端生产。',
    contact: '联系我', portrait: '杨佳明的个人照片', portraitNote: '硕士研究生 / 2025—2028',
    domains: ['跨视角几何', '3D Gaussian Splatting', '智驾数据生产'], research: '研究工作',
    paperFigures: '选择论文插图', viewFigure: '查看大图', newTab: '新标签页', manuscript: '论文手稿（撰写中）',
    sceneResults: 'Horizon-GS 场景评测', metric: '指标',
    sharedPoints: '共享三维点', aerialRMSE: '航拍侧重投影 RMSE', groundRMSE: '地面侧重投影 RMSE', groundPoses: '受评地面相机位姿', medianRotation: '地面相机旋转误差中位数',
    resultNote: '两个场景的共享点在航拍和地面图像上的重投影 RMSE 均低于 1.8 px。地面相机的旋转误差以官方参考位姿为基准。',
    readResearch: '研究方法与三维高斯重建进展', undergraduate: '本科毕业设计 · 目标检测', publication: '研究成果', conference: '第 44 届中国控制会议（CCC）',
    engineering: '工程实践', engineeringNote: '算法、质检与云端生产的完整链路', company: '赛力斯 · 智驾数据平台',
    workLabels: ['动态标注 2D 质检', '标注后处理链路', '云端生产接入'], workNotes: ['Precision / Recall 代理指标', '候选 Feature 处理覆盖率', '已接入生产的 CLIPs'],
    prelabelCaption: '动态预标注流程', prelabelAlt: '动态预标注流程：输入读取、3D 时序处理与 2D 检测缓存、2D–3D 关联质检及结果提交', viewDiagram: '点击图片查看原图（新标签页）',
    staticMappingCaption: '静态全局标注切帧流程', staticMappingAlt: '静态全局标注切帧流程：构建全局标注索引、逐帧 6DoF 变换、五路点云融合与 KD-tree/OBB 筛选、生成 Ego 标注及云端提交',
    journey: '教育与教学', journeyNote: '技术学习，也关注知识的分享', education: '教育经历', teaching: '教学经历',
    skills: '技术栈', skillsNote: '日常研究与开发使用的工具', skillGroups: ['编程与开发', '图表工具', '英语能力'],
    footerTitle: '欢迎交流研究与工程实践。', footerText: '关于三维视觉、数据工程或合作机会，欢迎通过邮件与我联系。',
    copy: '复制邮箱', copied: '邮箱已复制', copyFail: '请使用邮件链接联系我', updated: '更新于', top: '返回顶部', expand: '展开详情',
  },
  en: {
    lang: 'en', name: 'Jiaming Yang', otherName: '杨佳明', title: 'Jiaming Yang · 3D Vision & Data Engineering',
    description: 'Jiaming Yang is a master’s student at Harbin Institute of Technology working on aerial–ground SfM alignment and structure fusion for 3D Gaussian Splatting, and on data engineering.',
    nav: ['Research', 'Engineering', 'Background', 'Skills'], skip: 'Skip to content', menu: 'Toggle navigation',
    download: 'English CV', bilingual: 'Bilingual CV', language: '中文', languageLabel: '查看中文版',
    eyebrow: 'Harbin Institute of Technology · Master’s student', hero: '3D vision research.<br>Data engineering practice.',
    intro: 'I’m Jiaming, a master’s student in Control Science and Engineering at HIT, graduating in 2028. I study how aerial and ground images can recover camera poses and 3D structure shared by both views. At SERES I worked on algorithm integration, quality evaluation and cloud production for autonomous-driving data.',
    contact: 'Get in touch', portrait: 'Portrait of Jiaming Yang', portraitNote: 'Master’s student / 2025–2028',
    domains: ['Cross-view geometry', '3D Gaussian Splatting', 'Driving-data production'], research: 'Research',
    paperFigures: 'Choose a paper figure', viewFigure: 'View full size', newTab: 'new tab', manuscript: 'Manuscript in preparation',
    sceneResults: 'Horizon-GS results', metric: 'Metric',
    sharedPoints: 'Shared 3D points', aerialRMSE: 'Aerial reprojection RMSE', groundRMSE: 'Ground reprojection RMSE', groundPoses: 'Ground poses evaluated', medianRotation: 'Median ground-camera rotation error',
    resultNote: 'Shared-point reprojection RMSE stays below 1.8 px in both views of each scene. Ground-camera rotations are evaluated against the official reference poses.',
    readResearch: 'Method and progress on 3D Gaussians', undergraduate: 'Undergraduate thesis · Object detection', publication: 'Publication', conference: '44th Chinese Control Conference (CCC)',
    engineering: 'Engineering', engineeringNote: 'From algorithms to cloud data production', company: 'SERES · Driving-data platform',
    workLabels: ['2D annotation quality inspection', 'Annotation post-processing', 'Cloud production integration'], workNotes: ['Precision / Recall proxy metrics', 'candidate Feature processing coverage', 'CLIPs in the production workflow'],
    prelabelCaption: 'Dynamic pre-annotation pipeline (Chinese)', prelabelAlt: 'Dynamic pre-annotation pipeline: input loading, 3D temporal processing and 2D detection caching, 2D–3D association and quality inspection, and result submission', viewDiagram: 'Click the image to view the full-size diagram in a new tab',
    staticMappingCaption: 'Frame-wise static annotation mapping pipeline (Chinese)', staticMappingAlt: 'Static annotation mapping pipeline: global annotation indexing, per-frame 6DoF transformations, five-stream point-cloud fusion and KD-tree/OBB filtering, ego-frame annotation generation, and cloud submission',
    journey: 'Education & teaching', journeyNote: 'Learning, building and sharing knowledge', education: 'Education', teaching: 'Teaching',
    skills: 'Technical stack', skillsNote: 'Tools I use in research and development', skillGroups: ['Programming & development', 'Diagramming tools', 'English'],
    footerTitle: 'Let’s exchange ideas.', footerText: 'For conversations about 3D vision, data engineering or collaboration, feel free to get in touch.',
    copy: 'Copy email', copied: 'Email copied', copyFail: 'Please use the email link to get in touch', updated: 'Updated', top: 'Back to top', expand: 'Expand details',
  },
};

function paperGallery(lang, u, asset) {
  const figures = resume.alignmentDuo.figures.map((figure, index) => {
    const { label, alt, caption } = figure[lang];
    const folder = asset('assets/img/alignmentduo/');
    const fullSize = folder + figure.file;
    const preview = folder + (figure.preview ?? figure.file);
    const sources = figure.preview ? ` srcset="${preview} 1200w, ${fullSize} ${figure.width}w" sizes="(max-width: 850px) 90vw, 640px"` : '';
    return `<input class="figure-choice visually-hidden" type="radio" name="paper-figure" id="show-${figure.id}" aria-controls="figure-${figure.id}"${index === 0 ? ' checked' : ''}>
      <label for="show-${figure.id}">${escape(label)}</label>
      <figure class="paper-figure" id="figure-${figure.id}">
        <a class="paper-image" href="${fullSize}" target="_blank" rel="noopener" tabindex="-1"><img src="${preview}"${sources} alt="${escape(alt)}" width="${figure.width}" height="${figure.height}" loading="lazy" decoding="async"></a>
        <figcaption><span>${escape(caption)}</span><a href="${fullSize}" target="_blank" rel="noopener" aria-label="${escape(`${u.viewFigure} · ${label} (${u.newTab})`)}">${escape(u.viewFigure)} <span aria-hidden="true">↗</span></a></figcaption>
      </figure>`;
  });
  return `<fieldset class="paper-gallery"><legend class="visually-hidden">${escape(u.paperFigures)}</legend><div class="figure-switcher">${figures.join('')}</div></fieldset>`;
}

function sceneResults(u) {
  const { scenes } = resume.alignmentDuo;
  const count = new Intl.NumberFormat('en-US');
  const metrics = [
    [u.sharedPoints, scene => count.format(scene.sharedPoints)],
    [u.aerialRMSE, scene => `${scene.aerialRMSE.toFixed(3)} px`],
    [u.groundRMSE, scene => `${scene.groundRMSE.toFixed(3)} px`],
    [u.groundPoses, scene => count.format(scene.groundPoses)],
    [u.medianRotation, scene => `${scene.medianRotation.toFixed(3)}°`],
  ];
  const columns = scenes.map(scene => `<th scope="col">${escape(scene.name)}</th>`).join('');
  const rows = metrics.map(([label, value]) => `<tr><th scope="row">${escape(label)}</th>${scenes.map(scene => `<td>${value(scene)}</td>`).join('')}</tr>`);
  return `<div class="scene-results"><table><caption>${escape(u.sceneResults)}</caption><thead><tr><th scope="col">${escape(u.metric)}</th>${columns}</tr></thead><tbody>${rows.join('')}</tbody></table><p>${escape(u.resultNote)}</p></div>`;
}

function page(lang) {
  const u = ui[lang], c = resume.locales[lang], en = lang === 'en';
  const base = en ? '../' : './';
  const asset = (p) => base + p;
  const home = en ? '/en/' : '/';
  const other = en ? '/' : '/en/';
  const cv = asset(`assets/files/resume-${lang}.pdf`);
  const ids = ['research', 'engineering', 'background', 'skills'];
  const navigation = ids.map((id, i) => `<a href="#${id}">${u.nav[i]}</a>`).join('');
  const master = c.research[0], thesis = c.research[1];
  const updated = new Intl.DateTimeFormat(u.lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(resume.updated));
  const publicationTitle = 'Toward Optical Military Targets: Benchmark Dataset and Lightweight Detection Model';
  const tagList = (items) => `<ul class="tags">${items.map((x) => `<li>${escape(x)}</li>`).join('')}</ul>`;
  // Preserve the image ratio even when a cached stylesheet lacks the figure rules.
  const workFigure = (filename, caption, alt, width, height) => {
    const image = asset(`assets/img/${filename}`);
    return `<figure class="work-figure"><a href="${image}" target="_blank" rel="noopener" aria-label="${escape(u.viewDiagram)}"><img src="${image}" alt="${escape(alt)}" width="${width}" height="${height}" style="width:100%;height:auto" loading="lazy" decoding="async"></a><figcaption>${escape(caption)} · ${escape(u.viewDiagram)}</figcaption></figure>`;
  };
  const workFigures = [
    workFigure('prelabel_pipeline.drawio.png', u.prelabelCaption, u.prelabelAlt, 1761, 531),
    workFigure('static_mapping_pipeline.drawio.png', u.staticMappingCaption, u.staticMappingAlt, 3676, 1710),
  ];
  return `<!doctype html>
<html lang="${u.lang}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(u.title)}</title><meta name="description" content="${escape(u.description)}"><meta name="theme-color" content="#f6f5f0">
  <link rel="canonical" href="https://jiaminghit.github.io${home}">
  <link rel="alternate" hreflang="zh-CN" href="https://jiaminghit.github.io/"><link rel="alternate" hreflang="en" href="https://jiaminghit.github.io/en/"><link rel="alternate" hreflang="x-default" href="https://jiaminghit.github.io/">
  <meta property="og:type" content="profile"><meta property="og:title" content="${escape(u.title)}"><meta property="og:description" content="${escape(u.description)}"><meta property="og:url" content="https://jiaminghit.github.io${home}"><meta property="og:image" content="https://jiaminghit.github.io/assets/img/portrait.webp">
  <link rel="icon" href="${asset('assets/img/monogram.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${asset('assets/css/home.css')}?v=${stylesheetVersion}">
  <script src="${asset('assets/js/home.js')}" defer></script>
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Jiaming Yang', alternateName: '杨佳明', url: 'https://jiaminghit.github.io/', sameAs: [resume.github], email: `mailto:${resume.email}`, affiliation: { '@type': 'CollegeOrUniversity', name: 'Harbin Institute of Technology' }, knowsAbout: ['3D computer vision', 'SfM', '3D Gaussian Splatting', 'Data engineering'] })}</script>
</head>
<body id="top" data-copied="${escape(u.copied)}" data-copy-fail="${escape(u.copyFail)}">
<a class="skip-link" href="#main">${u.skip}</a>
<header class="site-header"><div class="header-inner"><a class="brand" href="${home}" aria-label="${escape(u.name)}"><span class="monogram">jy<span>.</span></span><span>Jiaming Yang</span></a><nav id="site-nav" aria-label="${en ? 'Main navigation' : '主导航'}">${navigation}</nav><div class="header-actions"><a class="language-link" href="${other}" lang="${en ? 'zh-CN' : 'en'}" aria-label="${u.languageLabel}">${u.language}</a><a class="button button-small header-cv" href="${cv}" target="_blank" rel="noopener">${u.download}${download}</a><button class="menu-toggle" type="button" aria-label="${u.menu}" aria-controls="site-nav" aria-expanded="false"><span></span><span></span></button></div></div></header>
<main id="main">
<section class="hero wrap" aria-labelledby="name"><div class="hero-copy"><p class="eyebrow"><span class="status-dot"></span>${u.eyebrow}</p><div class="name-line"><h1 id="name">${u.name}</h1><span class="other-name" lang="${en ? 'zh-CN' : 'en'}">${u.otherName}</span></div><h2 class="hero-title">${u.hero}</h2><p class="intro">${u.intro}</p><div class="hero-actions"><a class="button" href="${cv}" target="_blank" rel="noopener">${u.download}${download}</a><a class="text-link" href="mailto:${resume.email}">${u.contact}${arrow}</a></div>${tagList(u.domains)}</div><figure class="portrait"><div class="photo-frame"><img src="${asset('assets/img/portrait.webp')}" alt="${u.portrait}" width="640" height="853" fetchpriority="high"><span class="photo-index" aria-hidden="true">JY / 01</span></div><figcaption><span>${u.portraitNote}</span><span>HIT ↗</span></figcaption></figure></section>

<section id="research" class="section wrap" aria-labelledby="research-heading"><div class="section-heading"><div><span class="section-index">01 / RESEARCH</span><h2 id="research-heading">${u.research}</h2></div></div>
<article class="research-feature" aria-labelledby="alignmentduo-heading">
  <header class="research-header"><p class="eyebrow accent">${escape(master.role)} <span class="date-inline">${escape(master.date)}</span></p>
    <h3 id="alignmentduo-heading">AlignmentDuo</h3><p class="project-title">${escape(master.title)}</p>
    <p class="project-description">${escape(master.background)}</p></header>
  <div class="research-results">${paperGallery(lang, u, asset)}${sceneResults(u)}</div>
  <details class="research-detail"><summary>${u.readResearch}<span aria-hidden="true">+</span></summary>
    <dl class="method-notes">${master.methods.map(item => `<div><dt>${escape(item.title)}</dt><dd>${escape(item.text)}</dd></div>`).join('')}
      <div><dt>${escape(u.manuscript)}</dt><dd><cite lang="en">${escape(resume.alignmentDuo.manuscriptTitle)}</cite></dd></div>
    </dl>
  </details>
</article>
<article class="thesis"><div class="entry-meta"><span class="eyebrow">${u.undergraduate}</span><span class="date">${escape(thesis.date)}</span></div><div><h3>${escape(thesis.title.replace(/[《》]/g, ''))}</h3><p>${label(thesis.background)}</p><ul class="clean-bullets">${thesis.bullets.slice(0, 2).map((x) => `<li>${escape(x)}</li>`).join('')}</ul><div class="publication"><span class="publication-label">${u.publication} / CCC</span><h4>${publicationTitle}</h4><p>${u.conference}</p><details><summary>${en ? 'Publication and thesis result' : '论文与毕业设计结果'} <span aria-hidden="true">↗</span></summary><p>${escape(thesis.bullets[2])}</p></details></div></div></article></section>

<section id="engineering" class="engineering-band"><div class="wrap section"><div class="section-heading"><div><span class="section-index">02 / ENGINEERING</span><h2 id="engineering-heading">${u.engineering}</h2></div><p>${u.engineeringNote}</p></div><div class="experience-layout"><aside><span class="date">${escape(c.internship.date)}</span><h3>${u.company}</h3><p class="role">${escape(c.internship.role)}</p><p class="company-full">${escape(c.internship.company)}</p>${tagList(['Python', 'S3', 'Kafka', 'Docker', 'Argo'])}</aside><div><p class="experience-intro">${label(c.internship.background)}</p><div class="work-list">${c.internship.bullets.map((x, i) => `<details class="work-item"${i === 0 ? ' open' : ''}><summary><span class="work-number">0${i + 1}</span><span class="work-summary"><strong>${u.workLabels[i]}</strong><span>${['75.0% / 84.5%', '99.86%', '≈59,000'][i]} <small>${u.workNotes[i]}</small></span></span><span class="expand-sign" aria-hidden="true">+</span></summary><div class="detail-body"><p>${label(x)}</p>${workFigures[i] ?? ''}</div></details>`).join('')}</div></div></div></div></section>

<section id="background" class="section wrap"><div class="section-heading"><div><span class="section-index">03 / BACKGROUND</span><h2>${u.journey}</h2></div><p>${u.journeyNote}</p></div><div class="background-grid"><div><h3 class="column-label">${u.education}</h3>${c.education.map((x) => `<article class="timeline-item"><span class="date">${escape(x.date)}</span><h4>${escape(x.school)}</h4><p>${escape(x.degree)}</p></article>`).join('')}</div><div><h3 class="column-label">${u.teaching}</h3>${c.teaching.map((x) => `<article class="timeline-item"><span class="date">${escape(x.date)}</span><h4>${escape(x.role)}</h4><p>${escape(x.school)}</p>${x.body ? `<p class="teaching-note">${escape(x.body)}</p>` : ''}</article>`).join('')}</div></div></section>

<section id="skills" class="section wrap skills-section"><div class="section-heading"><div><span class="section-index">04 / TOOLKIT</span><h2>${u.skills}</h2></div><p>${u.skillsNote}</p></div><dl class="skill-list">${c.skills.map((x, i) => `<div><dt>${u.skillGroups[i]}</dt><dd>${escape(x.text)}</dd></div>`).join('')}</dl></section>

<section class="contact-section" id="contact"><div class="wrap contact-inner"><div><span class="section-index">LET’S CONNECT</span><h2>${u.footerTitle}</h2><p>${u.footerText}</p></div><div class="contact-actions"><a class="email-link" href="mailto:${resume.email}">${resume.email}${arrow}</a><div class="contact-links"><button class="copy-email" type="button" data-email="${resume.email}">${u.copy}</button><a href="${resume.github}" target="_blank" rel="noopener">${github}GitHub</a><a href="${asset('assets/files/curriculum_vitae.pdf')}" target="_blank" rel="noopener">${u.bilingual} ↗</a></div><span class="copy-status" role="status" aria-live="polite"></span></div></div></section>
</main><footer class="wrap site-footer"><span>© 2026 Jiaming Yang</span><time datetime="${resume.updated}">${u.updated} ${updated}</time><a href="#top">${u.top} ↑</a></footer>
</body></html>`;
}

await mkdir(path.join(root, 'en'), { recursive: true });
await writeFile(path.join(root, 'index.html'), page('zh'));
await writeFile(path.join(root, 'en/index.html'), page('en'));
await writeFile(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://jiaminghit.github.io/</loc><lastmod>${resume.updated}</lastmod></url><url><loc>https://jiaminghit.github.io/en/</loc><lastmod>${resume.updated}</lastmod></url></urlset>\n`);
console.log('Built Chinese and English pages from data/resume.json.');
