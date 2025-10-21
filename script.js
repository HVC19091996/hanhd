
const texts = {
  vi: {bannerTitle:"Nuacid - Chất lượng cho đàn vật nuôi khỏe mạnh", bannerDesc:"Thức ăn chăn nuôi dinh dưỡng cao, an toàn, hiệu quả.", aboutTitle:"Giới thiệu về Nuacid", aboutDesc:"Nuacid chuyên cung cấp các sản phẩm thức ăn chăn nuôi chất lượng cao, giúp vật nuôi phát triển khỏe mạnh, tăng năng suất và hiệu quả kinh tế. Với công nghệ sản xuất hiện đại, chúng tôi cam kết mang đến những sản phẩm an toàn, dinh dưỡng và đáng tin cậy cho mọi trang trại.", productsTitle:"Sản phẩm nổi bật", contactTitle:"Liên hệ với chúng tôi", phone:"Điện thoại: 0879 503 416", email:"Email: info@nuacid.vn", address:"Địa chỉ: 123 Đường Nông Nghiệp, TP. Hải Dương"},
  en: {bannerTitle:"Nuacid - Quality for Healthy Livestock", bannerDesc:"High-nutrition, safe, and effective animal feed.", aboutTitle:"About Nuacid", aboutDesc:"Nuacid provides high-quality animal feed products to help livestock grow healthy, increase productivity and economic efficiency. With modern production technology, we are committed to providing safe, nutritious, and reliable products for every farm.", productsTitle:"Featured Products", contactTitle:"Contact Us", phone:"Phone: 0879 503 416", email:"Email: info@nuacid.vn", address:"Address: 123 Agricultural Road, Hai Duong City"},
  cn: {bannerTitle:"Nuacid - 健康畜牧品质保证", bannerDesc:"高营养、安全、高效的动物饲料。", aboutTitle:"关于Nuacid", aboutDesc:"Nuacid 提供高品质的动物饲料，帮助牲畜健康成长，提高生产力和经济效益。借助现代生产技术，我们承诺为每个农场提供安全、营养、可靠的产品。", productsTitle:"特色产品", contactTitle:"联系我们", phone:"电话: 0879 503 416", email:"邮箱: info@nuacid.vn", address:"地址: 海阳农路123号"}
};

function setLanguage(lang){
  document.getElementById('bannerTitle').innerText = texts[lang].bannerTitle;
  document.getElementById('bannerDesc').innerText = texts[lang].bannerDesc;
  document.getElementById('aboutTitle').innerText = texts[lang].aboutTitle;
  document.getElementById('aboutDesc').innerText = texts[lang].aboutDesc;
  document.getElementById('productsTitle').innerText = texts[lang].productsTitle;
  document.getElementById('contactTitle').innerText = texts[lang].contactTitle;
  document.getElementById('phone').innerText = texts[lang].phone;
  document.getElementById('email').innerText = texts[lang].email;
  document.getElementById('address').innerText = texts[lang].address;
}

document.getElementById('languageSelect').addEventListener('change', function(){
  setLanguage(this.value);
});

setLanguage('vi');

const bannerSwiper = new Swiper('.banner-swiper',{loop:true,autoplay:{delay:4000},pagination:{el:'.swiper-pagination',clickable:true}});
const productSwiper = new Swiper('.product-swiper',{slidesPerView:4,spaceBetween:30,loop:true,navigation:{nextEl:'.swiper-button-next',prevEl:'.swiper-button-prev'},breakpoints:{480:{slidesPerView:1},768:{slidesPerView:2},1024:{slidesPerView:3},1200:{slidesPerView:4}}});
const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting) entry.target.classList.add('visible');});},{threshold:0.2});
faders.forEach(fader=>observer.observe(fader));
