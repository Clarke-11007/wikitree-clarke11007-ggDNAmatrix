var HTML_CHECKMARK = "&#10004;";
var HTML_X = "&#10008;";
var HTML_SPACE = "&nbsp;";
var HTML_PENCIL = "&#9998;";// "&#x270E;"; LOWER RIGHT pencil
var HTML_RESET = "&#10226;";
var HTML_ONE_HALF = "&half;";
var HTML_ONE_TENTH = "&#8530;";
var HTML_TIMES = "&times;";

var menuTogglesArray = []; // Each entry is of form: [ Menu , Item , Text, Active/Inactive boolean for current status]
var adjustAppBarOptions;// = function () { };
var adjustCustomOptionsAfterHeaderSwap;// = function () { };
var hideMCard;

console.log("HERE in the WikiAppFunctions PRIME . js");

function escapeFunction() {
	closeFloater();
}

function swapHeader(newType = 'big', thePersonName = "") {
	var theHeader = document.getElementById('header');
	var otherHeaderStuff = document.getElementById('otherHeaderStuff');
	var h1inBigHeader = document.getElementById('H1inBigHeader');
	var tABLEinBigHeader = document.getElementById('TABLEinBigHeader');
	if (newType=='big' || newType=='bigOnly' || newType == 'small'){
		headerType = newType;
	}
	var headerH1text = this.appName;
	if (thePersonName > "") {
		this.thePrimaryPersonName = thePersonName;
	}
	if (this.thePrimaryPersonName > "") {
		headerH1text += " " + this.preposition + " " + this.thePrimaryPersonName;
	}
	// alert("Found the Header");
	if (headerType == 'bigOnly') {
		theHeader.innerHTML = '<div id=WikiTreeLogoDIV class="logo"><a class="nohover" target=_blank href="https://wikitree.com"><img id=WikiTreeLogoIMG src="https://wikitree.com/images/wikitree-small.png.pagespeed.ce.ZviLsYS9rH.png" border="0" width="250" alt="WikiTree: Where genealogists collaborate" title="WikiTree: Where genealogists collaborate"/></a></div>';					
		theHeader.innerHTML +=  '<div id="appNameAtTop" style="display:inline-block;"><H1 id=H1inBigHeader>' + headerH1text + '</H1></div>' ; 
		theHeader.innerHTML += this.bigMenuHTML; //'<ul class="pureCssMenu pureCssMenum">						<li><a class="pureCssMenui0" target=_blank href="https://www.wikitree.com/wiki/Special:Home"><span class="person">My WikiTree</span></a>								<ul class="pureCssMenum">									<li><a class="pureCssMenui" href="?ph=1&NumGens=5&id=Clarke-11007" title="Create a Fan Chart for Clarke-11007">My Fan Chart</a></li>									<li><a class="pureCssMenui" target=_blank href="https://wikitree.com/genealogy/Clarke-Family-Tree-11007" title="Your family tree and a personalized guide to genealogy tools on WikiTree"><b>Family Tree &amp; Tools</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Special:Home" title="Your personalized WikiTree home page"><b>Nav Home Page</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Clarke-11007" title="Visit your WikiTree profile">Profile</a></li>									<li><a class="pureCssMenui" href="?ph=3&action=logout" title="Sign out of your WikiTree account">Logout</a></li>								</ul>						</li>					</ul>';
		otherHeaderStuff.style.display = 'block';
		var tableText = "<TR>" + this.bigBtnBarHTML + "</TR>";
		tABLEinBigHeader.innerHTML = tableText;

	} else if (headerType == 'big') {
		headerH1text = this.appName;
		theHeader.innerHTML = '<div  id=WikiTreeLogoDIV class="logo"><a class="nohover" target=_blank href="https://wikitree.com"><img id=WikiTreeLogoIMG src="https://wikitree.com/images/wikitree-small.png.pagespeed.ce.ZviLsYS9rH.png" border="0" width="250" alt="WikiTree: Where genealogists collaborate" title="WikiTree: Where genealogists collaborate"/></a></div>';					
		theHeader.innerHTML +=  '<div id="appNameAtTop" style="display:inline-block;"><H1 id=H1inBigHeader>' + headerH1text + '</H1></div>' ; 
		// theHeader.innerHTML += headerH1text; //'<ul class="pureCssMenu pureCssMenum">						<li><a class="pureCssMenui0" target=_blank href="https://www.wikitree.com/wiki/Special:Home"><span class="person">My WikiTree</span></a>								<ul class="pureCssMenum">									<li><a class="pureCssMenui" href="?ph=1&NumGens=5&id=Clarke-11007" title="Create a Fan Chart for Clarke-11007">My Fan Chart</a></li>									<li><a class="pureCssMenui" target=_blank href="https://wikitree.com/genealogy/Clarke-Family-Tree-11007" title="Your family tree and a personalized guide to genealogy tools on WikiTree"><b>Family Tree &amp; Tools</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Special:Home" title="Your personalized WikiTree home page"><b>Nav Home Page</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Clarke-11007" title="Visit your WikiTree profile">Profile</a></li>									<li><a class="pureCssMenui" href="?ph=3&action=logout" title="Sign out of your WikiTree account">Logout</a></li>								</ul>						</li>					</ul>';
		theHeader.innerHTML += this.bigMenuHTML; //'<ul class="pureCssMenu pureCssMenum">						<li><a class="pureCssMenui0" target=_blank href="https://www.wikitree.com/wiki/Special:Home"><span class="person">My WikiTree</span></a>								<ul class="pureCssMenum">									<li><a class="pureCssMenui" href="?ph=1&NumGens=5&id=Clarke-11007" title="Create a Fan Chart for Clarke-11007">My Fan Chart</a></li>									<li><a class="pureCssMenui" target=_blank href="https://wikitree.com/genealogy/Clarke-Family-Tree-11007" title="Your family tree and a personalized guide to genealogy tools on WikiTree"><b>Family Tree &amp; Tools</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Special:Home" title="Your personalized WikiTree home page"><b>Nav Home Page</b></a></li>									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Clarke-11007" title="Visit your WikiTree profile">Profile</a></li>									<li><a class="pureCssMenui" href="?ph=3&action=logout" title="Sign out of your WikiTree account">Logout</a></li>								</ul>						</li>					</ul>';
		otherHeaderStuff.style.display = 'block';
		h1inBigHeader.innerHTML = headerH1text;
		var tableText = "<TR>" + this.bigBtnBarHTML + "<TD align=right><A  style='cursor:pointer;' onclick=swapHeader('small');>&#x2B06;</A></TD></TR>";
		tABLEinBigHeader.innerHTML = tableText;

	} else {
		// theHeader.innerHTML = '<table valign=top align=center width=100%><TR><TD width=60px>' + this.lilMenuHTML + '</TD><TD><H3 style="align:left;">' + headerH1text + '</H3></TD> ' + this.bigBtnBarHTML  + '<TD  align=right>						<A onclick="swapHeader(\'big\');">&#x2B07;</A>		</TD></TR></table>';
		if (this.lilAppName) {
			headerH1text = this.lilAppName;
		}
		theHeader.innerHTML = '<table valign=top align=center width=100%><TR><TD><H3 style="align:left;">' + headerH1text + '</H3></TD><TD width=60px>' + this.lilMenuHTML + '</TD><TD width=30px>&nbsp;</TD>' + this.bigBtnBarHTML  + '<TD  align=right>						<A  style="cursor:pointer;"  onclick="swapHeader(\'big\');">&#x2B07;</A>		</TD></TR></table>';
		otherHeaderStuff.style.display = 'none';
		
		if(theHeader.innerHTML.substring(0,6) == "&nbsp;") {
			// alert(theHeader.innerHTML.substring(0,6));
			 theHeader.innerHTML = theHeader.innerHTML.replace("&nbsp;","");
		}

	}

	adjustAllMenuCheckRadioItems();
	adjustCustomOptionsAfterHeaderSwap();
}

