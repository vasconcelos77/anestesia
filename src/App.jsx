import {Children, cloneElement, useEffect, useRef, useState} from 'react';
import {ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, FileCheck2, FileQuestion, Gift, Layers3, ListChecks, MonitorSmartphone, SearchCheck, ShieldCheck, Star, Stethoscope, X, Clock3} from 'lucide-react';
import {content} from './content.js';
import {comercial,money} from './comercial.js';

function formatToday(){
 return new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date());
}
function OfferBar(){
 const [today,setToday]=useState(formatToday);
 useEffect(()=>{setToday(formatToday())},[]);
 return <div className="offer-bar" role="status"><Clock3 size={15} aria-hidden="true"/><span suppressHydrationWarning>OFERTA VÁLIDA APENAS HOJE ({today})</span></div>;
}
function Asset({name,alt='',width=640,eager=false,className='',...props}){
 return <img className={className} src={`/assets/${name}-${width}.webp`} srcSet={[160,240,360,400,500,640,720].map(w=>`/assets/${name}-${w}.webp ${w}w`).join(', ')+`, /assets/${name}-1260.webp 1055w`} sizes={props.sizes||'(max-width:560px) 80vw, 420px'} width="1055" height="1491" alt={alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'low'} decoding="async" {...props}/>;
}
function DeferredAsset(props){const ref=useRef(null),[ready,setReady]=useState(false);useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setReady(true);io.disconnect()}},{rootMargin:'200px 160px'});io.observe(ref.current);return()=>io.disconnect()},[]);return <div className="deferred-page" ref={ref}>{ready&&<Asset {...props}/>}</div>}
function CTA({label='QUERO ESCOLHER MEU PLANO',href='#oferta',onClick,className=''}){
 const handleClick=onClick||(href?.startsWith('#')?e=>{const target=document.getElementById(href.slice(1));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}:undefined);
 return <a className={`btn ${className}`} href={href} onClick={handleClick}>{label}<ArrowRight size={19} aria-hidden="true"/></a>;
}
function SectionTitle({children,lead}){return <header className="section-title"><h2>{children}</h2>{lead&&<p>{lead}</p>}</header>}
function ProductComposition({variant='hero'}){
 const pages=variant==='collection'?['atlas-1','atlas-22','atlas-49','atlas-78','atlas-100']:variant==='pitch'?['atlas-26','atlas-74']:['atlas-7','atlas-11','atlas-85'];
 const sheetSizes=variant==='collection'?'(max-width:560px) 129px, (max-width:800px) 171px, 197px':variant==='pitch'?'(max-width:560px) 173px, (max-width:800px) 172px, 189px':variant==='offer'?'(max-width:600px) 122px, (max-width:800px) 95px, 112px':'(max-width:370px) 119px, (max-width:560px) 132px, (min-width:1500px) 156px, 148px';
 const coverSizes=variant==='collection'?'(max-width:560px) 185px, (max-width:800px) 218px, 250px':variant==='pitch'?'(max-width:560px) 204px, (max-width:800px) 204px, 223px':variant==='offer'?'(max-width:600px) 156px, (max-width:800px) 121px, 144px':'(max-width:370px) 147px, (max-width:560px) 163px, (min-width:1500px) 193px, 183px';
 return <div className={`product-composition composition--${variant}`} role="img" aria-label="Capa e páginas reais da coleção de anestesiologia veterinária">
 {pages.map((name,i)=><Asset key={name} name={name} className={`product-sheet sheet-${i}`} alt="" aria-hidden="true" sizes={sheetSizes}/>)}
 <Asset name="capa" className="product-cover" alt="Capa de +100 Atlas Visuais de Anestesiologia Veterinária" eager={variant==='hero'} sizes={coverSizes}/>
 {variant==='hero'&&<div className="quantity-seal" aria-hidden="true"><strong>+100</strong><span>ATLAS VISUAIS</span></div>}
 </div>;
}

