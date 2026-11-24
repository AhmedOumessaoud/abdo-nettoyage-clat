'use strict';
const services = [
 ['Nettoyage de vitres','Des vitres et baies vitrées propres, pour laisser entrer la lumière.','window'],
 ['Nettoyage de villas & riads','Un nettoyage attentif des espaces de vie et de réception.','home'],
 ["Nettoyage d’appartements",'Un intérieur frais et soigné, pièce après pièce.','building'],
 ['Nettoyage de bureaux & locaux professionnels','Des espaces de travail propres et accueillants.','building'],
 ['Nettoyage après chantier','Retrait des poussières et nettoyage après vos travaux.','sparkles'],
 ['Traitement des sols','Un soin adapté pour retrouver des sols propres et entretenus.','sparkles'],
 ['Nettoyage de padel tennis, structures et vitres','Un nettoyage dédié aux courts et à leurs installations.','racket'],
 ['Entretien de piscine','Nettoyage et entretien de votre bassin et de sa surface.','waves'],
 ['Jardinage villa (extra / service extra)','Un service complémentaire pour prendre soin de votre jardin.','leaf'],
 ['Désinfection & traitement anti-nuisibles','Une intervention équipée, adaptée à votre besoin.','shield']
];
const base = 'https://wa.me/212657146501?text=';
const general = 'Bonjour ABDO NETTOYAGE ÉCLAT, je souhaite demander un devis gratuit pour une prestation de nettoyage.';
function wa(service) { return base + encodeURIComponent(service ? `Bonjour ABDO NETTOYAGE ÉCLAT, je souhaite demander un devis gratuit pour : ${service}.` : general); }
const grid = document.querySelector('#services-grid');
const serviceDetails = [
 ['Nettoyage des vitres et baies vitrées', 'Soin des traces et finitions', 'Prestation adaptée à la surface et à l’accès'],
 ['Pièces de vie et espaces de réception', 'Terrasses et abords selon votre demande', 'Organisation selon la taille de votre villa ou riad'],
 ['Nettoyage des pièces de vie', 'Cuisine, sanitaires et surfaces selon vos besoins', 'Prestation ponctuelle ou entretien à discuter'],
 ['Bureaux et surfaces de travail', 'Espaces communs et sanitaires selon la demande', 'Organisation de l’intervention avec votre équipe'],
 ['Aspiration des poussières après travaux', 'Nettoyage des sols et surfaces accessibles', 'Finitions adaptées à l’état du chantier'],
 ['Évaluation du type de revêtement', 'Nettoyage mécanique ou entretien adapté', 'Lustrage et protection à définir après évaluation'],
 ['Nettoyage des parois vitrées du court', 'Entretien des structures et installations', 'Intervention adaptée au terrain de padel'],
 ['Retrait des débris en surface avec une épuisette', 'Nettoyage du bassin selon les besoins', 'Périmètre d’entretien à préciser lors du devis'],
 ['Entretien des haies et des espaces verts', 'Soin du jardin de votre villa', 'Service extra à préciser lors de la réservation'],
 ['Évaluation du besoin de désinfection ou de traitement', 'Intervention avec matériel et protections adaptés', 'Modalités et préparation des lieux à confirmer']
];
const serviceDialog = document.createElement('dialog');
serviceDialog.className = 'service-dialog';
serviceDialog.setAttribute('aria-labelledby', 'service-dialog-title');
serviceDialog.innerHTML = `<div class="service-dialog-panel"><button type="button" class="service-dialog-close" aria-label="Fermer les détails du service"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><img class="service-dialog-image" alt=""><div class="service-dialog-copy"><span class="service-dialog-label">ABDO NETTOYAGE ÉCLAT · Marrakech</span><h2 id="service-dialog-title"></h2><p class="service-dialog-description"></p><ul class="service-dialog-details"></ul><p class="service-dialog-note">Devis gratuit. Précisez votre lieu, la surface et la date souhaitée sur WhatsApp. La réservation sera confirmée après échange avec notre équipe.</p><a class="button whatsapp service-dialog-reserve" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#whatsapp"/></svg>Réserver sur WhatsApp</a><p class="service-dialog-illustration">Image illustrative générée par IA.</p></div></div>`;
document.body.append(serviceDialog);
let serviceTrigger = null;
function reservationUrl(title) {
 return base + encodeURIComponent(`Bonjour ABDO NETTOYAGE ÉCLAT, je souhaite réserver le service : ${title}. Merci de m’envoyer un devis gratuit et de confirmer vos disponibilités. Lieu d’intervention : … Surface / détails : … Date souhaitée : …`);
}
function openService(index, trigger) {
 const [title, description] = services[index];
 const photo = serviceDialog.querySelector('.service-dialog-image');
 photo.src = `assets/images/generated/service-${index + 1}.webp`;
 photo.alt = `Illustration générée par IA : ${title}`;
 serviceDialog.querySelector('h2').textContent = title;
 serviceDialog.querySelector('.service-dialog-description').textContent = description;
 const list = serviceDialog.querySelector('ul');
 list.replaceChildren(...serviceDetails[index].map(text => {const li = document.createElement('li');li.textContent = text;return li;}));
 serviceDialog.querySelector('.service-dialog-reserve').href = reservationUrl(title);
 serviceTrigger = trigger;
 serviceDialog.showModal();
 serviceDialog.scrollTop = 0;
 document.body.classList.add('service-modal-open');
 serviceDialog.querySelector('.service-dialog-close').focus({preventScroll:true});
}
serviceDialog.querySelector('.service-dialog-close').addEventListener('click', () => serviceDialog.close());
serviceDialog.addEventListener('click', event => {
 if (event.target === serviceDialog) {
  const box = serviceDialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) serviceDialog.close();
 }
});
serviceDialog.addEventListener('close', () => {
 document.body.classList.remove('service-modal-open');
 if (serviceTrigger) serviceTrigger.focus({preventScroll:true});
});
services.forEach(([title, description, icon], i) => {
 const card = document.createElement('article');
 card.className = 'service-card' + (i === 6 ? ' featured' : '');
 card.innerHTML = `<img src="assets/images/generated/service-${i+1}.webp" width="260" height="180" loading="lazy" alt="Illustration générée par IA : ${title}"><span class="service-icon"><svg aria-hidden="true"><use href="#${icon}"/></svg></span><div class="service-body"><h3>${title}</h3><p>${description}</p><button type="button" class="service-open" aria-label="Voir les détails : ${title}" aria-haspopup="dialog">Voir ce service</button></div>`;
 const opener = card.querySelector('.service-open');
 opener.addEventListener('click', () => openService(i, opener));
 grid.append(card);
});
document.querySelectorAll('[data-wa], [data-service]').forEach(link => {link.href = wa(link.dataset.service); link.target = '_blank'; link.rel = 'noopener noreferrer';});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Ouvrir le menu');}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
const dialog = document.querySelector('#lightbox');
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{dialog.querySelector('img').src=button.dataset.image;dialog.querySelector('img').alt=button.dataset.caption;dialog.querySelector('figcaption').textContent=button.dataset.caption;dialog.showModal();}));
document.querySelector('.close-lightbox').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
const backTop=document.querySelector('.back-top');
window.addEventListener('scroll',()=>{backTop.hidden=window.scrollY<600;},{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
document.querySelector('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.service-card,.steps article,.gallery-placeholder').forEach(el=>{el.classList.add('reveal');observer.observe(el);});}