function copyToClipboard( whichType, AlertMsgIntro ) {			
			var whichCheckBox = "show" + whichType + "TextArea";
			var whichTextArea =  whichType + "Code";
			var isChecked = (document.getElementById(whichCheckBox).checked == true);

			
			document.getElementById(whichTextArea).style.display = "block";
			
			var newLine = '\n'; 
			  /* Get the text field */
			  var copyText = document.getElementById(whichTextArea);		  
			  /* Select the text field */
			  copyText.select();
			  copyText.setSelectionRange(0, 99999); /*For mobile devices*/
			  var typeOfCode = whichTextArea.substr(0, whichTextArea.length - 4).toUpperCase();
			  /* Copy the text inside the text field */
			  document.execCommand('copy');
			  toggleDIV(whichType + "Code");
			  /* Alert the copied text */

			  if (typeOfCode.search("HTML") > -1 ) {
			  	// realTypeOfCode = typeOfCode.substr(0, typeOfCode.search("HTML") );
			  	alertMsg = "HTML code for " + AlertMsgIntro + ' copied to your clipboard.' + newLine + newLine + 'Use CTRL + V (on a PC) or CMD + V (on a Mac)\nto paste this HTML code into your web page.';
			  } else {

			  	alertMsg =  AlertMsgIntro + ' copied to your clipboard.' + newLine + newLine + 'Use CTRL + V (on a PC) or CMD + V (on a Mac)\nto paste this WikiText code into \nyour Profile or into a Free Space page.';
			  }

			  alert (alertMsg);

			  document.getElementById(whichCheckBox).checked = false;
			  
			}

function adjustAllMenuCheckRadioItems() {
	for (var i = 0; i < menuTogglesArray.length  ; i++) {
		let valueTF = menuTogglesArray[i].isChecked ;
		
		let baseText = menuTogglesArray[i].baseText; 
		if (valueTF == true) {
			theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
		} else {
			theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + baseText;
		}
		let bigMenuID = 'bigMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
		let lilMenuID = 'lilMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
		if (document.getElementById(bigMenuID)) {document.getElementById(bigMenuID).innerHTML = theMiniItem2Display;}
		if (document.getElementById(lilMenuID)) {document.getElementById(lilMenuID).innerHTML = theMiniItem2Display;}
		
	
	}
	adjustAppBarOptions();

	let headerDisplayStyle = 'block';
	if (headerType == 'small') {
		headerDisplayStyle = 'none';
	}
	document.getElementById("LoadingHeader").style.display = headerDisplayStyle;
	document.getElementById("TickerTape").style.display = headerDisplayStyle;
	document.getElementById("LoadingMessage").style.display = headerDisplayStyle;

	if (headerType == 'small') {
		if (chartType == 'tree') {
			document.getElementById("lilTopMenuCat1").style.display = "none";
		} else  {
			document.getElementById("lilTopMenuCat1").style.display = "inline-block";
		}
	} else {
		if (chartType == 'tree') {
			document.getElementById("bigTopMenuCat1").style.display = "none";
		} else  {
			document.getElementById("bigTopMenuCat1").style.display = "inline-block";
		}
	}

}

 

function adjustMenuNamedItem(fnName, value) {
	console.log("updateFont - IN the adjustMenuNamedItem function!", fnName , value);
	let baseText = "";
	let theMiniItem2Display = "";
	for (var i = 0; i < menuTogglesArray.length  ; i++) {
		if (menuTogglesArray[i].action == fnName) {
			console.log("updateFont - FOUND : " , fnName);
			theMiniItem2Display = value;
			// baseText = menuTogglesArray[i].baseText; 
			// if (menuTogglesArray[i].parm.indexOf(value) >  -1 && menuTogglesArray[i].parm.indexOf(value) < 5 ) {
			// 	console.log("Menu Radio Item ", value, " at ", menuTogglesArray[i].parm.indexOf(value) , " from ", menuTogglesArray[i].parm);
			// 	theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
			// 	menuTogglesArray[i].isChecked = true;
			// } else {
			// 	theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + baseText;
			// 	menuTogglesArray[i].isChecked = false;
			// }
			let bigMenuID = 'bigMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			let lilMenuID = 'lilMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			if (document.getElementById(bigMenuID)) {document.getElementById(bigMenuID).innerHTML = theMiniItem2Display;}
			if (document.getElementById(lilMenuID)) {document.getElementById(lilMenuID).innerHTML = theMiniItem2Display;}
			
		}
	}
}

function adjustMenuRadioItem(fnName, value) {
	let baseText = "";
	let theMiniItem2Display = "";
	for (var i = 0; i < menuTogglesArray.length  ; i++) {
		if (menuTogglesArray[i].action == fnName) {
			baseText = menuTogglesArray[i].baseText; 
			if (menuTogglesArray[i].parm.indexOf(value) >  -1 && menuTogglesArray[i].parm.indexOf(value) < 5 ) {
				console.log("Menu Radio Item ", value, " at ", menuTogglesArray[i].parm.indexOf(value) , " from ", menuTogglesArray[i].parm);
				if (value.indexOf("ToggleX") > 0) {
					if (menuTogglesArray[i].isChecked == true) {
						theMiniItem2Display = HTML_X + HTML_SPACE + baseText;
						menuTogglesArray[i].isChecked = false;
					} else {
						theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
						menuTogglesArray[i].isChecked = true;
					} 


				} else {
					theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
					menuTogglesArray[i].isChecked = true;

				}
			} else {
				theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + baseText;

				menuTogglesArray[i].isChecked = false;
			}
			let bigMenuID = 'bigMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			let lilMenuID = 'lilMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			if (document.getElementById(bigMenuID)) {document.getElementById(bigMenuID).innerHTML = theMiniItem2Display;}
			if (document.getElementById(lilMenuID)) {document.getElementById(lilMenuID).innerHTML = theMiniItem2Display;}
			
		}
	}
}