// ScrollRail contínuo: navegação por setas, arrasto e teclado, sem pausa.
function ScrollRail({children,label,interval=3500}){
 const ref=useRef(null),visibleRef=useRef(false),drag=useRef(null),timerRef=useRef(null),metricsRef=useRef({cycle:0,step:0}),reducedRef=useRef(false);
 const items=Children.toArray(children);
 const measure=()=>{const r=ref.current;if(!r)return;const c=r.children[items.length]?r.children[items.length].offsetLeft-r.children[0].offsetLeft:0;const s=r.children[1]?r.children[1].offsetLeft-r.children[0].offsetLeft:r.clientWidth*.82;metricsRef.current={cycle:c,step:s}};
 const normalize=()=>{const r=ref.current,w=metricsRef.current.cycle;if(r&&w&&r.scrollLeft>=w)r.scrollLeft-=w};
 const move=d=>{const r=ref.current;if(!r)return;if(!metricsRef.current.cycle)measure();const {cycle:w,step}=metricsRef.current;if(d<0&&r.scrollLeft<2&&w)r.scrollLeft=w;r.scrollBy({left:d*(step||r.clientWidth*.82),behavior:reducedRef.current?'auto':'smooth'});clearTimeout(timerRef.current);timerRef.current=setTimeout(normalize,750)};
 useEffect(()=>{const r=ref.current;reducedRef.current=matchMedia('(prefers-reduced-motion: reduce)').matches;const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(measure):null;if(ro)ro.observe(r);else requestAnimationFrame(measure);const observer=new IntersectionObserver(([e])=>visibleRef.current=e.isIntersecting,{threshold:.15});observer.observe(r);const t=setInterval(()=>{if(!drag.current&&visibleRef.current&&!document.hidden&&!reducedRef.current)move(1)},interval);return()=>{ro?.disconnect();observer.disconnect();clearInterval(t);clearTimeout(timerRef.current)}},[interval,items.length]);
 return <div className="rail-stage gallery-rail">
 <div className="rail-controls"><button onClick={()=>move(-1)} aria-label="Ver página anterior"><ChevronLeft aria-hidden="true"/></button><button onClick={()=>move(1)} aria-label="Ver próxima página"><ChevronRight aria-hidden="true"/></button></div>
 <div className="rail rail--loop" ref={ref} tabIndex="0" role="region" aria-roledescription="carrossel" aria-label={label}
 onMouseLeave={()=>{drag.current=null}}
 onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}
 onPointerDown={e=>{if(e.pointerType==='mouse')drag.current={x:e.clientX,left:ref.current.scrollLeft,moved:false}}}
 onPointerMove={e=>{if(drag.current){const dx=e.clientX-drag.current.x;if(Math.abs(dx)>5)drag.current.moved=true;ref.current.scrollLeft=drag.current.left-dx}}}
 onPointerUp={()=>setTimeout(()=>drag.current=null,0)} onClickCapture={e=>{if(drag.current?.moved){e.preventDefault();e.stopPropagation()}}} onScroll={()=>{clearTimeout(timerRef.current);timerRef.current=setTimeout(normalize,200)}}>
 {items}{items.map((child,i)=>cloneElement(child,{key:`loop-${i}`,'aria-hidden':true,inert:true}))}
 </div></div>;
}
function BonusArt({bonus}){return <div className="bonus-art"><span className="bonus-art-shadow"/>{bonus.pages.map((p,i)=><Asset name={p} key={p} className={`bonus-page bonus-page--${i+1}`} alt="" aria-hidden="true" sizes="(max-width:560px) 140px, (max-width:800px) 128px, 93px"/>)}<div className="bonus-book"><Asset name={bonus.image} alt={`Capa de ${bonus.title}`} sizes="(max-width:560px) 170px, (max-width:800px) 156px, 114px"/></div></div>}
function PremiumPopup({onClose}){
 const ref=useRef(null);useEffect(()=>{ref.current.showModal();const prev=document.body.style.overflow;document.body.style.overflow='hidden';return()=>document.body.style.overflow=prev},[]);
 const finish=key=>{ref.current.close();const url=comercial[key].checkoutUrl;if(url)window.location.assign(url);else document.getElementById('oferta')?.scrollIntoView({behavior:'smooth'})};
 const diff=Math.max(0,comercial.popup.price-comercial.basic.price);
 return <dialog ref={ref} className="upsell-dialog" aria-labelledby="upgrade-title" aria-describedby="upgrade-description" onClose={onClose}>
 <div className="upsell-top-bar">
  <span className="upsell-top-label"><Gift size={16} aria-hidden="true"/>OFERTA DO PLANO PREMIUM</span>
  <button className="dialog-x" aria-label="Fechar oferta especial" onClick={()=>ref.current.close()}><X size={20}/></button>
 </div>
 <div className="upsell-body">
  <p className="upsell-wait">ESPERE!</p>
  <h2 id="upgrade-title">LEVE OS {content.bonuses.length} BÔNUS TAMBÉM</h2>
  <p id="upgrade-description">Por mais {money(diff)} que o Básico, você recebe os +100 atlas de cães e gatos e os quatro bônus para complementar seu estudo.</p>
  <div className="upsell-price-box">
   <span className="upsell-plan-label">PLANO PREMIUM</span>
   <strong className="upsell-price-value">{money(comercial.popup.price)}</strong>
   <span className="upsell-diff-pill">APENAS + {money(diff)} DE DIFERENÇA</span>
  </div>
  <p className="upsell-note">Mais de 100 atlas visuais + os {content.bonuses.length} bônus.</p>
  <details className="upsell-bonuses-toggle">
   <summary><span className="upsell-toggle-title"><Gift size={16} aria-hidden="true"/>VER OS {content.bonuses.length} BÔNUS INCLUÍDOS</span><ChevronDown size={18} className="upsell-chevron" aria-hidden="true"/></summary>
   <ul className="modal-benefits">
    {content.bonuses.map(b=><li key={b.id}><Check size={16} aria-hidden="true"/><div><strong>{b.title}</strong><span>{b.subtitle}</span></div><s>{money(b.price)}</s></li>)}
    <li className="modal-benefit-guarantee"><ShieldCheck size={16} aria-hidden="true"/><span>Garantia estendida de {comercial.popup.guaranteeDays} dias</span></li>
   </ul>
  </details>
  <button className="btn upsell-cta-btn" onClick={()=>finish('popup')}>GARANTIR O PLANO PREMIUM</button>
  <button className="decline" onClick={()=>finish('basic')}>GARANTIR O PLANO BÁSICO</button>
 </div>
 </dialog>;
}
function PlanCard({premium=false,onBasic}){
 const plan=premium?comercial.premium:comercial.basic;
 if(!premium){
  return <article className="plan-card plan-card--basic">
  <p className="plan-kicker-basic">PLANO BÁSICO</p>
  <h3>{content.name}</h3>
  <ul className="basic-list">
   <li><Check aria-hidden="true"/><span>100 Atlas Visuais de Anestesiologia Veterinária</span></li>
   <li><Check aria-hidden="true"/><span>Acesso Vitalício</span></li>
   <li><Check aria-hidden="true"/><span>Garantia de {plan.guaranteeDays} Dias</span></li>
  </ul>
  <div className="basic-divider" aria-hidden="true"/>
  <div className="plan-action">
   <div className="price price--basic"><small>Valor do plano</small><strong>{money(plan.price)}</strong></div>
   <a className="btn btn--basic" href={plan.checkoutUrl||'#oferta'} onClick={e=>{e.preventDefault();onBasic()}}>GARANTIR O PLANO BÁSICO</a>
  </div>
  </article>;
 }
 const totalBonusesValue=content.bonuses.reduce((sum,b)=>sum+b.price,0);
 return <article className="plan-card plan-card--premium">
 <p className="plan-badge"><Star size={13} aria-hidden="true"/><span>MAIS ESCOLHIDO · PLANO PREMIUM</span></p>
 <p className="plan-kicker-premium">PLANO PREMIUM</p>
 <h3>{content.name}</h3><p className="plan-description">Coleção completa com os {content.bonuses.length} super bônus exclusivos para estudar e praticar.</p>
 <div className="plan-mockup plan-mockup--premium"><ProductComposition variant="offer"/></div>
 <ul className="premium-core-list"><li><Check aria-hidden="true"/><span>+100 Atlas Visuais de Anestesiologia Veterinária</span></li><li><Check aria-hidden="true"/><span>Acesso Vitalício</span></li><li><ShieldCheck aria-hidden="true"/><span>Garantia Estendida de {plan.guaranteeDays} Dias</span></li><li><Check aria-hidden="true"/><span>Suporte 24 Horas</span></li><li><Check aria-hidden="true"/><span>Atualizações mensais</span></li></ul>
 <div className="premium-bonuses-section">
  <div className="premium-bonuses-heading">
   <span>{content.bonuses.length} BÔNUS INCLUSOS</span>
   <Gift size={16} aria-hidden="true"/>
  </div>
  <div className="premium-bonuses-box">
   {content.bonuses.map(b=><div className="premium-bonus-item" key={b.id}>
    <div className="premium-bonus-top">
     <span className="premium-bonus-tag">BÔNUS {b.id}</span>
     <s className="premium-bonus-old">{money(b.price)}</s>
    </div>
    <div className="premium-bonus-main">
     <span className="premium-bonus-check" aria-hidden="true"><Check size={17} strokeWidth={3}/></span>
     <div>
      <strong>{b.title}</strong>
      <span>{b.subtitle}</span>
     </div>
    </div>
    <div className="premium-bonus-free">
     <Gift size={14} aria-hidden="true"/>
     <span>INCLUSO GRÁTIS</span>
    </div>
   </div>)}
  </div>
 </div>
 <div className="plan-action"><div className="price price--premium"><small className="price-bonus-tag">Inclui <s>{money(totalBonusesValue)}</s> em bônus grátis</small><span className="price-label-premium">Valor do Plano Premium</span><strong>{money(plan.price)}</strong></div><CTA label="QUERO O PLANO PREMIUM" href={plan.checkoutUrl||'#oferta'}/><div className="payment-trust"><span><FileCheck2/>Material em PDF</span><span><ShieldCheck/>{plan.guaranteeDays} dias de garantia</span></div></div>
 </article>;
}
function Testimonials(){if(!comercial.testimonialsEnabled||!content.testimonials.items.length)return null;return <section className="section section--tint testimonials" id="depoimentos"><div className="content content--1180 section-flow"><SectionTitle>{content.testimonials.title}</SectionTitle><div className="testimonials-proof"><span className="testimonials-proof-icon" aria-hidden="true"><Check size={17} strokeWidth={3}/></span><p><strong>{content.testimonials.count}</strong> {content.testimonials.proof}</p></div><ScrollRail label="Depoimentos de quem já usa o atlas" interval={3800}>{content.testimonials.items.map(t=><figure className="testimonial-shot" key={t.src}><img src={t.src} alt={t.alt} width={t.width} height={t.height} loading="lazy" fetchPriority="low" decoding="async"/></figure>)}</ScrollRail></div></section>}

