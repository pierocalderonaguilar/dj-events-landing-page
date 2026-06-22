window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('loader').classList.add('hidden'),1000)});
document.getElementById('year').textContent=new Date().getFullYear();

const sidebar=document.getElementById('sidebar');
const sidebarToggle=document.getElementById('sidebarToggle');
const sidebarOverlay=document.getElementById('sidebarOverlay');
sidebarToggle.addEventListener('click',()=>{
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('active');
  const icon=sidebarToggle.querySelector('i');
  icon.className=sidebar.classList.contains('open')?'fas fa-times':'fas fa-bars';
});
sidebarOverlay.addEventListener('click',()=>{
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
  sidebarToggle.querySelector('i').className='fas fa-bars';
});
document.querySelectorAll('.sidebar-nav a').forEach(a=>{
  a.addEventListener('click',()=>{
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    sidebarToggle.querySelector('i').className='fas fa-bars';
  });
});

const revealObserver=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
  });
});

const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-item').forEach(item=>{
  item.addEventListener('click',()=>{lightboxImg.src=item.querySelector('img').src;lightbox.classList.add('active');document.body.style.overflow='hidden'});
});
document.getElementById('lightboxClose').addEventListener('click',()=>{lightbox.classList.remove('active');document.body.style.overflow=''});
lightbox.addEventListener('click',(e)=>{if(e.target===lightbox){lightbox.classList.remove('active');document.body.style.overflow=''}});

let currentTestimonial=0;
const track=document.getElementById('testimonialsTrack');
const testimonialCards=document.querySelectorAll('.testimonial-card');
function getVisibleCards(){if(window.innerWidth<=768)return 1;if(window.innerWidth<=1200)return 2;return 3}
function updateCarousel(){
  const visible=getVisibleCards();
  const maxIndex=Math.max(0,testimonialCards.length-visible);
  if(currentTestimonial>maxIndex)currentTestimonial=maxIndex;
  const cardWidth=100/visible;
  track.style.transform=`translateX(-${currentTestimonial*cardWidth}%)`;
}
document.getElementById('prevTestimonial').addEventListener('click',()=>{if(currentTestimonial>0){currentTestimonial--;updateCarousel()}});
document.getElementById('nextTestimonial').addEventListener('click',()=>{const visible=getVisibleCards();const maxIndex=testimonialCards.length-visible;if(currentTestimonial<maxIndex){currentTestimonial++;updateCarousel()}});
window.addEventListener('resize',updateCarousel);

function updateQuote(){
  const hours=parseInt(document.getElementById('wHours').value)||0;
  const guests=parseInt(document.getElementById('wGuests').value)||0;
  const basePrice=500;
  const extraHours=Math.max(0,hours-4)*100;
  const extraGuests=guests>100?Math.floor((guests-100)/50)*50:0;
  const total=basePrice+extraHours+extraGuests;
  document.getElementById('calcHours').textContent=`S/ ${extraHours}`;
  document.getElementById('calcGuests').textContent=`S/ ${extraGuests}`;
  document.getElementById('calcTotal').textContent=`S/ ${total}`;
  document.getElementById('summaryTotal').textContent=`S/ ${total}`;
  document.getElementById('summaryDeposit').textContent=`S/ ${Math.floor(total*0.3)}`;
}
document.getElementById('wHours').addEventListener('input',updateQuote);
document.getElementById('wGuests').addEventListener('input',updateQuote);

let currentStep=1;
let selectedDate=null;
let selectedPayment=null;

function goToStep(step){
  document.querySelectorAll('.wizard-step').forEach(s=>{
    s.classList.remove('active','completed');
    const stepNum=parseInt(s.dataset.step);
    if(stepNum<step)s.classList.add('completed');
    if(stepNum===step)s.classList.add('active');
  });
  document.querySelectorAll('.wizard-content').forEach(c=>c.classList.remove('active'));
  document.getElementById('step-'+step).classList.add('active');
  currentStep=step;
}