function adjustMenuCheckItem(fnName, valueTF) {
	let baseText = "";
	let theMiniItem2Display = "";
	for (var i = 0; i < menuTogglesArray.length && baseText == ""; i++) {
		if (menuTogglesArray[i].action == fnName) {
			baseText = menuTogglesArray[i].baseText; 
			if (valueTF == true) {
				theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
			} else {
				theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + baseText;
			}
			menuTogglesArray[i].isChecked = valueTF;
			let bigMenuID = 'bigMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			let lilMenuID = 'lilMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			if (document.getElementById(bigMenuID)) {document.getElementById(bigMenuID).innerHTML = theMiniItem2Display;}
			if (document.getElementById(lilMenuID)) {document.getElementById(lilMenuID).innerHTML = theMiniItem2Display;}
			
		}
	}
}
function adjustMenuCheckOrXItem(fnName, valueTF) {
	let baseText = "";
	let theMiniItem2Display = "";
	for (var i = 0; i < menuTogglesArray.length && baseText == ""; i++) {
		if (menuTogglesArray[i].action == fnName) {
			baseText = menuTogglesArray[i].baseText; 
			if (valueTF == true) {
				theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + baseText;
			} else {
				theMiniItem2Display = HTML_X + HTML_SPACE + baseText;
			}
			menuTogglesArray[i].isChecked = valueTF;
			let bigMenuID = 'bigMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			let lilMenuID = 'lilMenu' + menuTogglesArray[i].menuNum + 'item' + menuTogglesArray[i].itemNum + 'text';
			if (document.getElementById(bigMenuID)) {document.getElementById(bigMenuID).innerHTML = theMiniItem2Display;}
			if (document.getElementById(lilMenuID)) {document.getElementById(lilMenuID).innerHTML = theMiniItem2Display;}
			
		}
	}
}

var	theMouseXpos = 0;
var	theMouseYpos = 0;

function updateMousePosition(e) {
	theMouseXpos = e.pageX;
	theMouseYpos = e.pageY;
	console.log("New Mouse @ ", theMouseXpos , theMouseYpos);
}

