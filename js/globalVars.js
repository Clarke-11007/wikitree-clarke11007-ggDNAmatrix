//All the global vars needed for the game
var API_URL = 'https://api.wikitree.com/api.php';

var debug = false; //a flag for operating in debug mode;
var debugPanel;

var stage;
var stageWidth, stageHeight;
//var blurWidth, blurHeight, blurInterval;
var frame;
// var isMobile = zim.mobile();
var languageFromURL, debugFromURL, titleFromURL;
var loadedLocally;

var fontFace = "arial";
var localizationIndex = 0; //0 - English, 1 - French
var localization; //object with translations (see Localization.js)

var headerType = 'big';
var alwaysStartWithEntryForm = false;

// [ Menu Name for display,  Icon type , Link Type , Link , Title for rollover, T/F : need to do search & replace for Link and/or Title, ARRAY OF SUBMENU ITEMS]
var headerMenuArray = 
	[
		["Login to WikiTree", "home", "URL","https://api.wikitree.com/api.php?action=clientLogin&returnURL=https://apps.wikitree.com/apps/clarke11007/appJStest.php" ,  "Sign into your WikiTree account", false , [] ]		
	,
		["My WikiTree", "home", "URL_blank","https://www.wikitree.com/wiki/Special:Home" , "Your personalized WikiTree home page", false, 
			[
				["My APP_NAME", "URL", "?app=APP_ID&ph=1&NumGens=5&id=ABCD1234" , "Create a APP_NAME for ABCD1234" , true] ,
				["Family Tree & Tools", "URLblank", "https://www.wikitree.com/genealogy/ABCD-Family-Tree-1234" , "Your family tree and a personalized guide to genealogy tools on WikiTree" , true] ,
				["Nav Home Page", "URLblank", "https://www.wikitree.com/wiki/Special:Home" , "Your personalized WikiTree home page" , true] ,
				["Profile", "URLblank", "https://www.wikitree.com/wiki/ABCD1234" , "Visit your WikiTree profile" , true] ,
				["Logout", "onclick", "logoutOfWikiTree();" , "Sign out of your WikiTree account" , true]
			] 
		]		
	]
;

var bigMenuHTML = '';
var lilMenuHTML = '';
var bigBtnBarHTML = '';
var lilBtnBarHTML = '';

var allSteppers = [];

// DATA that is COMMON to ALL APPS
var WikiTree_UserName1 = 'na';
var WikiTree_UserName2 = 'na';
var WikiTree_UserName3 = 'na';

// PRIMARY PERSON variables for quick access
var thePerson = new Object();
var thePersonName = ''; // FirstName + LastNameAtBirth
var thePrimaryPersonName = ''; // FirstName + LastNameAtBirth
var thePersonID = -1; // WikiTree ID #  (all numeric)
var thePersonWikiID = '' ; // Wiki ID , e.g.  Clarke-11007

var how2GrowAncestors = "exp" ; // or "direct" for EKA and DNAmatrix

var currentMCardID = '';
var currentMCardKey = '';

// Each PERSON in the Chart / Tree / Database will be an OBJECT and the properties retrieved from the WikiTree API will be the keys
// Additional keys will be added as needed (e.g. Town / Region / Country)
// The PeopleCollection object will be the uberObject - each key will be a WikiTree profile USER ID #  (potentially add a key for user Wiki ID Name if possible), 
//   and the value associated with that key will be the Person object for said profile
// The AllPeopleArray will be an ARRAY of Person objects, in the order in which they have been retrieved
// The AhnenArray will be an ARRAY of Person Objects with the index = Ahnentafel number.  AhnenArray[0] = Wiki ID username
// If needed (for SpiderWebs for example) a second or third AhnenArray could be defined in their customVars
// ThePerson will be a pointer to the Central Person's object  (likewise, ThePerson2 or 3 will be added if needed)

var PeopleCollection = new Object();
var AllPeopleArray = new Array();
var AhnenArray = new Array();
var BlocksArray = new Array();
var theNumGens = 4;

var dtcLinks=new Array;
dtcLinks['gedmatch']={title:'GEDmatch Tests',link:'https://app.gedmatch.com/vx_compare1.php?kit1=::kit1::&kit2=::kit2::',minCount:2,maxCount:2};
dtcLinks['ysearch']={title:'YSearch Tests',link:'http://www.ysearch.org/research_comparative.asp?uid=&vallist=::testIdList::',minCount:2,maxCount:0};
dtcLinks['mitosearch']={title:'Mitosearch Tests',link:'http://www.mitosearch.org/research_comparative.asp?uid=&vallist=::testIdList::',minCount:2,maxCount:0,listItemSeparator:'%2C'};


