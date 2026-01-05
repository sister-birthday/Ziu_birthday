function startAnimation(){
  let gift = document.getElementById("giftBox");
  let video = document.getElementById("treeVideo");
  let finalGift = document.getElementById("finalGift");

  gift.classList.add("fall");

  setTimeout(()=>{
    gift.style.display="none";
    video.style.display="block";
    video.play();
  },1000);

  video.onended = ()=>{
    finalGift.style.display="block";
  };
}

function openGift(){
  let gift = document.getElementById("finalGift");
  let pic = document.getElementById("sisterPic");
  let lines = document.querySelectorAll(".line");

  gift.style.display="none";
  pic.style.display="block";

  lines.forEach((l,i)=>{
    setTimeout(()=>{ l.style.display="block"; }, i*1500);
  });
}
