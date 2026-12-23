const icons=['M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 0-5-2-10 0zM12 6v14','M2 7l10-4 10 4-10 4zM6 9v6q6 4 12 0V9M22 7v8','M6 3h12v18H6zM9 8h6M9 12h6M9 16h3','M7 2h10v20H7zM11 18h2','M4 5l8-3 8 3v6q0 6-8 11-8-5-8-11zM8 11l3 3 5-6']
module.exports=(html,i,en)=>{
let k=0
return html.replace(/<section id="faq".*?<\/section>/s,block=>block.replace(/(<summary[^>]*>)(.*?)<\/summary>/g,(_,tag,label)=>{
let glyph=['','','0'+(k+1),'TW / 0'+(k+1),'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>',en?k+1:'一二三四五'[k]][i]
k++
return tag+(glyph?'<i aria-hidden="true">'+glyph+'</i>':'')+'<span class="q">'+label+'</span></summary>'
}))
}
