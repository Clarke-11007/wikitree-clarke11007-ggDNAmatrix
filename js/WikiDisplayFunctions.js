// <svg viewbox="20 20 20 20"> --> think of this as a possible solution to centering and scaling a tree ...
function displayChartTree() {
	// console.log("=== displayChartTree ===");
	// console.log("Time to Display the Family Chart or Family Tree");

	var theAppInfo = document.getElementById('AppInfo');
	var theSVGchart = document.getElementById('SVGchart');
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Building the " + appName + "</B><BR>";
	theLoadingMessage.innerHTML = "";// ... <BR>" + theLoadingMessage.innerHTML;
	theAppInfo.innerHTML = "";// ... <BR>" + theLoadingMessage.innerHTML;

	var theSVGcode = '';

	theSVGcode = "";// "<text x=20 y=20 >Name goes here.</text>";
	theSVGchart.style.width = 700;
	theSVGchart.style.height = 700;
	theSVGchart.innerHTML = theSVGcode;


	// alert(how2GrowAncestors);
	// console.log("numGenerations = " , numGenerations);

	if (how2GrowAncestors == 'direct') {
		// only go through MMMM or FFFF  branches
		let maxGenNumDirect = Math.log2(AhnenArray.length);
		theSVGcode  += createBlockForAhnenNumber(  1) ;
		for (i = 1; i < maxGenNumDirect; i++) {
			theSVGcode  += createBlockForAhnenNumber( 2**i  ) ;
			theSVGcode  += createBlockForAhnenNumber( 2**(i - 1 + 2)  - 1) ;
		}
	} else {
		// go through all the branches
		for (i = 1; i < 2** numGenerations; i++) {
			// console.log("Creating Block # " + i);
			theSVGcode  += createBlockForAhnenNumber( i ) ;
		}
	}
	theSVGchart.innerHTML = theSVGcode;

	clearInterval(tickerTapeIntervalID);
	if (howToTipsIntervalID){
		clearInterval(howToTipsIntervalID);
	}

	var thetapeText = document.getElementById('tapeText');
	if (thetapeText){
		thetapeText.innerHTML = '';
	}
	processPeopleCollection();
	positionBlocks() ;
} 

				
function togglePin() {
	if (pinStatus == 'off') {
		pinStatus = 'on';
		document.getElementById('PIN').style.display = 'inline-block';
	} else {
		pinStatus = 'off';
		document.getElementById('PIN').style.display = 'none';
	}
}

function unPin() {
	pinStatus = 'off';
	document.getElementById('PIN').style.display = 'none';
}

function toggleAncMCard(divName) {			
	var theDIV = document.getElementById(divName);
	if (!theDIV.style.display || theDIV.style.display == 'none') {
		theDIV.style.display = 'block';
	} else {
		theDIV.style.display = 'none';
	}
	unPin();			
}	

function showPinAncMCard() {
	if (document.getElementById('mydiv').style.display == 'block') {
		togglePin();
	} else {
		document.getElementById('mydiv').style.display = 'block';
		unPin();
	}
}

function toggleDIV(divName) {				
	var theDIV = document.getElementById(divName);

	if (divName == 'sharing') {
		updateTheBigURL4SharingURL();
	}

	// alert(theHighlight + ' is ' + theHighlight.getAttributeNS(null,'fill') );
	if (!theDIV.style.display || theDIV.style.display == 'none') {
		theDIV.style.display = 'block';
	} else {
		theDIV.style.display = 'none';					
	}
}

function closeFloater() {console.log("CLOSING FLOATER"); document.getElementById('mydiv').className = 'popupBox';document.getElementById('mydiv').style.display = 'none'; hideMCard(); }