function buildMenus() {
	console.log("BUILDING MENUS AGAIN!");
	document.addEventListener('click', updateMousePosition, true);

	var menuHTML1 = '<ul id=theBigMenuUL class="pureCssMenu pureCssMenum">';
	var menuHTML0 = '<ul id=theLilMenuUL class="pureCssMenu pureCssMenum"><li><a><span class="person">Menu</span></a><ul class="pureCssMenui">';
	var btnBarHTML = '';
	// HEADER MENU ARRAY : 0 = not logged in // 1 = Logged in

	// For ALL Menu Arrays (HeaderMenuArray AND appMenuArray) 
	// --> top level array is for the Menu category (File / Edit / etc...) 
	// [ CategoryName , CategoryIcon class, link type (URL / URLblank / onclick) , URL, Title (hover text), T/F : text needs customization replace functions, ARRAY of ITEMS]
	// -->  Each Array in the ARRAY of ITEMS has this format:
	// [ Item Name ,  link type (URL / URLblank / onclick / onclickRadio / onclickCheck) , URL, Title (hover text), T/F : text needs customization replace functions ]


	// CREATE FIRST MENU ITEM ON MENU BAR:  The LOGIN / MY WIKITREE MENU
	// for (var i = 0 ; i <  this.headerMenuArray.length ; i++) { // for loop used in initial testing - now - use only index 0 or 1 based on logged in status
		var i = 0;
		if (this.isLoggedIn == true) {
			i = 1;
		}
		// alert("Logged in: " + this.isLoggedIn + " : " + i);
		// console.log(" WikiTree_UserName1 = " ,  WikiTree_UserName1);
		// console.log(" wikitree.session.user_name = " ,  wikitree.session.user_name);
		// console.log(" - begins @ ", wikitree.session.user_name.indexOf("-"));
		// console.log("lilAppName = ", lilAppName);

		var preUserName = "ABCD";
		var postUserName = "1234";
		var fullUserName = "ABCD1234";

		let pleaseLoginSPAN = document.getElementById('PleaseLoginSPAN');
		if (wikitree.session.user_name){
			preUserName = wikitree.session.user_name.substring(0, wikitree.session.user_name.indexOf("-"));
			postUserName = wikitree.session.user_name.substring(wikitree.session.user_name.indexOf("-") + 1);
			fullUserName = wikitree.session.user_name;
			if (pleaseLoginSPAN) {pleaseLoginSPAN.style.display = "none";}
		}  else {
			if (pleaseLoginSPAN) {pleaseLoginSPAN.style.display = "block";}
		}
		console.log("pre / post / full  = ",preUserName, "*",  postUserName, "*", fullUserName);

		var menuCategory = this.headerMenuArray[i];
		var urlEq = '';
		var appID = lilAppName.replace("-","");


		if (menuCategory[2] == 'URL') {
			urlEq = "href=";
		} else if (menuCategory[2] == 'URLblank') {
			urlEq = "target=_blank href=";
		} else if (menuCategory[2] == 'onclick') {
			urlEq = "onclick=";
		} else if (menuCategory[2] == 'onclickRadio') {
			urlEq = "onclick=";
		} else if (menuCategory[2] == 'onclickCheck') {
			urlEq = "onclick=";
		} else if (menuCategory[2] == 'onclickCheckOrX') {
			urlEq = "onclick=";
		}
		menuHTML1 += '<li><a ' + urlEq  + menuCategory[3] + ' title="' + menuCategory[4] + '"><span class="' + menuCategory[1] + '">' + menuCategory[0] + '</span></a>' ;
		menuHTML0 += '<li><a  class="pureCssMenui" ' + urlEq  + menuCategory[3] + ' title="' + menuCategory[4] + '"><span class="' + menuCategory[1] + '">' + menuCategory[0] + '</span></a>' ;
		var miniMenu = menuCategory[6];
		//["My Fan Chart", "URL", "?ph=1&NumGens=5&id=ABCD1234" , "Create a Fan Chart for ABCD1234" , true] ,
		//<ul class="pureCssMenum">
			//	<li><a class="pureCssMenui" href="?ph=1&NumGens=5&id=Clarke-11007" title="Create a Fan Chart for Clarke-11007">My Fan Chart</a></li>
		if (miniMenu.length > 0) {
			menuHTML1 += '<ul class="pureCssMenum">';
			menuHTML0 += '<ul class="pureCssMenui">';
			for (var j = 0; j <  miniMenu.length ; j++) {
				var miniItem = miniMenu[j];
				// if (j==0) {
					miniItem[0] = miniItem[0].replace("APP_NAME", this.appName).replace("Super Big ", "");
					miniItem[2] = miniItem[2].replace("APP_ID", appID);
					miniItem[2] = miniItem[2].replace("ABCD1234", fullUserName);
					miniItem[2] = miniItem[2].replace("ABCD", preUserName);
					miniItem[2] = miniItem[2].replace("1234", postUserName);
					miniItem[3] = miniItem[3].replace("ABCD1234", fullUserName);
					miniItem[3] = miniItem[3].replace("APP_NAME", this.appName).replace("Super Big ", "");

				// }
				var urlEq = '';
				if (miniItem[1] == 'URL') {
					urlEq = "href=";
				} else if (miniItem[1] == 'URLblank') {
					urlEq = "target=_blank href=";
				} else if (miniItem[1] == 'onclick') {
					urlEq = "onclick=";
				}
				menuHTML1 += '<li><a class="pureCssMenui"  ' + urlEq + '"' + miniItem[2] + '" title="' + miniItem[3] + '">' + miniItem[0] + '</a></li>';
				menuHTML0 += '<li><a class="pureCssMenui"  ' + urlEq + '"' + miniItem[2] + '" title="' + miniItem[3] + '">' + miniItem[0] + '</a></li>';
			}
			menuHTML1 += '</ul>';
			menuHTML0 += '</ul>';
		}								


		menuHTML1 += '</li>';
		menuHTML0 += '</li>';

	// }

	// CREATE ALL SUBSEQUENT MENU ITEMS - BASED ON SPECIFIC APP ARRAY (found in customVars_APPNAME.js)
	for (var i = 0 ; i <  this.appMenuArray.length ; i++) {

		var menuCategory = this.appMenuArray[i];
		menuHTML1 += '<li id="bigTopMenuCat' + i + '"><a><span class="' + menuCategory[1] + '">' + menuCategory[0] + '</span></a>' ;
		menuHTML0 += '<li id="lilTopMenuCat' + i + '"><a  class="pureCssMenui" ><span class="' + menuCategory[1] + '">' + menuCategory[0] + '</span></a>' ;
		var miniMenu = menuCategory[6];
		
		//["My Fan Chart", "URL", "?ph=1&NumGens=5&id=ABCD1234" , "Create a Fan Chart for ABCD1234" , true] ,
		//<ul class="pureCssMenum">
			//	<li><a class="pureCssMenui"' + miniItem[2] + '" title="' + miniItem[3] + '">My Fan Chart</a></li>
		// ["Toggle Photo", "onclickCheck", "togglePhoto();", "Toggle Photo for central person", false, true] 	
		if (miniMenu.length > 0) {
			menuHTML1 += '<ul id=bigAppMenuUL' + i + ' class="pureCssMenum">';
			menuHTML0 += '<ul id=lilAppMenuUL' + i + ' class="pureCssMenui">';
			for (var j = 0; j <  miniMenu.length ; j++) {
				var miniItem = miniMenu[j];
				// replace individual menu items that have placeholders for WikiTree Usernames (e.g. Clarke-11007 to replace ABCD1234)
				// most often used for History menu, but potentially could be used elsewhere too ... who knows ?
				miniItem[0] = miniItem[0].replace("ABCD1234", fullUserName);
				miniItem[2] = miniItem[2].replace("ABCD1234", fullUserName);
				if (miniItem[3]) {miniItem[3] = miniItem[3].replace("ABCD1234", fullUserName);}

				var theMiniItem2Display = miniItem[0];
				var urlEq = '';
				if (miniItem[1] == 'URL') {
					urlEq = "href=";
				} else if (miniItem[0] == 'FontSelectorMenuItem') {
					// theMiniItem2Display  = "<span style='display:inline; font-family:Arial'>A</span> <span style='display:inline; font-family:Courier'>C</span> <span style='display:inline; font-family:Times'>T</span> <span style='display:inline; font-family:Script'>S</span> <span style='font-family:Fantasy'>F</span>";
					theMiniItem2Display  = HTML_SPACE + HTML_SPACE + "<img id=theFontSelectorImg style='width:100px; height:16px;' src=https://apps.wikitree.com/apps/clarke11007/pix/SixDfonts.png />";
					urlEq = "onclick=";
				} else if (miniItem[1] == 'onclickSelector') {
					// theMiniItem2Display  = "<span style='display:inline; font-family:Arial'>A</span> <span style='display:inline; font-family:Courier'>C</span> <span style='display:inline; font-family:Times'>T</span> <span style='display:inline; font-family:Script'>S</span> <span style='font-family:Fantasy'>F</span>";
					theMiniItem2Display  =  HTML_SPACE +  "<img id=" + miniItem[0] + "Img style='width:118px; height:16px;' src=https://apps.wikitree.com/apps/clarke11007/pix/" + miniItem[0] + ".png />";
					urlEq = "onclick=";
				} else if (miniItem[1] == 'URLblank') {
					urlEq = "target=_blank href=";
				} else if (miniItem[1] == 'onclick') {
					urlEq = "onclick=";
				} else if (miniItem[1] == 'onclickCycle') {
					urlEq = "onclick=";
					let whereRoundBracket = miniItem[2].indexOf("(");
					let actionString = miniItem[2].substring(0,whereRoundBracket);
					let parmString = miniItem[2].substring(whereRoundBracket);
					menuTogglesArray.push({menuNum:i, itemNum:j,isChecked:miniItem[5], baseText:miniItem[0], action:actionString, parm:parmString});
				} else if (miniItem[1] == 'onclickRadio') {
					urlEq = "onclick=";
					if (miniItem[5] == true) {
						theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + miniItem[0];
					} else {
						theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + miniItem[0];
					}

					let whereRoundBracket = miniItem[2].indexOf("(");
					let actionString = miniItem[2].substring(0,whereRoundBracket);
					let parmString = miniItem[2].substring(whereRoundBracket);
					menuTogglesArray.push({menuNum:i, itemNum:j,isChecked:miniItem[5], baseText:miniItem[0], action:actionString, parm:parmString});

				} else if (miniItem[1] == 'onclickCheck' || miniItem[1] == 'onclickCheckOrX') {
					urlEq = "onclick=";
					if (miniItem[5] == true) {
						theMiniItem2Display = HTML_CHECKMARK + HTML_SPACE + miniItem[0];
					} else {
						if (miniItem[1] == 'onclickCheck' ) {
							theMiniItem2Display = HTML_SPACE + HTML_SPACE + HTML_SPACE + miniItem[0];
						} else  {
							theMiniItem2Display = HTML_X + HTML_SPACE + miniItem[0];
						}
					}
					let whereRoundBracket = miniItem[2].indexOf("(");
					let actionString = miniItem[2].substring(0,whereRoundBracket);
					let parmString = miniItem[2].substring(whereRoundBracket);
					menuTogglesArray.push({menuNum:i, itemNum:j,isChecked:miniItem[5], baseText:miniItem[0], action:actionString, parm:parmString});
				}

				menuHTML1 += '<li id=bigAppMenuUL' + i + 'LI' + j + ' ><a id="bigMenu' + i + 'item' + j + 'A" class="pureCssMenui" ' + urlEq + '"' + miniItem[2] + '" title="' + miniItem[3] + '"><div id="bigMenu' + i + 'item' + j + 'text">' + theMiniItem2Display + '</div></a></li>';
				menuHTML0 += '<li id=lilAppMenuUL' + i + 'LI' + j + ' ><a id="lilMenu' + i + 'item' + j + 'A" class="pureCssMenui" ' + urlEq + '"' + miniItem[2] + '" title="' + miniItem[3] + '"><div id="lilMenu' + i + 'item' + j + 'text">' + theMiniItem2Display + '</div></a></li>';
			}
			menuHTML1 += '</ul>';
			menuHTML0 += '</ul>';
		}								
 

		menuHTML1 += '</li>';
		menuHTML0 += '</li>';

	}
	menuHTML1 += '</ul>';
	menuHTML0 += '</ul></li></ul>';
	this.bigMenuHTML = menuHTML1;
	this.lilMenuHTML = menuHTML0;
	console.log("menuTogglesArray:", menuTogglesArray);
	// CREATE ALL BUTTON BAR ITEMS - BASED ON SPECIFIC APP BUTTON BAR ARRAY (found in customVars_APPNAME.js)
	var currentTD = 'none';
	var numLeftBtns = 0;
	var numRightBtns = 0;
	for (var i = 0 ; i <  this.appButtonBarArray.length ; i++) {
		var btnArray = this.appButtonBarArray[i]; // array for one individual button in the Button Bar

		// SIX types of button definitions:

		// [ ID  , Placement , TypeOfLink , URL, IMG or Text , IMG src  OR Text string, Height, T/F : AlwaysShow even if not logged in, [ optional:  extra Width multiplier / or / positioning]

		// examples:
		// ["180fan", "left", "URL", "fan.php?ph=3&Ang=90", "img" ,"pix/fan180.png", 20, true],
		//                     ===
		// ["ancMCard", "left", "onclick", "toggleAncMCard('mydiv');", "img" ,"pix/fanPopup.png", 25, true, 2], 
		//                       =======
		// Note: extra parameter in above example for double wide btn (after true)

		// ["PDFdivAtag", "left", "onclick", "toggleAncMCard('prePDF');", "text","&nbsp;&#x1F4BE;&nbsp;", 25, true, "bottom"],
		//                       

		// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in]

		// example:
		// ["numGensStepper", "centre", "stepper", "# generations", 3, 5 , 11, true], 
		//                               =======

		// ["gameTypeLabel", "left", "text", "", "text" ,"Game Type:", 20 , true] // LABELS
		//                            ====
		// ["gameTypeRadio", "left", "checkbox", "showOptions", "options" ,"Dates|Places", 20, true ] // Checkboxes
		//                            ========
		// ["gameTypeRadio", "left", "radio", "toggleGameType", "options" ,"Traditional|Scramble", 20, true ] // RADIO BUTTONS
		//                            =====
		// ["gameTypeRadio", "left", "radioImage", "toggleGameType", "options" ,"pix/a1.png|pix/a2.png|pix/a3.png", 20, true ] 
		//                            ==========         // RADIO BUTTONS using IMAGES instead of text and radio button widget    

		// ["spacer", "right", "BR", "", "text" ,"&nbsp;", 20 , true]	// LINE BREAK if you really want your button bar in two rows
		//                      ==


		if (i==0) {
			// Need to start off with TD for LEFT aligned buttons
			btnBarHTML += "<TD id=LeftmostTD align=left width=111px>&nbsp;";
			currentTD = 'left';
		}
		// if (this.isLoggedIn || btnArray[7] ) { // you ARE logged in - OR - the button is ALWAYS visible --> so show the button already!
		if (btnArray[1] != currentTD) {
			btnBarHTML += "&nbsp;</TD>";
			if (currentTD == 'left') { // if the previous TD was LEFT ... then we want to FORCE a CENTER TD - even if there is nothing to fill it with
				btnBarHTML += "<TD align=center>&nbsp;";
				currentTD = 'center';
			}
				
			if (btnArray[1] != currentTD) { // NOW ... the current is either the newly created or already existing CENTER TD, 
											// but if the upcoming btnArray is RIGHT - we need to end this TD and start the RIGHT one
				btnBarHTML += "&nbsp;</TD>";
				btnBarHTML += "<TD align=right width=111px>&nbsp;";
				currentTD = 'right';				
			}
		
		}
		if (btnArray[2] == 'stepper') {
			btnBarHTML += stepperHTML ( btnArray ); // function that will auto-generate stepper HTML code - very handy!
		} else 	if (btnArray[2] == 'decStepper') {
			btnBarHTML += decStepperHTML ( btnArray ); // function that will auto-generate decStepper HTML code - very handy! (the DECREASE only button)
		} else 	if (btnArray[2] == 'incStepper') {
			btnBarHTML += incStepperHTML ( btnArray ); // function that will auto-generate incStepper HTML code - very handy! (the INCREASE only button)

		} else if (btnArray[2] == 'text') {
			if (btnArray[9] && btnArray[9].indexOf("TD|") > -1) {
				if (i > 0) {
					let IDforTD = btnArray[9].substring(3);
					btnBarHTML += "</TD><TD id=" + IDforTD + "TD align=left>";
				}
			}
			btnBarHTML +=  "<span id=" + btnArray[0] + "span>" + "&nbsp;" + btnArray[5]  + "&nbsp;" + "</span>"; // function that will auto-generate text label HTML code - very basic!			
		} else if (btnArray[2] == 'inputText') {
			btnBarHTML +=  "<span id=" + btnArray[0] + "span>" + "<input id=" + btnArray[0] + " size=13 type=text value=\"" + btnArray[5]  + "\" onchange=" + btnArray[3] + ">" + "</span>"; // function that will auto-generate text label HTML code - very basic!			
		} else if (btnArray[2] == 'inputTextSmall') {
			btnBarHTML +=  "<span id=" + btnArray[0] + "span>" + "<input id=" + btnArray[0] + " size=4 style='padding:2px' type=text value=\"" + btnArray[5]  + "\" onchange=" + btnArray[3] + ">" + "</span>"; // function that will auto-generate text label HTML code - very basic!			
		
		} else if (btnArray[2] == 'player') {
			btnBarHTML += playerHTML ( btnArray ); // function that will auto-generate a set of Player Controls in  HTML code - very handy!

		} else if (btnArray[2] == 'radio') {
			btnBarHTML += radioHTML ( btnArray ); // function that will auto-generate radio btn HTML code - very handy!
		} else if (btnArray[2] == 'radioImage') {
			btnBarHTML += radioImageHTML ( btnArray ); // function that will auto-generate radio btn HTML code - very handy!

		} else if (btnArray[2] == 'radioImageOnly') {
			btnBarHTML += radioImageOnlyHTML ( btnArray ); // function that will auto-generate radio btn HTML code - very handy!

		} else if (btnArray[2] == 'checkbox') {
			btnBarHTML += checkboxHTML ( btnArray ); // function that will auto-generate checkbox HTML code - very handy!

		} else if (btnArray[2].indexOf('dropdown') > -1 ) {
			btnBarHTML += dropdownHTML ( btnArray ); // function that will auto-generate dropdown HTML code - very handy!

		} else if (btnArray[2] == 'BR') {
			btnBarHTML += "<BR/>";
		} else {
			var Astart = '';
			var Amiddle = '';
			var Aend = '</A>';
			if (btnArray[2] == 'URL') {
				// Astart = "<A class='noUnderline' id=" + btnArray[0] + " href=" + btnArray[3] + ">";
				Astart = "<A id=" + btnArray[0] + "LINK class='noUnderline'  href=" + btnArray[3] + ">";
			} else if (btnArray[2] == 'onclick') {
				// Astart = "<A class='noUnderline' id=" + btnArray[0] + " onclick=" + btnArray[3] + ">";
				Astart = "<A  id=" + btnArray[0] + "CLICK class='noUnderline'  style='cursor:pointer;'  onclick=" + btnArray[3] + ">";
			}
			if (btnArray[4] == 'img') {
				Amiddle = "<img src='" + btnArray[5] + "' height=" + btnArray[6] + "px>";
			} else if (btnArray[4] == 'text') {

				Amiddle = "<SPAN style='font-size:" + btnArray[6] + "; text-decoration:none;'>" +  btnArray[5] +"</SPAN>" ;
			}

			btnBarHTML +=  "&nbsp;" + Astart + Amiddle + Aend + "&nbsp;";

		}
		if (currentTD == 'left') {
			numLeftBtns ++;
			if (btnArray[8] && btnArray[8] > 1) {
				numLeftBtns += btnArray[8] - 1; // in case of extra wide buttons
			}
		} else if (currentTD == 'right') {
			numRightBtns ++;
		}
	}

	if (currentTD != 'none') {
		btnBarHTML += "&nbsp;</TD>";
		var maxNumLorRbuttons = Math.max(numLeftBtns, numRightBtns) ;
		var replace111pxWith = (50 * maxNumLorRbuttons) + "px";
		btnBarHTML = btnBarHTML.replace(/111px/g, replace111pxWith);
	}

	this.bigBtnBarHTML = btnBarHTML;
	this.lilBtnBarHTML = btnBarHTML;
}

