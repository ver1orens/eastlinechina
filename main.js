document.addEventListener("DOMContentLoaded",()=>{
  document.body.classList.add("reveal-ready");
  document.querySelectorAll("main section, main article, .hero-img, .reassurance-note").forEach((el,i)=>{
    el.classList.add("reveal");
    el.style.transitionDelay=(Math.min(i%5,4)*70)+"ms";
  });
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

  const menu=document.querySelector(".menu"),nav=document.querySelector("header nav");
  if(menu&&nav){
    const closeMenu=()=>{
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded","false");
      menu.setAttribute("aria-label","Открыть меню");
    };
    menu.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      menu.setAttribute("aria-expanded",String(open));
      menu.setAttribute("aria-label",open?"Закрыть меню":"Открыть меню");
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
    document.addEventListener("click",e=>{
      if(nav.classList.contains("open")&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();
    });
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});
    window.addEventListener("resize",()=>{if(window.innerWidth>760)closeMenu();});
  }

  const y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
  const form=document.getElementById("requestForm");
  if(form)form.addEventListener("submit",e=>{
    e.preventDefault();const d=new FormData(form);
    const subject=encodeURIComponent("Заявка на поставку из Китая");
    const body=encodeURIComponent(`Имя: ${d.get("name")}\nКонтакт: ${d.get("contact")}\nКатегория: ${d.get("category")}\nОписание: ${d.get("details")||"Не указано"}`);
    const message=document.getElementById("formMessage");
    if(message)message.textContent="Открываем почтовое приложение. Не забудьте заменить hello@example.com в js/main.js на вашу почту.";
    location.href=`mailto:hello@example.com?subject=${subject}&body=${body}`;
  });
});