function dragElement(elmntName) { 
	// console.log("Going to Drag the element: ", elmntName);
	let elmntHeader = elmntName + "header";
	let elmnt   = document.getElementById(elmntName) ;
	// console.log("id = " + elmnt.id);

	var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
	
	function dragMouseDown(e) {
		e = e || window.event;
		// console.log("Start dragging : " , elmnt);
		e.preventDefault();
		pos3 = e.clientX;
		pos4 = e.clientY;

		document.onmouseup = closeDragElement;
		document.onmousemove = elementDrag;
	}

	function elementDrag(e) {
		e = e || window.event;
		e.preventDefault();
		// console.log(e);
		pos1 = pos3 - e.clientX;
		pos2 = pos4 - e.clientY;
		pos3 = e.clientX;
		pos4 = e.clientY;
		elmnt.style.left = (elmnt.offsetLeft - pos1) + 'px';
		elmnt.style.top = (elmnt.offsetTop - pos2) + 'px';
	}

	function closeDragElement() {
		document.onmouseup = null;
		document.onmousemove = null;
	}

	if (document.getElementById(elmntHeader)) {
		// console.log('I found a header for ...' + elmnt);

		document.getElementById(elmntHeader).onmousedown = dragMouseDown;
	} else {
		elmnt.onmousedown = dragMouseDown;
	}
}

function showMCard(theID, theKey, doToggle = true) {
	// console.log("ShowME : ", theID, theKey);
	var theContent = document.getElementById('mydivcontent');
	var theDIV = document.getElementById('mydiv');
	
	
	if (currentMCardID == theID && currentMCardKey == theKey && doToggle) {
		console.log("REPEAT REPEAT !!!");
		if (theDIV.style.display == 'block') {
			theDIV.style.display = 'none';

			hideMCard(); // generic function - does nothing unless an app needs to define something extra special
			return ;
		}
	}
	
	theDIV.style.display = 'block';
	// theDIV.style.left = 10; //'block';
	let bbox = theDIV.getBoundingClientRect();
	if (bbox.y < 0) {
		theDIV.style.top = 200; //'block';
	}

	if (bbox.x < 0) {
		theDIV.style.left = 20; //'block';
	}

	// console.log("top @ ", theDIV.style );

	currentMCardID = theID;
	currentMCardKey = theKey;

	var theHTML = "";

	if (PeopleCollection[ theKey ].PhotoData && PeopleCollection[ theKey ].PhotoData.url){
		console.log("SHOWING THE MCard PHOTO !!!!!");
		theHTML +=  "<img style='float:left;' src='https://wikitree.com"  + PeopleCollection[ theKey ].PhotoData.url + "' /> ";		
	}

	let thisFirstName = PeopleCollection[theKey].FirstName;
	if (PeopleCollection[theKey].FirstName && PeopleCollection[theKey].RealName) {
		if (PeopleCollection[theKey].FirstName != PeopleCollection[theKey].RealName) {
			thisFirstName = PeopleCollection[theKey].FirstName + " (" + PeopleCollection[theKey].RealName + ")";
		}
	} else if (!PeopleCollection[theKey].FirstName && PeopleCollection[theKey].RealName) {
		thisFirstName = PeopleCollection[theKey].RealName;
	}	

	theHTML += "<B>" + thisFirstName + " " + PeopleCollection[theKey].LastNameAtBirth + "</B><BR/>";
	theHTML += "<A target=_blank href='https://www.wikitree.com/wiki/" + PeopleCollection[theKey].Name + "'>" + PeopleCollection[theKey].Name + "</A><BR/><BR/>";

	// add the photo if available

	if (PeopleCollection[theKey].BirthDate && PeopleCollection[theKey].BirthLocation){
		theHTML += "<span id=AncMCardBtext>b. " +  PeopleCollection[theKey].BirthDate + ", " +  PeopleCollection[theKey].BirthLocation + "</span><BR/><BR/>";
	} else if (PeopleCollection[theKey].BirthDate ){
		theHTML += "<span id=AncMCardBtext>b. " +  PeopleCollection[theKey].BirthDate + "</span><BR/><BR/>";
	} else if (PeopleCollection[theKey].BirthLocation){
		theHTML += "<span id=AncMCardBtext>b. " +   PeopleCollection[theKey].BirthLocation + "</span><BR/><BR/>";
	} else if (!PeopleCollection[theKey].BirthDate && !PeopleCollection[theKey].BirthLocation){
		theHTML += "<span id=AncMCardBtext>b.  Private" + "</span><BR/><BR/>";
	}
	if (PeopleCollection[theKey].IsLiving == 0) {
		if (PeopleCollection[theKey].DeathDate && PeopleCollection[theKey].DeathDate.substring(0,4) == '0000') {
			if ( PeopleCollection[theKey].DeathLocation) {				
				theHTML += "<span id=AncMCardDtext>d. " +  PeopleCollection[theKey].DeathLocation + "</span><BR/><BR/>";
			} else  {				
				theHTML += "<span id=AncMCardDtext>d. Unknown </span><BR/><BR/>";
			}
		} else {
			if (PeopleCollection[theKey].DeathDate && PeopleCollection[theKey].DeathLocation) {				
				theHTML += "<span id=AncMCardDtext>d. " +  PeopleCollection[theKey].DeathDate + ", " +  PeopleCollection[theKey].DeathLocation + "</span><BR/><BR/>";
			} else if (PeopleCollection[theKey].DeathDate ) {				
				theHTML += "<span id=AncMCardDtext>d. " +  PeopleCollection[theKey].DeathDate + "</span><BR/><BR/>";
			} else if ( PeopleCollection[theKey].DeathLocation) {				
				theHTML += "<span id=AncMCardDtext>d. " +  PeopleCollection[theKey].DeathLocation + "</span><BR/><BR/>";
			} else  {				
				theHTML += "<span id=AncMCardDtext>d. Unknown </span><BR/><BR/>";
			}
		}

	} else {
		// console.log("IS LIVING = ", PeopleCollection[theKey].IsLiving);
	}

	theHTML += MCardExtraInfo(theID, theKey);
	theContent.innerHTML = theHTML;
	
}