function stepperHTML(btnArray) {
	// alert ("length = " + this.allSteppers.length);
	this.allSteppers.push(btnArray);
	// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in]
		// example:
		// ["numGensStepper", "centre", "stepper", "# generations", 3, 5 , 11, true],
	// return '&nbsp;< ' + btnArray[5] + " " + btnArray[3] + " >&nbsp;";
	// return '&nbsp;<A class=noUnderline><font color=blue>&#11013;</font></A> ' + btnArray[5] + " " + btnArray[3] + " <A class=noUnderline><font color=red>&#10145;</font></A>&nbsp;";
	let stepperCode = "<span id=" + btnArray[0] +  "span>";
	stepperCode += '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=decStepper("' + btnArray[0] + '")><span id=' +  btnArray[0] + 'DEC><font color=blue>&#9664;</font></span></A> <span id=' + btnArray[0] + 'value>' + btnArray[5] + "</span> " + btnArray[3] + '<A class=noUnderline  style="cursor:pointer;" onclick=incStepper("' + btnArray[0] + '")><span id=' +  btnArray[0] + 'INC><font color=red>&#9654;</font></span></A>&nbsp;';
	stepperCode += "</span>";
	return stepperCode;
}

function decStepperHTML(btnArray) {
	// alert ("length = " + this.allSteppers.length);
	this.allSteppers.push(btnArray);
	// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in]
		// example:
		// ["numGensStepper", "centre", "stepper", "# generations", 3, 5 , 11, true],
	// return '&nbsp;< ' + btnArray[5] + " " + btnArray[3] + " >&nbsp;";
	// return '&nbsp;<A class=noUnderline><font color=blue>&#11013;</font></A> ' + btnArray[5] + " " + btnArray[3] + " <A class=noUnderline><font color=red>&#10145;</font></A>&nbsp;";
	let stepperCode = "<span id=" + btnArray[0] +  "span>";
	stepperCode += '<A class=noUnderline style="cursor:pointer;" onclick="' + btnArray[3] + '")><span id=' +  btnArray[0] + 'DEC><font color=blue>&#9664;</font></span></A>' ;
	stepperCode += "</span>";
	return stepperCode;
}

