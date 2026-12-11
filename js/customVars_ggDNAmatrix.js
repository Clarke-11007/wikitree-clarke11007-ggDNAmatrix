//All the global vars needed for the app
var appName = "Genetic Genealogy DNA Matrix"; 
var preposition = " for ";
var lilAppName = "GG DNA";
var appID = "ggDNAmatrix";


alwaysStartWithEntryForm = true;
how2GrowAncestors = "direct" ; // or "direct" for EKA and DNAmatrix and Xfr

// =================================
// GG DNA Matrix Specific Variables
// =================================

var currentMatrixID = -1; // -1 = none currently selected / in between Matrixes
var currentMatrixSettings = {}; // SETTINGS ARE:
var currentUserWikiTreeProfile = {};

	// public : T/F  = will show up on the listing of all GG DNA Matrixes by anyone logged in (will show name and description, and original creation date & creator)
	// searchable : T?F = if public, and True, then the Testers and Ancestors are searchable by anyone logged in.
	// joinable : N / Viewer / ViewerIfRelated = Not Joinable, but Request to Join button visible / Join as Viewer button visible / Join Project button visible if related to a Tester or an Ancestor (otherwise Join as Viewer only)



// =================================


// [ Menu Name for display, Icon type , Link Type , Link , Title for rollover, T/F : need to do search & replace for Link and/or Title, ARRAY OF SUBMENU ITEMS]
var appMenuArray = 
	[
		["File", "person", "none" , "" , "", false, [
				 
				 ["New","onclick", "createNewMatrix();", "Create a new GG DNA Matrix from scratch.", false] ,
				 ["Load","onclick", "closeMatrix();", "Load an existing GG DNA Matrix.", false] ,
				 // ["Export","onclick", "getInitialParameters();", "Export the current GG DNA Matrix data to a JSON file.", false] ,


				 
			]
		],

	

		["Edit", "add", "URL_blank","https://www.wikitree.com/wiki/Special:Home" , "Your personalized WikiTree home page", false, 
			[
				["Add New Ancestor", "onclick", "toggleMode('toggleMode5');", "Add a New Ancestor to the current GG DNA Matrix", false] ,
				["Add New DNA Tester", "onclick", "toggleMode('toggleMode1');", "Add a New DNA Tester to the current GG DNA Matrix", false] ,
				// [" ", "none", "", "", ""],
				// ["Modify Matrix Member", "onclick", "toggleMode('toggleMode1');", "Modify someone inside the current GG DNA Matrix", false] ,
				[" ", "none", "", "", ""],
				["Remove Ancestor", "onclick", "toggleMode('toggleMode6');", "Remove an Ancestor from the current GG DNA Matrix", false] ,
				["Remove DNA Tester", "onclick", "toggleMode('toggleMode2');", "Remove a DNA Tester from the current GG DNA Matrix", false] ,
				[" ", "none", "", "", ""],
				// ["Update DNA Matches", "onclick", "toggleMode('toggleMode1');", "Recalculate the DNA connections between DNA Testers and Ancestors.", false] 
				 		

			] 
		]	,

		
		["Help", "help", "URL_blank","https://www.wikitree.com/wiki/Special:Home" , "Your personalized WikiTree home page", false, 
			[
  
						
				// [ "About this App", "onclick", 'toggleDIV("about");' , "Details about this specific GG DNA Matrix app", false],
				 
				// [" ", "none", "", "", ""],
						
				 ["GG DNA Matrix Help", "URLblank", "https://www.wikitree.com/wiki/Space:The_GG_DNA_Matrix", "A How To guide for all the features of this GG DNA Matrix app", false] ,
						
				 // ["Watch How To Video", "URLblank", "https://youtu.be/ppO7tzxuik8", "How To video on YouTube", false] ,
				 // ["G2G Forum", "URLblank", "https://www.wikitree.com/g2g/1523948/introducing-the-x-friends-app", "G2G Forum discussion for the GG DNA Matrix app", false] ,
						
				 // ["WikiTree apps", "URLblank", "https://www.wikitree.com/wiki/Help:Apps", "Gallery of WikiTree apps available", false] ,
						[" ", "none", "", "", ""],
				 ["Force logout", "URL", "https://api.wikitree.com/api.php?appId=GGdna&action=clientLogin&doLogout=1&returnURL=https://apps.wikitree.com/apps/clarke11007/apps/ggDNAmatrix.php", "Force app to logout of server", false] ,
						[" ", "none", "", "", ""],
						
 				["Contact app designer", "URLblank", "https://www.wikitree.com/index.php?title=Special:PrivateMessage&who=6921504", "Send a message to Mags Gaulden, designer of this app, if you have questions about functionality and features to add or improve.", false] ,
 				["Contact programmer", "URLblank", "https://www.wikitree.com/index.php?title=Special:PrivateMessage&who=19066309", "Send a message to Greg Clarke, programmer of this app, if you find a bug, or have suggestions for improvements.", false] ,
 				["Other apps by Greg", "URLblank", "../index.php", "Open up the Apps home page of Greg Clarke, programmer of this app and more, to view a complete listing", false] 

			] 
		]		
	]
;

