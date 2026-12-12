// အဖွဲ့ဝင်များ အချက်အလက် (Team Members Data)
const teamMembers = [
    {
        name: "U Pyae Phyo Zaw",
        role: "ဥက္ကဋ္ဌ / တည်ထောင်သူ",
        photo: "", // ဥပမာ "images/member1.jpg"
        bio: "အဖွဲ့၏ ရည်မှန်းချက်နှင့် ပရဟိတလုပ်ငန်းစဉ်များကို ဦးဆောင်ညှိနှိုင်းသူ။"
    },
    {
        name: "U Khant Si Aung",
        role: "အတွင်းရေးမှူး / မှတ်တမ်းတာဝန်ခံ",
        photo: "", // ဥပမာ "images/member2.jpg"
        bio: "လှုပ်ရှားမှု မှတ်တမ်းများ၊ စာရင်းဇယားများနှင့် ဆက်သွယ်ရေးပိုင်းကို စီမံခန့်ခွဲသူ။"
    }
];

// လုပ်ဆောင်ခဲ့ဖူးသော Project များ အချက်အလက် (Projects Data)
const projectsList = [
    {
        title: "ကျောင်းသား/ကျောင်းသူများအတွက် စာရေးကိရိယာ လှူဒါန်းခြင်း",
        date: "၂၀၂၆ ခုနှစ်၊ ဇွန်လ",
        location: "ရန်ကုန်မြို့",
        photo: "", // ဥပမာ "images/project1.jpg"
        summary: "အခြေခံပညာ ကျောင်းသား/ကျောင်းသူများအတွက် ဗလာစာအုပ်၊ ဘောပင်နှင့် ကျောင်းသုံးပစ္စည်းများ ထောက်ပံ့လှူဒါန်းခဲ့ပါသည်။"
    },
    {
        title: "သက်ကြီးရွယ်အိုများ ကျန်းမာရေး စောင့်ရှောက်မှု",
        date: "၂၀၂၆ ခုနှစ်၊ သြဂုတ်လ",
        location: "မန္တလေးမြို့",
        photo: "", // ဥပမာ "images/project2.jpg"
        summary: "ဆေးဝါးနှင့် အာဟာရဖြည့် အစားအစာများ မျှဝေခြင်းနှင့် လိုအပ်သော ကျန်းမာရေး အကူအညီများ ပေးအပ်ခဲ့ပါသည်။"
    }
];

const anniversaryList = [
  { year: "12th Anniversary", title: "၁၂ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၁၂ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-12.jpg" },
  { year: "11th Anniversary", title: "၁၁ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၁၁ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-11.jpg" },
  { year: "10th Anniversary", title: "၁၀ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၁၀ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-10.jpg" },
  { year: "9th Anniversary", title: "၉ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၉ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-9.jpg" },
  { year: "8th Anniversary", title: "၈ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၈ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-8.jpg" },
  { year: "7th Anniversary", title: "၇ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၇ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-7.jpg" },
  { year: "6th Anniversary", title: "၆ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၆ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-6.jpg" },
  { year: "5th Anniversary", title: "၅ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၅ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-5.jpg" },
  { year: "4th Anniversary", title: "၄ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၄ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-4.jpg" },
  { year: "3rd Anniversary", title: "၃ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၃ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-3.jpg" },
  { year: "2nd Anniversary", title: "၂ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၂ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-2.jpg" },
  { year: "1st Anniversary", title: "၁ နှစ်ပြည့် ဂုဏ်ပြုမှတ်တမ်း", note: "၁ နှစ်ပြည့် နှစ်ပတ်လည် အမှတ်တရ", image: "images/anniversary-1.jpg" }
];

const anniversaryContainer = document.getElementById("anniversary-container");

if (anniversaryContainer) {
  anniversaryContainer.innerHTML = anniversaryList.map(item => `
    <div class="anniversary-card">
      <img src="${item.image}" alt="${item.year}" loading="lazy">
      <div class="anniversary-info">
        <span class="anniversary-badge">${item.year}</span>
        <h3 class="anniversary-title">${item.title}</h3>
        <p class="anniversary-note">${item.note}</p>
      </div>
    </div>
  `).join("");
}