function incStepperHTML(btnArray) {
	// alert ("length = " + this.allSteppers.length);
	this.allSteppers.push(btnArray);
	// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in]
		// example:
		// ["numGensStepper", "centre", "stepper", "# generations", 3, 5 , 11, true],
	// return '&nbsp;< ' + btnArray[5] + " " + btnArray[3] + " >&nbsp;";
	// return '&nbsp;<A class=noUnderline><font color=blue>&#11013;</font></A> ' + btnArray[5] + " " + btnArray[3] + " <A class=noUnderline><font color=red>&#10145;</font></A>&nbsp;";
	let stepperCode = "<span id=" + btnArray[0] +  "span>";
	stepperCode +=   '<A class=noUnderline  style="cursor:pointer;" onclick="' + btnArray[3] + '")><span id=' +  btnArray[0] + 'INC><font color=red>&#9654;</font></span></A>';
	stepperCode += "</span>";
	return stepperCode;
}

function playerHTML(btnArray) {
	// alert ("length = " + this.allSteppers.length);
	// this.allSteppers.push(btnArray);
	// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in]
		// example:
		// ["numGensStepper", "centre", "stepper", "# generations", 3, 5 , 11, true],
	// return '&nbsp;< ' + btnArray[5] + " " + btnArray[3] + " >&nbsp;";
	// return '&nbsp;<A class=noUnderline><font color=blue>&#11013;</font></A> ' + btnArray[5] + " " + btnArray[3] + " <A class=noUnderline><font color=red>&#10145;</font></A>&nbsp;";
	let playerCode = "<span id=" + btnArray[0] +  "span>";
	//'<span id=' + btnArray[0] + 'value>' + btnArray[5] + "</span> " + btnArray[3] + '<A class=noUnderline  style="cursor:pointer;" onclick=incStepper("' + btnArray[0] + '")><span id=' +  btnArray[0] + 'INC><font color=red>&#9654;</font></span></A>&nbsp;';

		// playerCode += "<span id=" + btnArray[0] +  "BB>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("BB"); ><font color=blue>|&#9664;</font></A></span>';
		// playerCode += "<span id=" + btnArray[0] +  "B>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("B"); ><B><font color=blue><</font></B></A></span>';
		// playerCode += "<span id=" + btnArray[0] +  "Play>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("Go"); ><font color=green size=16>&#9654;</font></A></span>';
		// playerCode += "<span id=" + btnArray[0] +  "Pause style='display:none;'>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("Stop"); ><B><font color=green size=16>||</font></B></A></span>';
		// playerCode += "<span id=" + btnArray[0] +  "F>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("F"); ><B><font color=red>></font></B></A></span>';
		// playerCode += "<span id=" + btnArray[0] +  "FF>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("FF"); ><font color=red>&#9654;|</font></A></span>';

		playerCode += "<span id=" + btnArray[0] +  "BB>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("BB"); ><img src=pix/playerBB.png></A></span>';
		playerCode += "<span id=" + btnArray[0] +  "B>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("B"); ><B><img src=pix/playerB.png></B></A></span>';
		playerCode += "<span id=" + btnArray[0] +  "Play>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("Go"); ><img src=pix/playerPlay.png></A></span>';
		playerCode += "<span id=" + btnArray[0] +  "Pause style='display:none;'>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("Stop"); ><B><img src=pix/playerPause.png></B></A></span>';
		playerCode += "<span id=" + btnArray[0] +  "F>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("F"); ><B><img src=pix/playerF.png></B></A></span>';
		playerCode += "<span id=" + btnArray[0] +  "FF>" + '&nbsp;<A class=noUnderline style="cursor:pointer;" onclick=' + btnArray[3] + '("FF"); ><img src=pix/playerFF.png></A></span>';

	playerCode += "</span>";
	return playerCode;
}


