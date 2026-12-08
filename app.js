"use strict";
const d=window.ACADEMIC_DATA, p=d.profile, $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=s=>{try{const u=new URL(s,location.href);return ['https:','http:','file:'].includes(u.protocol)?esc(s):''}catch{return ''}};
const link=(url,label)=>url&&safe(url)?`<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`:'';
const sortYear=a=>[...a].sort((x,y)=>y.year-x.year);
const author=s=>esc(s).replace(/彭兆祺|Zhaoqi Peng|Peng,? Z\./g,m=>`<strong>${m}</strong>`);
const title=s=>esc(s);
const entry=(date,name,detail)=>`<div class="entry"><div class="date">${esc(date)}</div><div><strong>${esc(name)}</strong>${detail?`<p>${esc(detail)}</p>`:''}</div></div>`;
$('profile').innerHTML=`${p.photo&&safe(p.photo)?`<img class="portrait" src="${safe(p.photo)}" alt="个人照片">`:'<div class="initials" aria-label="姓名缩写">ZP</div>'}<h2>${esc(p.name)}</h2><div class="english">${esc(p.englishName)}</div><div class="side-meta">${esc(p.role)}</div>${p.institution?`<div class="side-meta">${esc(p.institution)}</div>`:''}${p.institutionEn?`<div class="side-meta en" lang="en">${esc(p.institutionEn)}</div>`:''}<div class="side-meta muted">导师：${esc(p.advisor)}</div><div class="links"><a href="#education">教育经历 / Education</a>${p.email?`<a href="mailto:${esc(p.email)}">Email</a>`:''}${link(p.cv,'CV / 个人简历')}${link(p.scholar,'Google Scholar')}${link(p.orcid,'ORCID')}</div>`;
$('bio').textContent=p.bio; $('bio-en').textContent=p.bioEn||''; $('interests').innerHTML=p.interests.map(x=>`<span class="tag">${esc(x)}</span>`).join('');
$('metrics').innerHTML=[[d.publications.length,'中英文期刊论文'],[d.publications.filter(x=>x.position===1).length,'署名第一作者'],[d.conferences.length,'学术会议记录']].map(([n,l])=>`<div class="metric"><strong>${n}</strong><span>${l}</span></div>`).join('');
function renderPubs(){
 const q=$('search').value.trim().toLowerCase(),f=$('filter').value;
 const rows=sortYear(d.publications).filter(x=>(!q||[x.title,x.authors,x.journal,x.doi].join(' ').toLowerCase().includes(q))&&(f==='all'||f===x.language||f==='first'&&x.position===1||f==='published'&&x.status==='正式刊载'||f==='online'&&x.status==='网络首发'));
 $('pub-list').innerHTML=['en','zh'].map(lang=>{const papers=rows.filter(x=>x.language===lang);if(!papers.length)return '';let yr=null;return `<h3 class="subheading">${lang==='en'?'英文期刊论文 / English Journal Articles':'中文期刊论文 / Chinese Journal Articles'} (${papers.length})</h3>`+papers.map(x=>{const y=yr!==x.year?`<div class="year">${x.year}</div>`:'';yr=x.year;const doi=x.doi?'https://doi.org/'+x.doi:'';return y+`<article class="paper" lang="${lang==='en'?'en':'zh-CN'}"><div class="paper-title">${link(doi||x.url,x.title)||esc(x.title)}</div><div class="author">${author(x.authors)}</div><div class="citation"><em>${esc(x.journal)}</em>${lang==='en'?', ':'，'}${esc(x.details)}</div><div class="paper-links" lang="zh-CN"><span class="status">${esc(x.status)}</span>${x.position===1?'<span class="status">第一作者</span>':''}${link(doi,'DOI')}${link(x.url,'CNKI')}</div></article>`}).join('')}).join('')||'<p class="muted">没有符合条件的论文。</p>';
}
$('search').addEventListener('input',renderPubs);$('filter').addEventListener('change',renderPubs);renderPubs();
$('education-list').innerHTML=d.education.map(x=>entry(x.period,[x.institution,x.degree].filter(Boolean).join(' · '),x.major)).join('');
$('conference-list').innerHTML = sortYear(d.conferences)
  .map(x => `
    <div class="entry">
      <div class="date">${esc(x.year)}</div>
      <div>
        <strong>${esc(x.name)}</strong>

        ${x.title ? `
          <div class="paper-title" style="margin-top:8px;">
            ${esc(x.title)}
          </div>
        ` : ''}

        ${x.authors ? `
          <div class="author">
            ${author(x.authors)}
          </div>
        ` : ''}

        ${x.role ? `
          <div class="citation">
            ${esc(x.role)}
          </div>
        ` : ''}

        ${x.details ? `
          <div class="muted">
            ${esc(x.details)}
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
$('award-list').innerHTML=d.awards.map(x=>entry(x.date||x.year,x.name,x.organization)).join('');
$('project-list').innerHTML=d.projects.map(x=>`<div class="project"><strong>${esc(x.title)}</strong><div class="muted">${esc(x.type)} · ${esc(x.number)} · ${esc(x.role)}</div></div>`).join('');
$('footer').textContent=`© ${p.updated.slice(0,4)} ${p.englishName} · 最近更新 ${p.updated}`;