// var numGens = 5;  // not defined globally - defined as numGenerations inside each customFns file for each app
// var numDegrees = 0;  // not defined globally - defined as howDeep inside each customFns file for each app

includeParentsInNextGen = true;
includeSiblingsInNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;
includeSpousesInNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;
includeChildrenInNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;

alsoAddParentsOfNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;
alsoAddSiblingsOfNextGen = true;
alsoAddSpousesOfNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;
alsoAddChildrenOfNextGen = 0 // 0 == FALSE , else 1 or any text ==TRUE;

// console.log("0. includeParentsInNextGen = " + includeParentsInNextGen)			;

/*
<ul class="pureCssMenu pureCssMenum">
					<li><a><span class="person">Menu</span></a> 
						<ul class="pureCssMenui0 pureCssMenum">
						<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Special:Home"><span class="person">My WikiTree</span></a>
								<ul class="pureCssMenum">
									<li><a class="pureCssMenui" href="?ph=1&NumGens=5&id=Clarke-11007" title="Create a Fan Chart for Clarke-11007">My Fan Chart</a></li>
									<li><a class="pureCssMenui" target=_blank href="https://wikitree.com/genealogy/Clarke-Family-Tree-11007" title="Your family tree and a personalized guide to genealogy tools on WikiTree"><b>Family Tree &amp; Tools</b></a></li>
									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Special:Home" title="Your personalized WikiTree home page"><b>Nav Home Page</b></a></li>
									<li><a class="pureCssMenui" target=_blank href="https://www.wikitree.com/wiki/Clarke-11007" title="Visit your WikiTree profile">Profile</a></li>
									<li><a class="pureCssMenui" href="?ph=3&action=logout" title="Sign out of your WikiTree account">Logout</a></li>
								</ul>
						</li>
						</ul>
					</li>
				</ul>
*/


positionBlocks = []; // empty definition for positionBlocks function
drawKidOfKidDots = [];
processPeopleCollection = [];

switch(window.location.protocol) {
	case 'http:':
	case 'https:':
		//remote file over http or https
		loadedLocally = false;
		break;
	case 'file:':
		//local file
		loadedLocally = true;
		break;
	default:
		//some other protocol
		loadedLocally = false;
}


function gup(name) {
	// Reads the requested parameter from the URL
	// from http:www.netlobo.com/url_query_string_javascript.html
	/*
	Most of the server-side programming languages, like PHP, ASP, or JSP, give you easy access to parameters in the query string of a URL. Javascript does not give you easy access. With javascript you must write your own function to parse the window.location.href value to get the query string parameters you want.
	*/
	name = name.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
	var regexS = "[\\?&]"+name+"=([^&#]*)";
	var regex = new RegExp( regexS );
	var results = regex.exec(window.location.href);
	if( results == null ){
		return "na";
	}
	else {
		//trace(name +" is "+results[1]);
		return results[1];
	}
}
function gupSafe(name) {
	// Reads the requested parameter from the URL
	// from http:www.netlobo.com/url_query_string_javascript.html
	/*
	Most of the server-side programming languages, like PHP, ASP, or JSP, give you easy access to parameters in the query string of a URL. Javascript does not give you easy access. With javascript you must write your own function to parse the window.location.href value to get the query string parameters you want.
	*/
	name = name.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
	var regexS = "[\\?&]"+name+"=([^&#]*)";
	var regex = new RegExp( regexS );
	var results = regex.exec(window.location.href);
	if( results == null ){
		return "na";
	}
	else {
		//trace(name +" is "+results[1]);
		let safeResults = results[1];
		console.log("GUP: original: " , safeResults)
		safeResults = safeResults.replace(/<.*?>/g, "");
		safeResults = safeResults.replace(/</g, "&lt;");
		safeResults = safeResults.replace(/>/g, "&gt;");
		safeResults = safeResults.replace(/\(/g, "");
		safeResults = safeResults.replace(/\)/g, "");
		console.log("GUP: final: " , safeResults)
		return safeResults;

	}
}

function loadVarsFromURL(){
	languageFromURL = gup("language");
	if (languageFromURL.toLowerCase().indexOf("fr") > -1){
		localizationIndex = 1;
		document.title = localization.informationDialog.infoDialogTitle[1];
	}

	titleFromURL = gup("title");
	titleFromURL = titleFromURL.replace(/%20/g," ");
	if (titleFromURL != 'na'){
		document.title = massageTitle(titleFromURL);
	}

	debugFromURL = gup("debug");
	if (debugFromURL != 'na'){
		debug = true;
	}
}