function radioHTML(btnArray) {
	// ["gameTypeRadio", "left", "radio", "toggleGameType", "options" ,"Traditional|Scramble", 20, true ] // RADIO BUTTONS
	var optionArray = btnArray[5].split("|");
	var radioText = '';
	for (var i = 0 ; i <  optionArray.length ; i++) {		
		radioText += "&nbsp;<input type=radio id=" + btnArray[0] + i + " name=" + btnArray[0] + " value=" + i ;
		if (i ==0) { radioText += " checked ";}
		radioText += " onclick=" + btnArray[3] + "(" + i + "); ";
		radioText += "> " + optionArray[i] + "&nbsp;";
	}
		
	return radioText;
}
function radioImageHTML(btnArray) {
	// ["gameTypeRadio", "left", "radio", "toggleGameType", "options" ,"Traditional|Scramble", 20, true ] // RADIO BUTTONS
	var optionArray = btnArray[5].split("|");
	var radioText = "<span id=" + btnArray[0] +  "span>";
	for (var i = 0 ; i <  optionArray.length ; i++) {		
		radioText += "&nbsp;<input type=radio id=" + btnArray[0] + i + " name=" + btnArray[0] + " value=" + i ;
		if (i ==0) { radioText += " checked ";}
		radioText += " onclick=" + btnArray[3] + "(" + i + "); ";
		radioText += "> <img src=" + optionArray[i] +  " />";
	}
	radioText += "</span>"	;
	return radioText;
}

function radioImageOnlyHTML(btnArray) {
	// ["gameTypeRadio", "left", "radio", "toggleGameType", "options" ,"Traditional|Scramble", 20, true ] // RADIO BUTTONS
	var optionArray = btnArray[5].split("|");
	let startAt = 0;
	if (btnArray[9] && btnArray[9] > 0) {
		startAt = btnArray[9];
	}
	var radioText = "<span id=" + btnArray[0] +  "span>";
	for (var i = 0 ; i <  optionArray.length ; i++) {		
		radioText += "&nbsp;<label><input style='appearance:none;' type=radio id=" + btnArray[0] + (i + startAt) + " name=" + btnArray[0] + " value=" + (i + startAt) ;
		if (i ==0) { radioText += " checked ";}
		radioText += " onclick=" + btnArray[3] + "('" + btnArray[0] + (i + startAt) + "'); ";
		radioText += "> <img id=" + btnArray[0] + (i + startAt) + "Img src=" + optionArray[i] +  " style='cursor:pointer;' /></label>";
	}
	radioText += "</span>"	;
	return radioText;
}

function checkboxHTML(btnArray) {
	// 	["showConfidence", "left", "checkbox", "toggleConfidence", "Confidence levels" ,  true ]

	var checkboxText = '';
	// for (var i = 0 ; i <  optionArray.length ; i++) {		
		checkboxText = "&nbsp;<input type=checkbox id=" + btnArray[0]   + " name=" + btnArray[0] + " value=1 "  ;
		if (btnArray[5] == true ) { checkboxText += " checked ";}
		checkboxText += " onclick=" + btnArray[3] + "(); ";
		checkboxText += "> " + btnArray[4] + "&nbsp;";
	// }
		
	return checkboxText;
}

function dropdownHTML(btnArray) {
	// 	["showConfidence", "left", "checkbox", "toggleConfidence", "Confidence levels" ,  true ]

	var optionArray = btnArray[5].split("|");
	var theStyle = "style='padding:5px; ";
	if (btnArray[2] == 'dropdownXS') {
		theStyle += " min-width:100px; ";
	} else if (btnArray[2] == 'dropdownS') {
		theStyle += " min-width:130px; ";
	} else if (btnArray[2] == 'dropdownM') {
		theStyle += " min-width:160px; ";
	} else if (btnArray[2] == 'dropdownL') {
		theStyle += " min-width:260px; ";
	}
	theStyle += "' ";

	var dropdownText = "<span id=" + btnArray[0] +  "span>" + "<select id=" + btnArray[0] +  "SELECT " + theStyle ;
	dropdownText += " onchange=" + btnArray[3] + "(); >";
	for (var i = 0 ; i <  optionArray.length ; i++) {		
		dropdownText += "<option  value=" + i ;
		if (i ==0) { dropdownText += " checked ";}
		dropdownText += ">" + optionArray[i] +  "</option>";
	}
	dropdownText += "</select></span>"	;
	return dropdownText;
}

function findStepperIndex ( stepperName ) {
	for (var i = 0 ; i <  this.allSteppers.length ; i++) {	
		if (this.allSteppers[i][0] == stepperName ) {
			return i;
		}
	}
	return -1;
}

