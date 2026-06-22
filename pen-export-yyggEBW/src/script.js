// ==========================================================================
// 🚀 修正 4：SPA (單頁應用程式) 核心分頁路由控制系統
// ==========================================================================
function navigateToSection(targetView) {
    // 1. 先將全站所有的動態分頁群組全部隱藏
    document.getElementById('view-home-concept').style.display = 'none';
    document.getElementById('view-teaching-aid').style.display = 'none';
    document.getElementById('view-park-base').style.display = 'none';
    document.getElementById('view-media-center').style.display = 'none';
    document.getElementById('view-news-defense').style.display = 'none';

    // 2. 移除上方所有目錄按鈕的 active 高亮外圈狀態
    document.getElementById('nav-concept').classList.remove('active');
    document.getElementById('nav-teaching').classList.remove('active');
    document.getElementById('nav-park').classList.remove('active');
    document.getElementById('nav-media').classList.remove('active');
    document.getElementById('nav-news').classList.remove('active');

    // 🚀 3. 依據點選的按鈕，精準顯示對應的專屬分頁，完全達成「不下滑就出現」的高級感
    if (targetView === 'home' || targetView === 'concept') {
        document.getElementById('view-home-concept').style.display = 'block';
        document.getElementById('nav-concept').classList.add('active');
    } else if (targetView === 'teaching') {
        document.getElementById('view-teaching-aid').style.display = 'block';
        document.getElementById('nav-teaching').classList.add('active');
    } else if (targetView === 'park') {
        document.getElementById('view-park-base').style.display = 'block';
        document.getElementById('nav-park').classList.add('active');
    } else if (targetView === 'media') {
        document.getElementById('view-media-center').style.display = 'block';
        document.getElementById('nav-media').classList.add('active');
    } else if (targetView === 'news') {
        document.getElementById('view-news-defense').style.display = 'block';
        document.getElementById('nav-news').classList.add('active');
    }

    // 4. 切換頁面時自動回到最頂端，優化 UX 瀏覽體感
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// ==========================================================================
// 🚀 修正 2：核心教具配件細節點擊放大與獨立示範影片控制
// ==========================================================================
function openAccessoryModal(title, description, imgSrc) {
    // 綁定彈窗內部的放大圖片、主標題與詳細介紹文字
    document.getElementById('acc-modal-title').innerText = "配件細節： " + title;
    document.getElementById('acc-modal-desc').innerText = description;
    document.getElementById('acc-modal-img').src = imgSrc;
    
    // 開啟磨砂玻璃彈窗視窗
    document.getElementById('accessory-modal').style.display = 'flex';
}

// 🚀 核心教具專屬示範短片控制 (彈窗播放，不跳轉)
function openTeachingAidVideo() {
    document.getElementById('teaching-video-modal').style.display = 'flex';
}


// ==========================================================================
// 01 同心圓圈層點擊三色發亮回饋
// ==========================================================================
const conceptData = {
    inner: { title: "核心圈：身體的探索與理解", text: "引導孩子以正向、健康的態度認識自己的身體器官，建立最初步的身體自主權意識，知道每個人都是獨一無二且值得被尊重的。", badge: "核心教育", color: "#FFF6F6" },
    middle: { title: "中圈：場景辨識與拒絕的勇氣", text: "模擬日常可能遭遇的灰色地帶情境（如不舒服的長輩擁抱、意圖不明的零食給予）。透過教具演練，培植孩子敏銳的直覺，並給予他們大聲說「不」與轉身離開的實踐勇氣。", badge: "行為培力", color: "#FDF7F2" },
    outer: { title: "外圈：打造給兒童的安心保護場域", text: "結合社會、社區、學校與家庭，建立多重防護網。包含線上阻絕數位性剝削宣導，以及線下如台中烏日九九公園等實體公共空間的視線無死角安全規劃。", badge: "環境防禦", color: "#F2F7F4" }
};

function switchConcept(layer) {
    const box = document.getElementById('concept-display-box');
    const title = document.getElementById('concept-title');
    const text = document.getElementById('concept-text');
    const badge = document.getElementById('concept-badge');
    
    document.getElementById('circle-outer').classList.remove('active');
    document.getElementById('circle-middle').classList.remove('active');
    document.getElementById('circle-inner').classList.remove('active');
    
    if (layer === 'outer') document.getElementById('circle-outer').classList.add('active');
    if (layer === 'middle') document.getElementById('circle-middle').classList.add('active');
    if (layer === 'inner') document.getElementById('circle-inner').classList.add('active');
    
    box.style.opacity = 0;
    box.style.transform = "translateY(6px)";
    
    setTimeout(() => {
        title.innerText = conceptData[layer].title;
        text.innerText = conceptData[layer].text;
        badge.innerText = conceptData[layer].badge;
        box.style.backgroundColor = conceptData[layer].color;
        box.style.opacity = 1;
        box.style.transform = "translateY(0)";
    }, 200);
}


// ==========================================================================
// 03 烏日園區機能地圖聯動聯控 (🚀 已精簡為 6 大機能)
// ==========================================================================
const parkZoneData = {
    0: {
        title: "全區規劃與虛實整合場域",
        desc: "我們將「同心圓」防護概念全面具象化地落實於台中烏日九九公園。此基地是一座整合了教育、諮商、衛教、戶外探索與社區共融的多功能現代防護美學建築。整體動線由內而外層層推進，視線完全穿透無死角。點選下方區塊名稱，深入查看相對應空間的詳細配置與畫面設計：",
        overlay: "📍 當前查看［全區環境總覽藍圖］— 包含戶外環境、主體防護建築與各機能教學室之整合空間規劃。",
        isOverview: true
    },
    1: {
        title: "01. 教具體驗區",
        desc: "專為親子共學打造的室內美學空間，這裡投放了「我與我的防護罩」系列立體感官積木。空間內部採用大面積溫潤木質調，並設有低矮的多功能操作桌椅，讓孩子能在最沒有壓力的環境中建立起清晰身體安全邊界感。",
        overlay: "📍 正在查看［教具體驗區］— 配置全系列實體美學積木，是親子進行性教育對話與感官探索的起點。",
        image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=800&auto=format&fit=crop",
        isOverview: false
    },
    2: {
        title: "02. 遊樂基地",
        desc: "延伸網頁同心圓意象的實體公共兒童遊戲場。包含具備包覆感、能讓孩童學習空間安全社交距離的「身體迷宮區」，以及設有聲音互動裝置、鼓勵孩子大聲說「不」練習發聲的「勇氣表達廣庭」。",
        overlay: "📍 正在查看［遊樂基地］— 戶外大型主體遊戲設施，將防護動線巧妙融入孩童的攀爬與探索迷宮中。",
        image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop",
        isOverview: false
    },
    4: { // 保持 ID 對應 HTML node
        title: "03. 諮詢室",
        desc: "高隱私性且充滿治癒感的諮商空間。特別邀請專業兒童發展心理學家與諮商師進驻，空間內部配置吸音軟包隔音牆、防二次創傷的柔和非刺激色塊，提供最安心且完全保密的傾聽防護堡壘。",
        overlay: "📍 正在查看［諮詢室］— 個別保密諮商基地，環境色調經心理學臨床實證，具有安定兒童情緒之效果。",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
        isOverview: false
    },
    5: {
        title: "04. 講座空間",
        desc: "多功能開放式美學階梯沙龍。此場域定期開辦社區型性教育倡導工作坊、家長共讀互助會，以及教師防禦通報機制研討沙龍。透過多媒體互動投影，將生硬議題轉化為師長能輕鬆聽懂的指南。",
        overlay: "📍 正在查看［講座空間］— 社區防護網的知識補給站，定期舉辦專家沙龍、家長工作坊與通報機制研討。",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        isOverview: false
    },
    6: {
        title: "05. 戶外環境",
        desc: "環繞整個主建築的生態防護綠帶。在景觀規劃上，我們刻意降低了中層灌木幕的遮蔽高度，並採取無死角的弧形環狀散步道，確保周邊休憩家長的視線能 100% 覆蓋所有孩童活動範圍。",
        overlay: "📍 正在查看［戶外環境］— 開放式弧形生態綠帶，透過無遮蔽景觀設計，確保家長視線完全覆蓋無死角。",
        image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
        isOverview: false
    }
};

function switchParkZone(zoneId) {
    const textTitle = document.getElementById('park-display-title');
    const textDesc = document.getElementById('park-display-desc');
    const overlayText = document.getElementById('map-overlay-text');
    const overviewView = document.getElementById('park-gallery-overview');
    const detailView = document.getElementById('park-gallery-detail');
    const detailImg = document.getElementById('park-detail-img');
    
    // 清除選取高亮
    const nodes = document.querySelectorAll('.park-node');
    nodes.forEach(n => n.classList.remove('active'));
    
    // 依據點選項目加上高亮（因移除了廁所，改用更安全的 DOM 尋找法）
    const activeNode = event.currentTarget;
    if (activeNode) activeNode.classList.add('active');
    
    textTitle.style.opacity = 0;
    textDesc.style.opacity = 0;
    overviewView.style.opacity = 0;
    detailView.style.opacity = 0;
    
    setTimeout(() => {
        textTitle.innerText = parkZoneData[zoneId].title;
        textDesc.innerText = parkZoneData[zoneId].desc;
        overlayText.innerText = parkZoneData[zoneId].overlay;
        
        if (parkZoneData[zoneId].isOverview) {
            detailView.style.display = 'none';
            overviewView.style.display = 'grid';
            overviewView.style.opacity = 1;
        } else {
            overviewView.style.display = 'none';
            detailView.style.display = 'block';
            detailImg.src = parkZoneData[zoneId].image;
            detailView.style.opacity = 1;
        }
        
        textTitle.style.opacity = 1;
        textDesc.style.opacity = 1;
    }, 200);
}


// ==========================================================================
// 常規多媒體與全域彈窗控制
// ==========================================================================
function changeVideo(element, videoTitle) {
    document.querySelectorAll('.playlist-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');
}

function openModal(modalId) { document.getElementById(modalId).style.display = 'flex'; }
function closeModal(modalId) { document.getElementById(modalId).style.display = 'none'; }

// 點擊彈窗外面區域自動關閉
window.onclick = function(event) { 
    if (event.target.classList.contains('modal-overlay')) { 
        event.target.style.display = 'none'; 
    } 
}