const newsPosts = [
  {
    id: "post-2",
    author: "လဝန်းရောင်ခြည်ပရဟိတလူငယ်အဖွဲ့",
    date: "December 12, 2026",
    text: "လဝန်းရောင်ခြည်ပရဟိတလူငယ်အဖွဲ့၏ Official Website အသစ်တွင် အဖွဲ့၏ လှုပ်ရှားမှုများနှင့် နှစ်ပတ်လည် မှတ်တမ်းများကို ဝင်ရောက်ကြည့်ရှုနိုင်ပါပြီ။",
    image: "images/news-2.jpg",
    baseLikes: 15
  },
  {
    id: "post-1",
    author: "လဝန်းရောင်ခြည်ပရဟိတလူငယ်အဖွဲ့",
    date: "December 1, 2026",
    text: "ပရဟိတ လုပ်ငန်းစဉ်များတွင် ပါဝင်လှူဒါန်းပေးကြသော အလှူရှင်များအားလုံးကို အထူးကျေးဇူးတင်ရှိပါသည်။",
    image: "images/news-1.jpg",
    baseLikes: 24
  }
];

function getSavedLikes() {
  return JSON.parse(localStorage.getItem("lyc_post_likes") || "{}");
}

function getSavedComments() {
  return JSON.parse(localStorage.getItem("lyc_post_comments") || "{}");
}

function toggleLike(postId) {
  const likes = getSavedLikes();
  likes[postId] = !likes[postId];
  localStorage.setItem("lyc_post_likes", JSON.stringify(likes));
  renderNewsFeed();
}

function addComment(event, postId) {
  event.preventDefault();
  const form = event.target;
  const nameInput = form.querySelector(".comment-name-input");
  const textInput = form.querySelector(".comment-text-input");

  const name = nameInput.value.trim() || "အမည်မသိ အလှူရှင်";
  const text = textInput.value.trim();
  if (!text) return;

  const comments = getSavedComments();
  if (!comments[postId]) {
    comments[postId] = [];
  }
  comments[postId].push({ name, text });
  localStorage.setItem("lyc_post_comments", JSON.stringify(comments));

  renderNewsFeed();
}

function renderNewsFeed() {
  const newsContainer = document.getElementById("news-container");
  if (!newsContainer) return;

  const savedLikes = getSavedLikes();
  const savedComments = getSavedComments();

  newsContainer.innerHTML = newsPosts.map(post => {
    const isLiked = !!savedLikes[post.id];
    const totalLikes = post.baseLikes + (isLiked ? 1 : 0);
    const postComments = savedComments[post.id] || [];

    const imageHtml = post.image
      ? `<img src="${post.image}" alt="News Photo" class="post-image" loading="lazy">`
      : "";

    const commentsHtml = postComments.map(c => `
      <div class="comment-item">
        <div class="comment-name">${c.name}</div>
        <p class="comment-text">${c.text}</p>
      </div>
    `).join("");

    return `
      <article class="post-card">
        <div class="post-header">
          <img src="images/logo.png" alt="Logo" class="post-avatar">
          <div>
            <h3 class="post-author">${post.author}</h3>
            <p class="post-date">${post.date}</p>
          </div>
        </div>
        <div class="post-content">${post.text}</div>
        ${imageHtml}
        <div class="post-actions">
          <button type="button" class="like-btn ${isLiked ? "liked" : ""}" onclick="toggleLike('${post.id}')">
            👍 ${isLiked ? "Liked" : "Like"} (${totalLikes})
          </button>
          <span class="comment-count">💬 ${postComments.length} Comments</span>
        </div>
        <div class="comment-section">
          <div class="comment-list">${commentsHtml}</div>
          <form class="comment-form" onsubmit="addComment(event, '${post.id}')">
            <input type="text" class="comment-name-input" placeholder="သင့်အမည်">
            <input type="text" class="comment-text-input" placeholder="Comment ရေးရန်..." required>
            <button type="submit" class="comment-submit">Post</button>
          </form>
        </div>
      </article>
    `;
  }).join("");
}

renderNewsFeed();