function createBlockForAhnenNumber ( i ) {
	var randX =0;// 10 + 390*Math.random();
	var randY =0;// 10 + 390*Math.random();
	var dashColour = 'green';
	if (i > 1 && i % 2 == 0) {
		dashColour = 'blue';
	} else if (i > 1 && i % 2 == 1) {
		dashColour = 'red';
	}
	var theText = "<text id=blockText" + i +  "  x=" + Math.round(randX) + " y=" + Math.round(randY) + " style='outline: dashed; outline-color: " + dashColour +";' >" + formatName(AhnenArray[i]) + "</text>";

	return theText;
}

function formatName ( theID , addLineBreak = true, privacySetting = 0) {
	// possible privacy settings are 0 (no privacy - full name if you have one!),
	// FN (firstname only), LN (lastname only), ABC (initials), Living (just that - the word Living)
	var theName = "";
	var isDead = false;
	if (PeopleCollection[theID]) {
		// console.log("IS LIVING: ", theID, "IsLiving = "  , PeopleCollection[theID].IsLiving , "DD:", "*" + PeopleCollection[theID].DeathDate + "*", "BD:" , PeopleCollection[theID].BirthDate, "priv: " + privacySetting );
		if (PeopleCollection[theID].IsLiving == 'N') {
			isDead = true;
		} else if (PeopleCollection[theID].DeathDate && PeopleCollection[theID].DeathDate != "0000-00-00" && PeopleCollection[theID].DeathDate > "") {
			isDead = true;
		} else if (PeopleCollection[theID].BirthDate ) {
			// isDead = true;
			// console.log("IS DEAD ?? " , PeopleCollection[theID].BirthDate, PeopleCollection[theID].BirthDate.substr(-4) );
			if (PeopleCollection[theID].BirthDate.substr(-4)  < 1911 ) {
				isDead = true;
			}
		}
	}

	if (privacySetting == 0 || isDead) {
		if (PeopleCollection[theID]) {
			if (PeopleCollection[theID].FirstName && PeopleCollection[theID].LastNameAtBirth) {
				if (addLineBreak == true) {
					theName = PeopleCollection[theID].FirstName + String.fromCharCode(13) + PeopleCollection[theID].LastNameAtBirth;;
				} else {
					theName = PeopleCollection[theID].FirstName + " " + PeopleCollection[theID].LastNameAtBirth;;
				}

			}
			else if (PeopleCollection[theID].FirstName) {
				theName = PeopleCollection[theID].FirstName;
				if (PeopleCollection[theID].LastNameAtBirth) {
					theName += " " + PeopleCollection[theID].LastNameAtBirth;
				}
			}
			else if (PeopleCollection[theID].LastNameAtBirth) {
				
				if (PeopleCollection[theID].RealName) {
					theName = PeopleCollection[theID].RealName;
				}
				theName += " " + PeopleCollection[theID].LastNameAtBirth;
			}
			else {
				theName = "Private";
			}
		} else {
			theName = "Unknown";
		}
	} else if (privacySetting == "Living") {
		theName = "Living";
	} else if (privacySetting == "FN") {
		if (PeopleCollection[theID]) {
			if (PeopleCollection[theID].FirstName ) {
				theName = PeopleCollection[theID].FirstName
			} else {
				theName = "Private";
			}
		} else {
			theName = "Unknown";
		}
		
				
	} else if (privacySetting == "LN") {
		if (PeopleCollection[theID]) {
			if (PeopleCollection[theID].LastNameAtBirth ) {
				theName = PeopleCollection[theID].LastNameAtBirth
			} else {
				theName = "Private";
			}
		} else {
			theName = "Unknown";
		}
		
	} else if (privacySetting == "ABC") {
		if (PeopleCollection[theID]) {
			if (PeopleCollection[theID].FirstName && PeopleCollection[theID].LastNameAtBirth) {
					theName = PeopleCollection[theID].FirstName[0] + PeopleCollection[theID].LastNameAtBirth[0];
			}
				
			else if (PeopleCollection[theID].FirstName) {
				theName = PeopleCollection[theID].FirstName[0];
			}
			else if (PeopleCollection[theID].LastNameAtBirth) {
				theName +=  PeopleCollection[theID].LastNameAtBirth[0];
			}
			else {
				theName = "Private";
			}
		} else {
			theName = "Unknown";
		}

	}

	
	return theName;
	
}


