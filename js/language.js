'use strict';
const arTitles=['تنظيف الزجاج','تنظيف الفيلات والرياضات','تنظيف الشقق','تنظيف المكاتب والمحلات المهنية','التنظيف بعد الأشغال','معالجة الأرضيات','تنظيف ملاعب البادل والهياكل والزجاج','صيانة المسابح','بستنة الفيلات (خدمة إضافية)','التعقيم ومكافحة الحشرات'];
const arDescriptions=['تنظيف النوافذ والواجهات الزجاجية لإدخال المزيد من الضوء.','تنظيف دقيق لمساحات العيش والاستقبال.','منزل نظيف ومنعش، غرفة بعد غرفة.','مساحات عمل نظيفة ومريحة لاستقبالكم.','إزالة الغبار وتنظيف المكان بعد انتهاء الأشغال.','عناية مناسبة للحفاظ على نظافة الأرضيات.','تنظيف مخصص لملاعب البادل وتجهيزاتها.','تنظيف وصيانة حوض المسبح وسطح المياه.','خدمة إضافية للعناية بحديقة الفيلا.','تدخل مجهز ومناسب لاحتياجاتكم.'];
const arDetails=[['تنظيف النوافذ والواجهات الزجاجية','العناية بالآثار والتشطيبات','خدمة مناسبة للمساحة وسهولة الوصول'],['غرف العيش ومساحات الاستقبال','التراسات والمحيط حسب الطلب','تنظيم التدخل حسب حجم الفيلا أو الرياض'],['تنظيف غرف العيش','المطبخ والمرافق والأسطح حسب الحاجة','تنظيف ظرفي أو صيانة حسب الاتفاق'],['المكاتب وأسطح العمل','المساحات المشتركة والمرافق حسب الطلب','تنظيم التدخل مع فريقكم'],['شفط الغبار بعد الأشغال','تنظيف الأرضيات والأسطح المتاحة','تشطيبات حسب حالة الورش'],['تقييم نوع الأرضية','تنظيف آلي أو صيانة مناسبة','تحديد التلميع والحماية بعد التقييم'],['تنظيف الجدران الزجاجية للملعب','صيانة الهياكل والتجهيزات','تدخل مناسب لملعب البادل'],['إزالة الشوائب من السطح بالشبكة','تنظيف الحوض حسب الحاجة','تحديد نطاق الصيانة عند إعداد العرض'],['صيانة الأسيجة والمساحات الخضراء','العناية بحديقة الفيلا','خدمة إضافية تحدد عند الحجز'],['تقييم الحاجة إلى التعقيم أو المعالجة','معدات ووسائل حماية مناسبة','تأكيد شروط التدخل وتجهيز المكان']];
const translations={
 'Accueil':'الرئيسية','Services':'الخدمات','Padel Tennis':'البادل','Réalisations':'أعمالنا','Pourquoi nous ?':'لماذا نحن؟','Contact':'اتصل بنا','Aller au contenu':'الانتقال إلى المحتوى','Services de':'خدمات','Nettoyage':'التنظيف','Professionnel':'الاحترافي','La propreté qui brille':'نظافة تتألق','Marrakech et environs':'مراكش والنواحي','Service professionnel':'خدمة احترافية','Rapide':'سريعة','Soigné':'متقنة','WhatsApp':'واتساب','Demander un devis gratuit':'اطلب عرض سعر مجاني','Découvrir nos services':'اكتشف خدماتنا','Qualité garantie':'جودة مضمونة','Équipe expérimentée':'فريق ذو خبرة','Intervention rapide':'تدخل سريع','Devis gratuit':'عرض سعر مجاني','Nos Services':'خدماتنا','Un soin adapté à chaque espace':'عناية مناسبة لكل مساحة','Des prestations professionnelles pour votre intérieur et vos extérieurs.':'خدمات احترافية للمساحات الداخلية والخارجية.','Notre spécialité':'تخصصنا','Nettoyage professionnel de padel tennis, structures et vitres':'تنظيف احترافي لملاعب البادل والهياكل والزجاج','Spécialistes du nettoyage des terrains de padel et de leurs installations.':'متخصصون في تنظيف ملاعب البادل وتجهيزاتها.','Parois vitrées':'الجدران الزجاجية','Structures':'الهياكل','Terrains et installations':'الملاعب والتجهيزات','Demander un devis Padel':'اطلب عرض سعر للبادل','Comment ça marche ?':'كيف تعمل الخدمة؟','Votre prochain espace impeccable commence ici.':'نظافة مساحتكم تبدأ من هنا.','Contactez-nous':'تواصلوا معنا','sur WhatsApp':'عبر واتساب','Recevez un devis':'احصلوا على عرض سعر','rapide et gratuit':'سريع ومجاني','Intervention':'تدخل','professionnelle':'احترافي','Décrivez votre besoin et votre lieu d’intervention.':'وضحوا احتياجاتكم ومكان التدخل.','Une proposition adaptée à votre prestation.':'عرض مناسب للخدمة المطلوبة.','Notre équipe prend soin de votre espace.':'فريقنا يعتني بمساحتكم.','Le sens du détail':'اهتمام بالتفاصيل','Pourquoi nous':'لماذا','choisir ?':'تختاروننا؟','Travail soigné et professionnel':'عمل متقن واحترافي','Produits de qualité':'منتجات ذات جودة','Respect des délais':'احترام المواعيد','Équipe de confiance':'فريق موثوق','Résultats impeccables':'نتائج ممتازة','Nos réalisations':'أعمالنا','Notre savoir-faire':'خبرتنا','Les photos de nos interventions seront ajoutées ici prochainement.':'ستضاف صور تدخلاتنا الحقيقية هنا قريبا.','Une galerie de chantiers à venir':'معرض للأعمال قريبا','Demandez votre devis dès maintenant sur':'اطلبوا عرض السعر الآن عبر','Appel & WhatsApp Business':'اتصال وواتساب للأعمال','Intervention à Marrakech':'نتدخل في مراكش','et dans toutes les villes du Maroc':'وفي جميع مدن المغرب','Navigation':'روابط الموقع','Nos services':'خدماتنا','Pourquoi nous choisir ?':'لماذا تختاروننا؟','Nos spécialités':'تخصصاتنا','Parlons de votre projet':'لنتحدث عن مشروعكم','Voir ce service':'تفاصيل الخدمة','Réserver sur WhatsApp':'احجز عبر واتساب','Image illustrative générée par IA.':'صورة توضيحية مولدة بالذكاء الاصطناعي.','Illustrations générées par IA':'صور توضيحية مولدة بالذكاء الاصطناعي','ABDO NETTOYAGE ÉCLAT · Marrakech':'عبدو نتواياج إكلا · مراكش',
 'Un espace propre, sain et impeccable pour vos villas, riads, appartements, bureaux et locaux professionnels.':'مساحة نظيفة وصحية لفيلاتكم ورياضاتكم وشققكم ومكاتبكم ومحلاتكم المهنية.',
 'Devis gratuit. Précisez votre lieu, la surface et la date souhaitée sur WhatsApp. La réservation sera confirmée après échange avec notre équipe.':'عرض سعر مجاني. حددوا المكان والمساحة والتاريخ المطلوب عبر واتساب. يتم تأكيد الحجز بعد التواصل مع فريقنا.'
};
services.forEach(([title,description],i)=>{translations[title]=arTitles[i];translations[description]=arDescriptions[i];serviceDetails[i].forEach((value,j)=>translations[value]=arDetails[i][j]);});
let currentLanguage='fr';
Object.assign(translations,{
 'Les visuels sont des illustrations générées par IA ; ils ne constituent pas des photos de réalisations du client.':'الصور توضيحية مولدة بالذكاء الاصطناعي وليست صور تدخلات حقيقية للعميل.',
 'Villas et riads, vitres, sols, bureaux, padel, piscines et après chantier.':'الفيلات والرياضات والزجاج والأرضيات والمكاتب والبادل والمسابح والتنظيف بعد الأشغال.',
 'En attendant, découvrez ci-dessous les illustrations générées par IA.':'في الانتظار، اكتشفوا الصور التوضيحية المولدة بالذكاء الاصطناعي أدناه.',
 'Votre partenaire nettoyage à Marrakech.':'شريككم في النظافة بمراكش.',
 'Padel, structures et vitres':'البادل والهياكل والزجاج','Villas & riads':'الفيلات والرياضات','Bureaux & locaux professionnels':'المكاتب والمحلات المهنية','Vitres':'الزجاج','Padel':'البادل','Piscine':'المسابح',
 'ABDO NETTOYAGE ÉCLAT · Marrakech, Maroc':'عبدو نتواياج إكلا · مراكش، المغرب',
 'Fermer les détails du service':'إغلاق تفاصيل الخدمة','Retour en haut':'العودة إلى الأعلى','Nous contacter sur WhatsApp':'تواصلوا معنا عبر واتساب','Fermer l’image':'إغلاق الصورة'
});
const originalText=new WeakMap();
const originalLabels=new WeakMap();
const picker=document.querySelector('.language-picker'),languageToggle=picker.querySelector('.language-toggle'),options=document.querySelector('#language-options');
const languageBar=document.querySelector('.language-bar');
const desktopLanguage=window.matchMedia('(min-width: 768px)');
function positionLanguageControl(){
 const container=desktopLanguage.matches?document.querySelector('.header-inner'):document.querySelector('.hero');
 container.append(languageBar);
}
positionLanguageControl();
desktopLanguage.addEventListener('change',positionLanguageControl);
function translatePage(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  if(node.parentElement.closest('script,style,.language-picker,svg'))continue;
  const text=node.nodeValue.trim();if(!text)continue;
  if(!originalText.has(node))originalText.set(node,node.nodeValue);
  const original=originalText.get(node),key=original.trim();
  node.nodeValue=currentLanguage==='ar'&&translations[key]?original.replace(key,translations[key]):original;
 }
 document.querySelectorAll('[aria-label]').forEach(element=>{
  if(element.closest('.language-picker'))return;
  if(!originalLabels.has(element))originalLabels.set(element,element.getAttribute('aria-label'));
  const original=originalLabels.get(element);
  let translated=translations[original];
  if(original.startsWith('Voir les détails : '))translated='عرض التفاصيل: '+(translations[original.slice(19)]||original.slice(19));
  element.setAttribute('aria-label',currentLanguage==='ar'&&translated?translated:original);
 });
}
function setLanguage(language){
 currentLanguage=language;document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 languageToggle.querySelector('img').src=`assets/icons/flag-${language==='ar'?'ma':'fr'}.svg`;
 languageToggle.querySelector('span').textContent=language.toUpperCase();
 languageToggle.setAttribute('aria-label',language==='ar'?'تغيير اللغة':'Changer de langue');
 translatePage();
 document.querySelectorAll('[data-wa],[data-service]').forEach(link=>{
  if(language==='ar')link.href=base+encodeURIComponent('السلام عليكم عبدو نتواياج إكلا، أريد عرض سعر مجاني لخدمة '+(link.dataset.service?'تنظيف ملاعب البادل والهياكل والزجاج':'التنظيف')+'.');
  else link.href=wa(link.dataset.service);
 });
 try{localStorage.setItem('abdo-language',language);}catch{}
 options.hidden=true;languageToggle.setAttribute('aria-expanded','false');
}
languageToggle.addEventListener('click',()=>{options.hidden=!options.hidden;languageToggle.setAttribute('aria-expanded',String(!options.hidden));});
options.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
document.addEventListener('click',event=>{if(!picker.contains(event.target)){options.hidden=true;languageToggle.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!options.hidden){options.hidden=true;languageToggle.setAttribute('aria-expanded','false');languageToggle.focus();}});
// Details are created again on every opening; translate their fresh text nodes.
const serviceContentObserver=new MutationObserver(()=>{
 if(currentLanguage!=='ar')return;
 serviceContentObserver.disconnect();translatePage();
 const title=serviceDialog.querySelector('h2').textContent;
 serviceDialog.querySelector('.service-dialog-reserve').href=base+encodeURIComponent(`السلام عليكم عبدو نتواياج إكلا، أريد حجز خدمة: ${title}. المرجو إرسال عرض سعر مجاني وتأكيد التوفر. المكان: … المساحة والتفاصيل: … التاريخ المطلوب: …`);
 serviceContentObserver.observe(serviceDialog,{childList:true,subtree:true});
});
serviceContentObserver.observe(serviceDialog,{childList:true,subtree:true});
let savedLanguage='fr';try{savedLanguage=localStorage.getItem('abdo-language')==='ar'?'ar':'fr';}catch{}
setLanguage(savedLanguage);