function massageTitle(suppliedTitle){
	return decodeURI(suppliedTitle);
	// suppliedTitle = suppliedTitle.replace(/%20/g, ' '); //space
	// suppliedTitle = suppliedTitle.replace(/%C3%A9/g, '\xe9'); //&eacute
	// suppliedTitle = suppliedTitle.replace(/%27/g, "'"); // apostrophe
	// suppliedTitle = suppliedTitle.replace(/%E2%80%99/g, "'"); //quote
	// suppliedTitle = suppliedTitle.replace(/%C3%AF/g, "\xef"); //&iuml;
	// suppliedTitle = suppliedTitle.replace(/%2B/g, "+");
	// suppliedTitle = suppliedTitle.replace(/%28/g, "(");
	// suppliedTitle = suppliedTitle.replace(/%29/g, ")");
	// suppliedTitle = suppliedTitle.replace(/%29/g, ")");
	// suppliedTitle = suppliedTitle.replace(/%C3%A4/g, "ä");
	// return suppliedTitle;
}
 

//Colours
var mathiesBlue = "#2157B0";
var mathiesBlueRollover = "CornflowerBlue";
var mathiesTeal = "#00A4DF";
var mathiesTealDark = "#096681";

var basicColours = [
	//Basic Colours
	"#FF0000", //ubColour.RED,
	"#00FF00", //ubColour.LIME,
	"#0000FF", //ubColour.BLUE,
	"#FFFF00", //ubColour.YELLOW,
	"#FF69B4", //ubColour.HOTPINK,
	"#000000", //ubColour.BLACK
];

var annotationColours = [
	basicColours[0], //ubColour.BLACK
	basicColours[1], //ubColour.HOTPINK,
	basicColours[2], //ubColour.YELLOW,
	basicColours[3], //ubColour.BLUE,
	basicColours[4], //ubColour.LIME,
	basicColours[5], //ubColour.RED,
	"#FFA500", //ubColour.ORANGE,
	"#006400", //ubColour.DARKGREEN,
	"#9400D3", //ubColour.DARKVIOLET,
	"white",
	"#00FFFF", //ubColour.AQUA,
	"#714B23" //ubColour.CRAYOLA_Raw_Umber,
];
 

var backgroundColours = [
	"white", //ubColour.WHITE
	//dark colours
	"#CB4154", //ubColour.CRAYOLA_Brick_Red,//:uint = 0xCB4154;
	"#FF8243", //ubColour.CRAYOLA_Mango_Tango,//Dark Orange
	"#FFFF66", //ubColour.CRAYOLA_Unmellow_Yellow,
	"#3CB371", //ubColour.MEDIUMSEAGREEN,
	"#4D79C0", //ubColour.CLIPSBLUEbrighter,
	"#7851A9", //ubColour.CRAYOLA_Royal_Purple,
	"#A5694F", //ubColour.CRAYOLA_Sepia,
	"#696969", //ubColour.DIMGRAY,
	//light colours
	"#FDDDE6", //ubColour.CRAYOLA_Piggy_Pink,
	"#FDD9B5", //ubColour.CRAYOLA_Apricot, //light Orange
	"#FAFAD2", //ubColour.LIGHTGOLDENRODYELLOW,
	"#A8E4A0", //ubColour.CRAYOLA_Granny_Smith_Apple,
	"#ADD8E6", //ubColour.LIGHTBLUE,//the current default for Money Rep
	"#A2A2D0", //ubColour.CRAYOLA_Blue_Bell, //light purple
	"#D2B48C" //ubColour.TAN
]


function playGameSound(theSound){
	if (!muteAllSounds){

		//If we are loading this locally, we will get it from the document directly, otherwise, use the zim library
		if (loadedLocally){
			document.getElementById(theSound).play();

			//Had to use these two methods so right.mp3 would play on iPad
		} else {
			var assetToPlay = theSound+".mp3";
			frame.asset(assetToPlay).play({volume:.15});
		}
	}
}

//does not handle array of objects - need a copyObject method for that
function copyArray(arr){
	var copiedArray = [];

	for (var i=0;i<arr.length;i++) {
		if (Array.isArray(arr[i])){
			copiedArray.push(copyArray(arr[i]));
		} else {
			copiedArray.push(arr[i]);
		}
	}
	return copiedArray;
}



