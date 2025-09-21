console.log("my spotify")

// inisilize the varaiable songs/
let songindex=0;
let audioElement=new Audio('songs/1.mp3.mp3');
let masterplay=document.getElementById('masterplay');
let myprocessbar = document.getElementById('myprocessbar');
let gif= document.getElementById('gif');
let songItems =Array.from (document.getElementsByClassName('songItem'));
let mastersong= document.getElementById('mastersong');







let songs =[
    {songsName: "Phir-be-tum-ko-chahuga",filepath: "songs/2.mp3.mp3",CoverPath: "covers/2cover.jpy" },
    {songsName: "Same-Beef",filepath: "songs/3.mp3.mp3",CoverPath: "covers/3cover.jpy" },
    {songsName: "Na-Da-kooka",filepath: "songs/4.mp3.mp3",CoverPath: "covers/4cover.jpy" },
    {songsName: "Tanu-la-ka-ma-java-ga ",filepath: "songs/5.mp3.mp3",CoverPath: "covers/5cover.jpy" },
    {songsName: "Old-school",filepath: "songs/6.mp3.mp3",CoverPath: "covers/6cover.jpy" },
    {songsName: "Jatt-da-muqabla ",filepath: "songs/7.mp3.mp3",CoverPath: "covers/7cover.jpy" },
    // {songsName: "ma-tara",filepath: "songs/8.mp3.mp3",CoverPath: "covers/8cover.jpy" },
    
]
songItems.forEach((element, i) => {
    
    // element.getElementsByTagName("img")[0].src = songs[i].CoverPath;
    // element.getElementsByClassName("songsName")[0].innerText = songs[i].songsName;
});



// audioElement.play();s
// handle play pause 
masterplay.addEventListener('click', ()=>{
    if (audioElement.paused || audioElement.currentTime<=0) {
        audioElement.play()
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-circle-pause");
        gif.style.opacity=1;
    }
    else {
        audioElement.pause();
        masterplay.classList.remove("fa-circle-pause");
        masterplay.classList.add("fa-circle-play");
        gif.style.opacity=0;
    }
    
})

// listen to Event
audioElement.addEventListener("timeupdate", ()=>{
    console.log("timeupdate")
    // update seek bar 
    progress = parseInt( (audioElement. currentTime/audioElement.duration)* 100);
    myprocessbar.value = progress

})
myprocessbar.addEventListener('change',()=>{
    audioElement.currentTime=myprocessbar.value*audioElement.duration/100;
})

const makeALLplay = ()=>{

    Array.from(document.getElementsByClassName('songItemplay')).forEach((Element) => {
        Element.classList.remove('fa-circle-pause');
        Element.classList.add('fa-circle-play');

    })
}





Array.from(document.getElementsByClassName('songItemplay')).forEach((Element) => {
    Element.addEventListener('click', (e)=>{
       makeALLplay();
     songindex = parseInt(e.target.id);
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        audioElement.src=`songs/${songindex+1}.mp3.mp3`;
        mastersong.innertext = songs[songindex].songsName;
        audioElement.currentTime = 0;
        audioElement.play()
        gif.style.opacity=1;
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-circle-pause");
    })

})  
document.getElementById('nexk').addEventListener('click',()=>{
    if(songindex>=7){
        songindex=0;
    }
    else{
        songindex += 1;

    }
    audioElement.src=`songs/${songindex+1}.mp3.mp3`;
    mastersong.innertext = songs[songindex].songsName;
        audioElement.currentTime = 0;
        audioElement.play()
        gif.style.opacity=1;
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-circle-pause");

})
document.getElementById('previous').addEventListener('click',()=>{
    if(songindex>=0){
        songindex=0;
    }
    else{
        songindex += 1;

    }
    audioElement.src=`songs/${songindex+1}.mp3.mp3`;
    mastersong.innertext = songs[songindex].songsName;
        audioElement.currentTime = 0;
        audioElement.play()
        gif.style.opacity=1;
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-circle-pause");

})