var appButtonBarArray = [
	// ["ancMCard", "left", "onclick", "toggleAncMCard('mydiv');", "img" ,"pix/fanPopup.png", 30, true, "bottom"],
	["displayLabel", "left", "text", "", "text" ,"<font color=black>   Home:</font>", 20 , true,3, "TD|Home"],
	["toggleMode", "left", "radioImageOnly", "toggleMode", "options" ,"../pix/ggDNAmatrix/house.png", 20, true ,5, 0], 
	// ALTERNATIVE: <font color=lime size=16px>⌂</font>

	["spacer1", "left", "text", "", "text" ," ", 20 , true,3],

	["displayLabel", "left", "text", "", "text" ,"<font color=black>   Tester:</font>", 20 , true,3, "TD|Tester"],
	["toggleMode", "left", "radioImageOnly", "toggleMode", "options" ,"../pix/ggDNAmatrix/plus.png|../pix/ggDNAmatrix/minus.png|../pix/ggDNAmatrix/testerPedigree.png|../pix/ggDNAmatrix/testerCompact.png", 30, true ,5, 1],

	["spacer1", "left", "text", "", "text" ," ", 20 , true,3],

	["displayLabel", "left", "text", "", "text" ,"<font color=black>   Ancestor:</font>", 20 , true,3, "TD|Ancestor"],
	["toggleMode", "left", "radioImageOnly", "toggleMode", "options" ,"../pix/ggDNAmatrix/plus.png|../pix/ggDNAmatrix/minus.png|../pix/ggDNAmatrix/allAncs.png|../pix/ggDNAmatrix/oneAnc.png", 30, true ,5, 5],

	["spacer1", "left", "text", "", "text" ," ", 20 , true,3],

	["displayLabel", "left", "text", "", "text" ,"<font color=black>   DNA:</font>", 20 , true,3, "TD|DNA"],
	["toggleMode", "left", "radioImageOnly", "toggleMode", "options" ,"../pix/ggDNAmatrix/dnaEntry.png|../pix/ggDNAmatrix/dnaMatrixBig.png", 30, true ,5, 9],

	["spacer1", "left", "text", "", "text" ," ", 20 , true,3],
	["spacer2", "left", "text", "", "text" ,"<font color=white>WWWW</font>", 150 , true,3, "TD|Settings"]	,

	// ["settings", "right", "image", "toggleMode", "options" ,"<font color=lime>&#x2B24;</font>", 20, true ,5],
	// ["SETTINGSdivAtag", "left", "URL", "?ph=17", "text","&nbsp;&#x2699;&nbsp;", 40, false, "bottom"],
	["SETTINGSdivAtag", "left","onclick", "toggleDIV('settingsPod');", "text","&nbsp;&#x2699;&nbsp;", 40, false, "bottom"],
	// ["ancMCard", "left", "onclick", "toggleAncMCard('mydiv');", "img" ,"pix/fanPopup.png", 25, true]
	// ["BRleft", "left", "BR", "", "text" ,"&nbsp;", 20 , true]	,
	// ["displayType", "left", "radio", "toggleDisplay", "options" ,"<font color=lime>&#x2B24;</font>|A|ABC|FName|all", 20, true ,5],

	// ["displayForLabel", "left", "text", "", "text" ,"<font color=red>for</font>", 20 , true,3],
	// ["displayForRadio", "left", "radio", "toggleDisplayFor", "options" ,"all|direct", 20, true ,5],

	// ["panelDateBR", "left", "text", "", "text" ,"<BR>", 20 , true]	,
	// 	// ["showByDateBR", "left", "BR", "", "text" ,"&nbsp;", 20 , true]	,
	// ["showByDateLabel", "left", "text", "", "text" ,"<font color=blue>Show people</font>", 20 , true,3],
	// // ["showByDateBy", "left", "dropdownL", "showByDateAction", "options" ,"Pick option:|Alive on ...|Alive during lifetime ...|Profiles created before ...|Profiles created after ...", 20 , true,3],
	// ["showByDateBy", "left", "dropdownL", "showByDateAction", "options" ,"Pick option:|Alive on ...|Deceased by ...|Alive during lifetime ...|Profiles created before ...|Profiles created after ...", 20 , true,3],
	// ["showByDateBR2", "left", "text", "", "text" ,"<BR>", 20 , true]	,
	// ["showByDateLabel2", "left", "text", "", "text" ,"<font color=blue>Date:</font>", 20 , true,3],
	// ["showByDateYYYYdec", "left", "decStepper", "showByDateAction('YYYYminus1');", "text" ,"1", 50 , true,3]	,
	// ["showByDateYYYY", "left", "inputTextSmall", "showByDateAction('YYYY');", "text" ,"2000", 50 , true,3]	,
	// ["showByDateYYYYinc", "left", "incStepper", "showByDateAction('YYYYplus1');", "text" ,"1", 50 , true,3]	,
	// ["showByDateMMM",  "left", "dropdownXS", "showByDateAction", "options" ,"MMM|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec", 20 , true,3],
	// ["showByDateDD",  "left", "dropdownXS", "showByDateAction", "options" ,"DD|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30|31", 20 , true,3],
	// ["showByDateLabel3", "left", "text", "", "text" ,"<font color=blue>of ...</font>", 20 , true,3],
	// ["showByDateWho", "left", "dropdownL", "showByDateAction", "options" ,"Pick person:|Greg Clarke|Kevin Bacon|Henry VIII|Chris Whitten", 20 , true,3],

	
	]

;


var appTipsArray = [
	'The X Friends app will find a list of WikiTreers with which you potentially share some of your X-Chromosome DNA.',
	'The X Friends app will find a list of WikiTreers with which you potentially share some of your X-Chromosome DNA.'
];

var appTipPixArray = [ "BigXHowTo01.png" , ""

];