function stringLengthFont14( inputString) {
	let stringLengthObject = { a : 7.79296875, b : 7.79296875, c : 7.01171875, d : 7.79296875, e : 7.79296875, f : 3.90625, g : 7.79296875, h : 7.79296875, i : 3.125, j : 3.384765386581421, k : 7.01171875, l : 3.125, m : 11.6796875, n : 7.79296875, o : 7.79296875, p : 7.79296875, q : 7.79296875, r : 4.66796875, s : 7.01171875, t : 3.90625, u : 7.79296875, v : 7.01171875, w : 10.1171875, x : 7.01171875, y : 7.01171875, z : 7.01171875, A : 9.35546875, B : 9.35546875, C : 10.1171875, D : 10.1171875, E : 9.35546875, F : 8.5546875, G : 10.8984375, H : 10.1171875, I : 3.90625, J : 7.01171875, K : 9.35546875, L : 7.79296875, M : 11.6796875, N : 10.1171875, O : 10.8984375, P : 9.35546875, Q : 10.8984375, R : 10.1171875, S : 9.35546875, T : 8.5546875, U : 10.1171875, V : 9.35546875, W : 13.22265625, X : 9.35546875, Y : 9.35546875, Z : 8.5546875};
	let theLength = 0;
	for (var i = 0; i < inputString.length; i++) {
		let char = inputString[i];
		if (stringLengthObject[char]) {
			theLength += stringLengthObject[char];
		} else {
			theLength += 9; // average width (average lowercase = 8 / average uppercase = 10)
		}
	}
	return theLength;
}

function decStepper( stepperName ) {
	// [ ID  , Placement , TypeOfLink = stepper , text inside stepper, MIN, Default, MAX, T/F : AlwaysShow even if not logged in], width factor for widget, Change StepValue
	var theHeader = document.getElementById(stepperName + "value");
	var theDECbtn = document.getElementById(stepperName + "DEC");
	var theINCbtn = document.getElementById(stepperName + "INC");
	// alert (stepperName + " has decreased from " + theHeader.innerHTML);
	var currentValue = 	theHeader.innerHTML;
	var index = findStepperIndex(stepperName);
	// alert(index);
	if (index > -1) {
		var changeValue = 1;
		if (this.allSteppers[index][ 9 ] && this.allSteppers[index][ 9 ] > 1) {
			changeValue = this.allSteppers[index][ 9 ];
		}

		if (currentValue > this.allSteppers[index][ 4 ]) {
			theHeader.innerHTML = (currentValue - changeValue);
			currentValue -= changeValue;
			updateChart('incStepper', stepperName);
		}
		if (currentValue == this.allSteppers[index][ 4 ]) {
			theDECbtn.innerHTML = "<font color=lightgrey>&#9664;</font>";
		} else {
			theINCbtn.innerHTML = "<font color=red>&#9654;</font>";
		}
	}
}

function incStepper( stepperName ) {
	
	var theHeader = document.getElementById(stepperName + "value");
	var theDECbtn = document.getElementById(stepperName + "DEC");
	var theINCbtn = document.getElementById(stepperName + "INC");

	// alert (stepperName + " has decreased from " + theHeader.innerHTML);
	var currentValue = 	theHeader.innerHTML;
	var index = findStepperIndex(stepperName);
	if (index > -1) {
		var changeValue = 1;
		if (this.allSteppers[index][ 9 ] && this.allSteppers[index][ 9 ] > 1) {
			changeValue = this.allSteppers[index][ 9 ];
		}

		if (currentValue < this.allSteppers[index][ 6 ]) {
			theHeader.innerHTML = (currentValue - 0 + changeValue);
			currentValue = currentValue - 0 + changeValue;
			updateChart('incStepper', stepperName);
		}
		if (currentValue == this.allSteppers[index][ 6 ]) {
			// alert(" GREY out the INC btn");
			theINCbtn.innerHTML = "<font color=lightgrey>&#9654;</font>";
		} else {
			theDECbtn.innerHTML = "<font color=blue>&#9664;</font>";
		}
	}
}


function logoutOfWikiTree() {
	this.isLoggedIn = false;
	buildMenus();
	swapHeader();
}

function getInitialInfo( parametersArray, preMessage = '' ) {
	// e.g.  parametersArray = ['Fan Chart', 'display of all direct ancestors, in a circular fan-shaped format.', 'Central Person', true];
	var theInfoDIV = document.getElementById('AppInfo');
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theTickerTape = document.getElementById('TickerTape');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	var theSVGchart = document.getElementById('SVGchart');
	var theHTML =  preMessage + '<P>Enter the <A target=_blank href=https://www.wikitree.com/wiki/Help:WikiTree_ID>WikiID</A> for the ' + parametersArray[2].toLowerCase() + ' in the ' + parametersArray[0]  + ',<BR>to create a ' + parametersArray[1] + '<BR/><BR><P><B>' + parametersArray[2] ;

	var defaultPersonID = '';
	if (this.WikiTree_UserName1 > '' && this.WikiTree_UserName1 != 'na') {
		defaultPersonID = this.WikiTree_UserName1;
	}
	
	theLoadingHeader.innerHTML = '';
	theLoadingMessage.innerHTML = '';
	theSVGchart.innerHTML = '';
	theTickerTape.innerHTML = '';

	if (parametersArray[4] && parametersArray[4] > 1) {
		theHTML += ' 1:</B> <input type=text name=id id=Person1 value="' + defaultPersonID + '"> <I>(required)</I>';
	}  else {
		theHTML += ':</B> <input type=text name=id id=Person1 value="' + defaultPersonID + '">'
	}
	theHTML += '<BR><I>e.g. Marcoux-336</I><BR/>';

	if (parametersArray[3] == true) {
		theHTML +='<BR/><I>or enter "none" for a blank chart</I>';
	}

	if (parametersArray[4] && parametersArray[4] > 1) {
		for (var i = 1 ; i < parametersArray[4] ; i++) {
			var n = i - 0 + 1;
			theHTML += '<B>' + parametersArray[2] + ' '  + n + '</B> <input type=text name=id id=Person' + n + ' value="">  <I>(optional)</I><BR>';
		}
			
	}  

	if (parametersArray[5] && parametersArray[5] > "") {
		theHTML += "</P>" + parametersArray[5];
	}

	theHTML += '</P><input type=hidden name=NumGens value=5><input type=hidden name=ph value=1><input type=hidden name=TheWidth value=1000><input type=hidden name=TheHeight value=1000><BR><input class="button" type="submit" onclick="loadInitialRecords(true);" value="Create ' + parametersArray[0] + '" ><BR>&nbsp;<BR>&nbsp;<BR>&nbsp;<BR>&nbsp;';

	theInfoDIV.innerHTML = theHTML;
	theInfoDIV.style.display = 'block';
}