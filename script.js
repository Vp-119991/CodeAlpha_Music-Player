const audio = document.getElementById('audio-player');
const playlistList = document.getElementById('playlist-list');
const toggleBtn = document.getElementById('toggle-playlist');

const overlayCover = document.getElementById('overlay-cover');
const overlayTitle = document.getElementById('overlay-title');
const overlayArtist = document.getElementById('overlay-artist');
const overlayPlay = document.getElementById('overlay-play');
const overlayPrev = document.getElementById('overlay-prev');
const overlayNext = document.getElementById('overlay-next');
const overlayVolume = document.getElementById('overlay-volume-slider');
const overlayVolumeIcon = document.getElementById("overlay-volume-icon");
const overlayProgress = document.getElementById('overlay-progress-bar');
const overlayCurrentTime = document.getElementById('overlay-current-time');
const overlayTotalTime = document.getElementById('overlay-total-time');

let library=[
    
    {title:"Bairan",artist:"Banjaare",cover:"images/bairan.jpg",src:"music/bairan.mp3"},
    {title:"Ishq Jalakar",artist:"Shashwat Sachdev",cover:"images/ishq-jalakar.jpg",src:"music/ishq-jalakar.mp3"},
    {title:"Khat",artist:"Navjot Ahuja",cover:"images/khat.jpg",src:"music/khat.mp3"},
    {title:"Gehra Hua",artist:"Arijit Singh & Armaan Khan",cover:"images/gehra-hua.jpg",src:"music/gehra-hua.mp3"},
    {title:"Aari Aari",artist:"Shashwat Sachdev, Bombay Rockers, Khan Saab & Jasmine Sandlas",cover:"images/aari-aari.jpg",src:"music/aari-aari.mp3"},
    {title:"Kesariya",artist:"Arijit Singh",cover:"images/kesariya.jpg",src:"music/kesariya.mp3"},
    {title:"Shararat",artist:"Jasmine Sandlas",cover:"images/shararat.jpg",src:"music/shararat.mp3"},
    {title:"Ilahi",artist:"Arijit Singh",cover:"images/ilahi.jpg",src:"music/ilahi.mp3"},
    {title:"Jaiye Sajana",artist:"Jasmine Sandlas & Shashwat Sachdev ",cover:"images/jaiye.jpg",src:"music/jaiye.mp3"},
    {title:"Tera Ban Jaunga",artist:"Akhil Sachdeva",cover:"images/tera-ban.jpg",src:"music/tera-ban.mp3"},
    {title:"Tum Hi Ho",artist:"Arijit Singh",cover:"images/tum-hi-ho.jpg",src:"music/tum-hi-ho.mp3"},
    {title:"Channa Mereya",artist:"Arijit Singh",cover:"images/channa-mereya.jpg",src:"music/channa-mereya.mp3"},
    {title:"Baarish",artist:"Mohammed Irfan",cover:"images/baarish.jpg",src:"music/baarish.mp3"},
];

let currentIndex=0, showAll=false, lastVolume=1;

// Render Playlist
function renderPlaylist(){
    playlistList.innerHTML="";
    library.forEach((track,i)=>{
        const li=document.createElement("li");
        const img=document.createElement("img"); img.src=track.cover;
        const span=document.createElement("span"); span.textContent=track.title;
        li.append(img,span);
        li.onclick = ()=>{
            audio.pause(); audio.currentTime=0;
            currentIndex=i; updateOverlay(); audio.play(); overlayPlay.textContent="⏸";
        };
        if(i>4){ li.classList.add("extra"); li.style.display="none"; }
        playlistList.appendChild(li);
    });
}
toggleBtn.onclick=()=>{
    showAll=!showAll;
    document.querySelectorAll(".extra").forEach(e=>e.style.display=showAll?"flex":"none");
    toggleBtn.textContent = showAll?"Show Less ↑":"Show More ↓";
};

// Update overlay
function updateOverlay(){
    const track = library[currentIndex];
    overlayCover.src = track.cover;
    overlayTitle.textContent = track.title;
    overlayArtist.textContent = track.artist;
    audio.src = track.src;

    document.querySelectorAll("#playlist-list li").forEach((li,i)=>{
        li.classList.toggle("active",i===currentIndex);
        if(i===currentIndex) li.scrollIntoView({behavior:"smooth",block:"nearest"});
    });
}

// Controls
overlayPlay.onclick=()=>{if(audio.paused){audio.play(); overlayPlay.textContent="⏸";}else{audio.pause(); overlayPlay.textContent="▶";}};
overlayNext.onclick=()=>{currentIndex=(currentIndex+1)%library.length; updateOverlay(); audio.play(); overlayPlay.textContent="⏸";}
overlayPrev.onclick=()=>{currentIndex=(currentIndex-1+library.length)%library.length; updateOverlay(); audio.play(); overlayPlay.textContent="⏸";}

// Volume & Mute
overlayVolume.oninput = () => {
    audio.volume = overlayVolume.value;
    if(audio.volume==0){ overlayVolumeIcon.textContent="🔇"; } 
    else{ overlayVolumeIcon.textContent="🔊"; lastVolume=audio.volume; }
};
overlayVolumeIcon.onclick = () => {
    if(audio.volume>0){ lastVolume=audio.volume; audio.volume=0; overlayVolume.value=0; overlayVolumeIcon.textContent="🔇"; }
    else{ audio.volume=lastVolume; overlayVolume.value=lastVolume; overlayVolumeIcon.textContent="🔊"; }
};

// Progress
audio.ontimeupdate=()=>{
    if(audio.duration){
        overlayProgress.style.width=(audio.currentTime/audio.duration*100)+"%";
        overlayCurrentTime.textContent=formatTime(audio.currentTime);
        overlayTotalTime.textContent=formatTime(audio.duration);
    }
};
overlayProgress.parentElement.onclick=e=>{
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX-rect.left)/rect.width;
    audio.currentTime = pos*audio.duration;
};
audio.onended=()=>overlayNext.click();

// Keyboard
document.addEventListener("keydown",(e)=>{
    if(e.code==="Space"){ e.preventDefault(); overlayPlay.click(); }
    if(e.code==="ArrowRight"){ overlayNext.click(); }
    if(e.code==="ArrowLeft"){ overlayPrev.click(); }
});

// Format time
function formatTime(sec){ let m=Math.floor(sec/60), s=Math.floor(sec%60); return m+":"+(s<10?"0":"")+s; }

// Init
renderPlaylist();
updateOverlay();