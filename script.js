function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

var cards = document.getElementsByClassName('card');
var frontImgs = document.getElementsByClassName('frontImg');
var invisible = document.getElementsByClassName('invisible');
var newCard = cards[0].cloneNode(true);
cards[0].remove();

var flipped = false, flipCount = 0;
var flipIdx = [];
var imgs = [];
var time = 0;
var cardsDone = [];

var style = document.createElement('style');
/*var width = (85/100 * window.innerWidth - 2*10)/8 - 25;
style.innerHTML = ':root{\n--imgSize: '+width+'px;\n}';*/
document.head.appendChild(style);

function getRandInt(min,max){
	return (Math.floor(Math.random() * (max - min + 1) + min));
}

function createImgs(l){
	for(var i=1; i<=l; i++){
		var img = new Image();
		img.src = 'images/card'+i+'.png';
		imgs.push(img);
	}
}

async function setTimer(){
	var seconds = time%60, minutes = parseInt(time/60);
	seconds = time%60, minutes = parseInt(time/60);

	if (seconds%10 == seconds) {
		sec.innerHTML = '0'+seconds;
	}
	else{
		sec.innerHTML = seconds;
	}
	if (minutes%10 == minutes) {
		min.innerHTML = '0'+minutes;
	}
	else{
		min.innerHTML = minutes;
	}
	if (cards.length != invisible.length) {
		await sleep(1000);
		time++;
		window.requestAnimationFrame(setTimer);
	}
	else{
		if (!localStorage.bestTime) {
			localStorage.bestTime = time;
		}
		else if (time < Number(localStorage.bestTime)) {
			localStorage.bestTime = time;
		}
		notifyTime.innerHTML = timerArea.innerText.replaceAll(' ','');
		var bestTimeNum = Number(localStorage.bestTime);
		var bestTimeText = parseInt(bestTimeNum/60)+':'+(bestTimeNum%60);
		notifyBestTime.innerHTML = bestTimeText;

		notifyBox.classList.remove('hidden');
		replay.onclick = function(){
			location.reload();
		};
	}
}

function setImgs(){
	while(cardsDone.length < cards.length){
		var randImg = getRandInt(0,imgs.length-1);
		var randCard1 = getRandInt(0,cards.length-1);
		while(cardsDone.indexOf(randCard1) >= 0){
			randCard1 = getRandInt(0,cards.length-1);
		}
		cardsDone.push(randCard1);

		var randCard2 = getRandInt(0,cards.length-1);
		while(cardsDone.indexOf(randCard2) >= 0){
			randCard2 = getRandInt(0,cards.length-1);
		}
		cardsDone.push(randCard2);
		frontImgs[randCard1].src = imgs[randImg].src;
		frontImgs[randCard2].src = imgs[randImg].src;
	}
}

function createCards(l){
	for(var i=0; i<l; i++){
		var addCard = newCard.cloneNode(true);
		cardsArea.appendChild(addCard);
	}
	setImgs();
}

// execution area
createImgs(10);
createCards(64);
start.onclick = async function(){
	introBox.classList.add('hidden');
	playArea.classList.remove('hidden');
	await sleep(1000);
	for(var i=0; i<cards.length; i++){
		cards[i].classList.remove('front');
		cards[i].classList.add('back');
	}
	setTimer();
}


function isClicked(e, element){
	if (e.target == element || element.contains(e.target)) {
		return true;
	}
	return false;
}
document.onclick = async function(e){
	for(var i=0; i<cards.length; i++){
		if(isClicked(e,cards[i]) && !cards[i].classList.contains('invisible')){
			if (cards[i].classList.contains('front')) {
				cards[i].classList.remove('front');
				cards[i].classList.add('back');

				flipped = false;
				flipIdx = [];
				flipCount = 0;
			}
			else {
				if (flipped && flipCount < 2) {
					cards[i].classList.remove('back');
					cards[i].classList.add('front');
					flipped = true;
					flipIdx.push(i);
					flipCount++;

					var a = flipIdx[0], b = flipIdx[1];
					if (frontImgs[a].src == frontImgs[b].src) {
						await sleep(500);
						cards[a].classList.add('invisible');
						cards[b].classList.add('invisible');
					}
					else{
						await sleep(1000);
						for(var j=0; j<cards.length; j++){
							cards[j].classList.remove('front');
							cards[j].classList.add('back');
						}
					}
					
					flipped = false;
					flipIdx = [];
					flipCount = 0;
				}
				else{
					if (flipCount < 2) {
						cards[i].classList.remove('back');
						cards[i].classList.add('front');
						flipped = true;
						flipIdx.push(i);
						flipCount++;
					}
				}
			}
		}
	}
};