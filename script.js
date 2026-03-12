// ==========================
// DARK MODE
// ==========================
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("mode", "dark");
  } else {
    localStorage.setItem("mode", "light");
  }
}

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
}


// ==========================
// LANGUAGE
// ==========================
function toggleLanguage() {
  if (localStorage.getItem("lang") === "ar") {
    localStorage.setItem("lang", "en");
  } else {
    localStorage.setItem("lang", "ar");
  }

  location.reload();
}

function applyLanguage() {
  const lang = localStorage.getItem("lang");

  if (lang === "ar") {
    document.body.dir = "rtl";

    const navHome = document.getElementById("navHome");
    if (navHome) navHome.textContent = "الرئيسية";

    const navMore = document.getElementById("navMore");
    if (navMore) navMore.textContent = "المزيد";

    const servicesTitle = document.getElementById("servicesTitle");
    if (servicesTitle) servicesTitle.textContent = "خدماتنا";

    const galleryTitle = document.getElementById("galleryTitle");
    if (galleryTitle) galleryTitle.textContent = "المعرض";

    const featuresTitle = document.getElementById("featuresTitle");
    if (featuresTitle) featuresTitle.textContent = "مميزات الفندق";

    const feature1Title = document.getElementById("feature1Title");
    if (feature1Title) feature1Title.textContent = "غرف مريحة";

    const feature1Text = document.getElementById("feature1Text");
    if (feature1Text) feature1Text.textContent = "لكل كلب مساحة نظيفة وآمنة ومريحة للراحة.";

    const feature2Title = document.getElementById("feature2Title");
    if (feature2Title) feature2Title.textContent = "طاقم مدرب";

    const feature2Text = document.getElementById("feature2Text");
    if (feature2Text) feature2Text.textContent = "فريقنا مدرب على العناية بالكلاب بطريقة احترافية.";

    const feature3Title = document.getElementById("feature3Title");
    if (feature3Title) feature3Title.textContent = "بيئة نظيفة";

    const feature3Text = document.getElementById("feature3Text");
    if (feature3Text) feature3Text.textContent = "يتم تنظيف الفندق بانتظام للحفاظ على صحة وسلامة الحيوانات.";

    const contactTitle = document.getElementById("contactTitle");
    if (contactTitle) contactTitle.textContent = "التواصل / الحجز";

    const formTitle = document.getElementById("formTitle");
    if (formTitle) formTitle.textContent = "نموذج الحجز";

    const formText = document.getElementById("formText");
    if (formText) formText.textContent = "يرجى تعبئة المعلومات التالية لحجز مكان لكلبك.";

    const labelName = document.getElementById("labelName");
    if (labelName) labelName.textContent = "الاسم الكامل";

    const labelEmail = document.getElementById("labelEmail");
    if (labelEmail) labelEmail.textContent = "البريد الإلكتروني";

    const labelDog = document.getElementById("labelDog");
    if (labelDog) labelDog.textContent = "اسم الكلب";

    const labelDate = document.getElementById("labelDate");
    if (labelDate) labelDate.textContent = "تاريخ الحجز";

    const labelMessage = document.getElementById("labelMessage");
    if (labelMessage) labelMessage.textContent = "ملاحظات إضافية";

    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) submitBtn.textContent = "احجز الآن";

    const contactUsTitle = document.getElementById("contactUsTitle");
    if (contactUsTitle) contactUsTitle.textContent = "تواصل معنا";

    const contactUsText = document.getElementById("contactUsText");
    if (contactUsText) contactUsText.textContent = "يمكنك التواصل مع Loving Homes عبر الهاتف أو البريد الإلكتروني أو زيارة الفندق.";

    const phoneTitle = document.getElementById("phoneTitle");
    if (phoneTitle) phoneTitle.textContent = "الهاتف";

    const emailTitle = document.getElementById("emailTitle");
    if (emailTitle) emailTitle.textContent = "البريد الإلكتروني";

    const locationTitle = document.getElementById("locationTitle");
    if (locationTitle) locationTitle.textContent = "الموقع";
const subscriptionsTitle = document.getElementById("subscriptionsTitle");
if (subscriptionsTitle) subscriptionsTitle.textContent = "الاشتراكات";

const plan1Title = document.getElementById("plan1Title");
if (plan1Title) plan1Title.textContent = "الخطة الأساسية";

const plan1Text = document.getElementById("plan1Text");
if (plan1Text) plan1Text.textContent = "إقامة لمدة أسبوع لكلبك.";

const plan1Btn = document.getElementById("plan1Btn");
if (plan1Btn) plan1Btn.textContent = "اختر الخطة";

const plan2Title = document.getElementById("plan2Title");
if (plan2Title) plan2Title.textContent = "الخطة المتوسطة";

const plan2Text = document.getElementById("plan2Text");
if (plan2Text) plan2Text.textContent = "إقامة لمدة أسبوعين مع رعاية يومية.";

const plan2Btn = document.getElementById("plan2Btn");
if (plan2Btn) plan2Btn.textContent = "اختر الخطة";

const plan3Title = document.getElementById("plan3Title");
if (plan3Title) plan3Title.textContent = "الخطة المميزة";

const plan3Text = document.getElementById("plan3Text");
if (plan3Text) plan3Text.textContent = "إقامة لمدة شهر مع رعاية كاملة وأنشطة.";

const plan3Btn = document.getElementById("plan3Btn");
if (plan3Btn) plan3Btn.textContent = "اختر الخطة";
const welcomeTitle = document.getElementById("welcomeTitle");
if (welcomeTitle) welcomeTitle.textContent = "مرحبًا بكم في Loving Homes";

const welcomeText = document.getElementById("welcomeText");
if (welcomeText) welcomeText.textContent = "نحن نوفر مكانًا آمنًا ونظيفًا ومريحًا لكلبك أثناء غيابك.";

const aboutTitle = document.getElementById("aboutTitle");
if (aboutTitle) aboutTitle.textContent = "من نحن";

const aboutText = document.getElementById("aboutText");
if (aboutText) aboutText.textContent = "Loving Homes هو فندق متخصص للكلاب يقدم رعاية عالية الجودة وبيئة مريحة للحيوانات الأليفة.";

const exploreTitle = document.getElementById("exploreTitle");
if (exploreTitle) exploreTitle.textContent = "استكشف موقعنا";

const servicesCardTitle = document.getElementById("servicesCardTitle");
if (servicesCardTitle) servicesCardTitle.textContent = "خدماتنا";

const servicesCardText = document.getElementById("servicesCardText");
if (servicesCardText) servicesCardText.textContent = "اضغط على الصورة لمعرفة المزيد عن الإقامة والرعاية اليومية والأنشطة.";

const featuresCardTitle = document.getElementById("featuresCardTitle");
if (featuresCardTitle) featuresCardTitle.textContent = "مميزات الفندق";

const featuresCardText = document.getElementById("featuresCardText");
if (featuresCardText) featuresCardText.textContent = "اضغط على الصورة لرؤية أهم مميزات الفندق مثل الغرف النظيفة والطاقم المدرب.";

const galleryCardTitle = document.getElementById("galleryCardTitle");
if (galleryCardTitle) galleryCardTitle.textContent = "المعرض";

const galleryCardText = document.getElementById("galleryCardText");
if (galleryCardText) galleryCardText.textContent = "اضغط على الصورة لعرض المزيد من صور الكلاب وبيئة الفندق.";

  } else {
    document.body.dir = "ltr";

    const navHome = document.getElementById("navHome");
    if (navHome) navHome.textContent = "Home";

    const navMore = document.getElementById("navMore");
    if (navMore) navMore.textContent = "More";

    const servicesTitle = document.getElementById("servicesTitle");
    if (servicesTitle) servicesTitle.textContent = "Our Services";

    const galleryTitle = document.getElementById("galleryTitle");
    if (galleryTitle) galleryTitle.textContent = "Gallery";

    const featuresTitle = document.getElementById("featuresTitle");
    if (featuresTitle) featuresTitle.textContent = "Hotel Features";

    const feature1Title = document.getElementById("feature1Title");
    if (feature1Title) feature1Title.textContent = "Comfortable Rooms";

    const feature1Text = document.getElementById("feature1Text");
    if (feature1Text) feature1Text.textContent = "Each dog has a clean, safe and comfortable space to rest.";

    const feature2Title = document.getElementById("feature2Title");
    if (feature2Title) feature2Title.textContent = "Trained Staff";

    const feature2Text = document.getElementById("feature2Text");
    if (feature2Text) feature2Text.textContent = "Our staff are trained to care for dogs in a professional way.";

    const feature3Title = document.getElementById("feature3Title");
    if (feature3Title) feature3Title.textContent = "Clean Environment";

    const feature3Text = document.getElementById("feature3Text");
    if (feature3Text) feature3Text.textContent = "The hotel is cleaned regularly to keep pets healthy and safe.";

    const contactTitle = document.getElementById("contactTitle");
    if (contactTitle) contactTitle.textContent = "Contact / Booking";

    const formTitle = document.getElementById("formTitle");
    if (formTitle) formTitle.textContent = "Booking Form";

    const formText = document.getElementById("formText");
    if (formText) formText.textContent = "Please fill in the information below to book a place for your dog.";

    const labelName = document.getElementById("labelName");
    if (labelName) labelName.textContent = "Full Name";

    const labelEmail = document.getElementById("labelEmail");
    if (labelEmail) labelEmail.textContent = "Email Address";

    const labelDog = document.getElementById("labelDog");
    if (labelDog) labelDog.textContent = "Dog Name";

    const labelDate = document.getElementById("labelDate");
    if (labelDate) labelDate.textContent = "Booking Date";

    const labelMessage = document.getElementById("labelMessage");
    if (labelMessage) labelMessage.textContent = "Additional Notes";

    const submitBtn = document.getElementById("submitBtn");
    if (submitBtn) submitBtn.textContent = "Book Now";

    const contactUsTitle = document.getElementById("contactUsTitle");
    if (contactUsTitle) contactUsTitle.textContent = "Contact Us";

    const contactUsText = document.getElementById("contactUsText");
    if (contactUsText) contactUsText.textContent = "You can contact Loving Homes by phone, email or by visiting our hotel.";

    const phoneTitle = document.getElementById("phoneTitle");
    if (phoneTitle) phoneTitle.textContent = "Phone";

    const emailTitle = document.getElementById("emailTitle");
    if (emailTitle) emailTitle.textContent = "Email";

    const locationTitle = document.getElementById("locationTitle");
    if (locationTitle) locationTitle.textContent = "Location";
    const subscriptionsTitle = document.getElementById("subscriptionsTitle");
if (subscriptionsTitle) subscriptionsTitle.textContent = "Subscriptions";

const plan1Title = document.getElementById("plan1Title");
if (plan1Title) plan1Title.textContent = "Basic Plan";

const plan1Text = document.getElementById("plan1Text");
if (plan1Text) plan1Text.textContent = "1 week stay for your dog.";

const plan1Btn = document.getElementById("plan1Btn");
if (plan1Btn) plan1Btn.textContent = "Choose Plan";

const plan2Title = document.getElementById("plan2Title");
if (plan2Title) plan2Title.textContent = "Standard Plan";

const plan2Text = document.getElementById("plan2Text");
if (plan2Text) plan2Text.textContent = "2 weeks stay with daily care.";

const plan2Btn = document.getElementById("plan2Btn");
if (plan2Btn) plan2Btn.textContent = "Choose Plan";

const plan3Title = document.getElementById("plan3Title");
if (plan3Title) plan3Title.textContent = "Premium Plan";

const plan3Text = document.getElementById("plan3Text");
if (plan3Text) plan3Text.textContent = "1 month stay with full care and activities.";

const plan3Btn = document.getElementById("plan3Btn");
if (plan3Btn) plan3Btn.textContent = "Choose Plan";
const welcomeTitle = document.getElementById("welcomeTitle");
if (welcomeTitle) welcomeTitle.textContent = "Welcome to Loving Homes";

const welcomeText = document.getElementById("welcomeText");
if (welcomeText) welcomeText.textContent = "We provide a safe, clean and caring place for your dog while you are away.";

const aboutTitle = document.getElementById("aboutTitle");
if (aboutTitle) aboutTitle.textContent = "About Us";

const aboutText = document.getElementById("aboutText");
if (aboutText) aboutText.textContent = "Loving Homes is a professional dog hotel that offers high-quality care and a comfortable environment for pets.";

const exploreTitle = document.getElementById("exploreTitle");
if (exploreTitle) exploreTitle.textContent = "Explore Our Website";

const servicesCardTitle = document.getElementById("servicesCardTitle");
if (servicesCardTitle) servicesCardTitle.textContent = "Our Services";

const servicesCardText = document.getElementById("servicesCardText");
if (servicesCardText) servicesCardText.textContent = "Click the image to learn more about dog boarding, daily care and play activities.";

const featuresCardTitle = document.getElementById("featuresCardTitle");
if (featuresCardTitle) featuresCardTitle.textContent = "Hotel Features";

const featuresCardText = document.getElementById("featuresCardText");
if (featuresCardText) featuresCardText.textContent = "Click the image to see the main features of the hotel such as clean rooms and trained staff.";

const galleryCardTitle = document.getElementById("galleryCardTitle");
if (galleryCardTitle) galleryCardTitle.textContent = "Gallery";

const galleryCardText = document.getElementById("galleryCardText");
if (galleryCardText) galleryCardText.textContent = "Click the image to view more photos of the dogs and the hotel environment.";

  }
}
applyLanguage();