document.getElementById('nextStep1').addEventListener('click',()=>{
  const name=document.getElementById('wName').value;
  const phone=document.getElementById('wPhone').value;
  const email=document.getElementById('wEmail').value;
  const event=document.getElementById('wEvent').value;
  const district=document.getElementById('wDistrict').value;
  const guests=document.getElementById('wGuests').value;
  const hours=document.getElementById('wHours').value;
  if(!name||!phone||!email||!event||!district||!guests||!hours){alert('Por favor completa todos los campos obligatorios.');return}
  goToStep(2);
});
document.getElementById('prevStep2').addEventListener('click',()=>goToStep(1));
document.getElementById('nextStep2').addEventListener('click',()=>{
  if(!selectedDate){alert('Por favor selecciona una fecha disponible.');return}
  document.getElementById('summaryDate').textContent=selectedDate;
  document.getElementById('summaryEvent').textContent=document.getElementById('wEvent').options[document.getElementById('wEvent').selectedIndex].text;
  goToStep(3);
});
document.getElementById('prevStep3').addEventListener('click',()=>goToStep(2));

document.querySelectorAll('.payment-card').forEach(card=>{
  card.addEventListener('click',()=>{
    document.querySelectorAll('.payment-card').forEach(c=>c.classList.remove('selected'));
    card.classList.add('selected');
    selectedPayment=card.dataset.method;
  });
});

document.getElementById('confirmBooking').addEventListener('click',()=>{
  if(!selectedPayment){alert('Por favor selecciona un método de pago.');return}
  document.getElementById('bookingSuccess').classList.add('show');
  setTimeout(()=>{
    document.getElementById('bookingSuccess').classList.remove('show');
    document.querySelectorAll('.payment-card').forEach(c=>c.classList.remove('selected'));
    selectedPayment=null;
    goToStep(1);
    ['wName','wPhone','wEmail','wDistrict','wDetails'].forEach(id=>document.getElementById(id).value='');
    document.getElementById('wEvent').value='';
    document.getElementById('wGuests').value='';
    document.getElementById('wHours').value='';
    document.getElementById('wDate').value='';
    updateQuote();
  },4000);
});

const monthNames=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const dayNames=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
let currentDate=new Date();
const reservations={};

function generateReservations(year,month){
  const key=`${year}-${month}`;
  if(!reservations[key]){
    reservations[key]={};
    const daysInMonth=new Date(year,month+1,0).getDate();
    for(let i=1;i<=daysInMonth;i++){
      const rand=Math.random();
      if(rand<0.12)reservations[key][i]='reserved';
      else if(rand<0.22)reservations[key][i]='pending';
      else reservations[key][i]='available';
    }
  }
  return reservations[key];
}

function renderCalendar(){
  const year=currentDate.getFullYear();
  const month=currentDate.getMonth();
  document.getElementById('calendarMonth').textContent=`${monthNames[month]} ${year}`;
  const grid=document.getElementById('calendarGrid');
  grid.innerHTML='';
  dayNames.forEach(d=>{const el=document.createElement('div');el.className='cal-day-name';el.textContent=d;grid.appendChild(el)});
  const firstDay=new Date(year,month,1).getDay();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const res=generateReservations(year,month);
  for(let i=0;i<firstDay;i++){const el=document.createElement('div');el.className='cal-day empty';grid.appendChild(el)}
  const today=new Date();
  for(let i=1;i<=daysInMonth;i++){
    const el=document.createElement('div');
    el.className='cal-day';
    el.textContent=i;
    const date=new Date(year,month,i);
    if(date<new Date(today.getFullYear(),today.getMonth(),today.getDate())){el.classList.add('disabled')}
    else{
      const status=res[i]||'available';
      el.classList.add(status);
      el.addEventListener('click',()=>{
        if(status==='reserved')return;
        document.querySelectorAll('.cal-day.selected').forEach(s=>s.classList.remove('selected'));
        el.classList.add('selected');
        selectedDate=`${i} de ${monthNames[month]} de ${year}`;
      });
    }
    grid.appendChild(el);
  }
}
renderCalendar();
document.getElementById('prevMonth').addEventListener('click',()=>{currentDate.setMonth(currentDate.getMonth()-1);renderCalendar()});
document.getElementById('nextMonth').addEventListener('click',()=>{currentDate.setMonth(currentDate.getMonth()+1);renderCalendar()});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',(e)=>{
    const target=document.querySelector(a.getAttribute('href'));
    if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}
  });
});