export default function App(){
 const [popup,setPopup]=useState(false);
 const painIcons=[Layers3,FileQuestion,BookOpen,MonitorSmartphone,Clock3,Stethoscope],mechanismIcons=[SearchCheck,BookOpen,FileCheck2,ListChecks];
 const totalBonusesValue=content.bonuses.reduce((sum,b)=>sum+b.price,0);
 return <><a className="skip-link" href="#previas">Pular para as prévias</a><main>
 <OfferBar/>
 <section className="hero"><div className="content content--860 hero-flow"><p className="hero-pill">{content.name}</p><h1>{content.hero.title}</h1><p className="hero-tagline">{content.hero.tagline}</p><div className="hero-media"><ProductComposition/></div><p className="hero-sub">{content.hero.subheadline}</p><CTA label="QUERO VER OS ATLAS" href="#previas"/><ul className="hero-bullets">{content.hero.bullets.map(t=><li key={t}><Check aria-hidden="true" size={20}/><span>{t}</span></li>)}</ul><p className="amplitude">{content.hero.amplitude}</p></div></section>
 <section className="section pain"><div className="content content--880 section-flow"><SectionTitle>{content.pain.title}</SectionTitle><div className="pain-grid">{content.pain.chips.map((t,i)=>{const Icon=painIcons[i];return <div className="pain-chip" key={t}><Icon size={20} aria-hidden="true"/>{t}</div>})}</div><p className="bridge">{content.pain.bridge}</p></div></section>
 <section className="section section--tint gallery" id="previas"><div className="content content--1180 section-flow"><SectionTitle lead="Confira páginas reais de diferentes assuntos do material.">Veja por dentro antes de escolher.</SectionTitle><ScrollRail label="Páginas reais dos atlas">{content.gallery.map(([name,title])=><figure className="gallery-card" key={name}><div className="gallery-item"><DeferredAsset name={name} alt={`Atlas visual: ${title}`} sizes="(max-width:560px) 76vw, 300px"/><figcaption>{title}</figcaption></div></figure>)}</ScrollRail></div></section>
 <section className="section mechanism"><div className="content content--1120 section-flow"><SectionTitle>Uma página visual para cada tema da revisão.</SectionTitle><div className="mechanism-example"><Asset name="atlas-7" alt="Atlas real de ventilação e trocas gasosas, com ilustração central e explicações" sizes="(max-width:560px) 220px, 210px"/><p>Ilustração, conceitos, diferenças e lembrete final. A explicação acompanha o que você está vendo.</p></div><div className="mechanism-grid">{content.mechanism.map(([title,text],i)=>{const Icon=mechanismIcons[i];return <article key={title}><span className="mechanism-icon"><Icon size={25} aria-hidden="true"/></span><h3>{i+1}. {title}</h3><p>{text}</p></article>})}</div><p className="mechanism-close">Abra o tema. Compare os conceitos. Retome a discussão.</p><CTA/></div></section>
 <section className="section mid-pitch"><div className="content content--1040 mid-pitch-grid"><div className="mid-pitch-media"><ProductComposition variant="pitch"/></div><div className="mid-pitch-copy"><h2>O assunto voltou na aula. Sua referência já está pronta.</h2><p>Dos efeitos dos fármacos aos sinais da monitorização, encontre uma página para retomar o conceito e organizar as perguntas que quer discutir.</p><CTA/></div></div></section>
 <section className="section audiences"><div className="content content--1040 section-flow"><SectionTitle>Para quem quer estudar e relacionar os conceitos.</SectionTitle><div className="audience-grid">{content.audiences.map(([title,text])=><article key={title}><span><Check size={17} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
 <section className="section section--tint receive"><div className="content content--1000 section-flow"><SectionTitle>Do preparo à recuperação, uma coleção para retomar os temas.</SectionTitle><div className="receive-media"><ProductComposition variant="collection"/></div><article className="receive-card"><p className="access-badge">+100 ATLAS VISUAIS</p><h3>{content.name}</h3><p>Uma referência visual para acompanhar seus estudos de cães e gatos.</p><ul>{content.benefits.map(t=><li key={t}><Check size={20} aria-hidden="true"/><span>{t}</span></li>)}</ul></article></div></section>
 <section className="section bonuses"><div className="content content--1120 section-flow"><header className="bonus-intro"><p>PARA IR ALÉM DA REVISÃO</p><h2>4 Super Bônus Exclusivos</h2><span><Gift size={17} aria-hidden="true"/>Receba gratuitamente ao adquirir o Plano Premium</span></header><div className="bonus-grid">{content.bonuses.map(b=><article className="bonus-card" key={b.id}><div className="bonus-card-top"><p className="bonus-num">BÔNUS {b.id}</p><BonusArt bonus={b}/></div><div className="bonus-card-body"><h3>{b.title}</h3><p className="bonus-subtitle">{b.subtitle}</p><p>{b.text}</p><div className="bonus-gain"><Check size={18} aria-hidden="true"/><span>{b.gain}</span></div><div className="bonus-price"><s>{money(b.price)}</s><strong>INCLUÍDO NO PREMIUM</strong></div></div></article>)}</div><aside className="bonus-summary-card" aria-label="Valor total dos bônus incluídos no Plano Premium"><p className="bonus-summary-total">Valor total dos bônus: <s>{money(totalBonusesValue)}</s></p><h3>OS 4 BÔNUS ESTÃO INCLUÍDOS NO PREMIUM</h3><p className="bonus-summary-sub">Escolha o Premium para receber os atlas e os quatro materiais de apoio.</p></aside></div></section>
 <section className="section offer" id="oferta"><div className="content content--1120 section-flow"><SectionTitle>Escolha como você quer estudar.</SectionTitle><div className="plans-grid"><PlanCard onBasic={()=>setPopup(true)}/><PlanCard premium onBasic={()=>setPopup(true)}/></div></div></section>
 <Testimonials/>
 <section className="section purchase-safety"><div className="content content--1000 safety-layout"><article className="guarantee-card"><ShieldCheck size={54} aria-hidden="true"/><h2>Escolha seu plano com garantia.</h2><div className="guarantee-days"><div><strong>{comercial.basic.guaranteeDays} dias</strong><span>Plano Básico</span></div><div><strong>{comercial.premium.guaranteeDays} dias</strong><span>Plano Premium</span></div></div><p>Você tem o prazo de garantia do plano escolhido para avaliar o material. O canal de suporte estará no checkout.</p></article><div className="safety-cards"><article><FileCheck2 size={30} aria-hidden="true"/><div><h3>Entrega digital em PDF</h3><p>Consulte em um leitor compatível ou imprima em A4 para estudar no papel.</p></div></article><article><BookOpen size={30} aria-hidden="true"/><div><h3>Material para estudo e revisão</h3><p>Use como apoio às aulas e discussões. A formação, a supervisão e a avaliação clínica continuam essenciais.</p></div></article></div></div></section>
 <section className="section section--tint faq"><div className="content content--780 section-flow"><SectionTitle>Perguntas frequentes</SectionTitle><div className="faq-list">{content.faqs.map(([q,a])=><details key={q}><summary>{q}<CircleHelp size={18} aria-hidden="true"/></summary><p>{a}</p></details>)}</div></div></section>
 <section className="closing"><div className="content content--780 closing-inner"><h2>{content.closing.title}</h2><p className="closing-tagline">{content.closing.tagline}</p><p className="closing-copy">{content.closing.text}</p><CTA/><small>Material digital em PDF. Cães e gatos.</small></div></section>
 </main><footer className="footer"><div className="footer-inner"><p>{content.name}</p><p>Material educacional independente. Não substitui formação, supervisão ou avaliação clínica individual.</p></div></footer>
 {popup&&<PremiumPopup onClose={()=>setPopup(false)}/>}</>;
}