function slideTickerTape() {
	var thetapeText = document.getElementById('tapeText');
	if (thetapeText) {
		thetapeText.setAttribute('x' , thetapeText.getAttribute('x') -  10);
		// alert("Hi ", thetapeText.x);
	} else {
		// alert ("NO tapeText");
		clearInterval(tickerTapeIntervalID);
	}
}



function addNameToTickerTape(newName) {
	var thetapeText = document.getElementById('tapeText');
	if (thetapeText) {
		let newText =  newName + "," ;
		if (thetapeText.innerHTML.indexOf(newText) > -1) {
			// do nothing
		} else {
				thetapeText.innerHTML =  thetapeText.innerHTML + " " + newText;
		}
		// alert("Hi ", thetapeText.x);
	} else {
		//alert ("NO tapeText");
		clearInterval(tickerTapeIntervalID);
	}

}

function startHowToTips() {
	var theHowToText = document.getElementById('AppInfo');
	if(appTipsArray && appTipsArray.length > 0 && theHowToText) {
		howToTipNum = 1;

		let imgSrc = '';
		if (appTipPixArray && appTipPixArray.length > 0 && appTipPixArray[howToTipNum] && appTipPixArray[howToTipNum] > '') {
			imgSrc = "<BR/><BR/><IMG SRC='pix/" + appTipPixArray[howToTipNum] + "' />";
		}
		// console.log("tip " + howToTipNum , imgSrc);

		theHowToText.innerHTML = "<TABLE border=1 align=center width=400px><TR><TD align=center padding=10px>" + appTipsArray[howToTipNum] + imgSrc + "</TD></TR></TABLE>";
		howToTipsIntervalID = setInterval(updateHowToTips, 3000);
	}
		
}


function updateHowToTips() {
	var theHowToText = document.getElementById('AppInfo');
	if(appTipsArray && appTipsArray.length > 0 && theHowToText) {
		howToTipNum += 1;
		if (howToTipNum >= appTipsArray.length) {
			howToTipNum = 0;
		}
		let imgSrc = '';
		if (appTipPixArray && appTipPixArray.length > 0 && appTipPixArray[howToTipNum] && appTipPixArray[howToTipNum] > '') {
			imgSrc = "<BR/><BR/><IMG SRC='pix/" + appTipPixArray[howToTipNum] + "' />";
		}
		// console.log("tip " + howToTipNum , imgSrc);

		theHowToText.innerHTML = "<TABLE border=1 align=center width=400px><TR><TD align=center padding=10px>" + appTipsArray[howToTipNum] + imgSrc + "</TD></TR></TABLE>";
		// alert("Hi ", thetapeText.x);
	} else {
		console.log ("NO How To Text !");
		clearInterval(howToTipsIntervalID);
	}
}


