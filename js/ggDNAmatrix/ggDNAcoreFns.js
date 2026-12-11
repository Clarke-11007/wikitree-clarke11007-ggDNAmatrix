// ALL GLOBAL VARIABLES 
// (used by any functions, but not defined solely for use within a function to temporarily hold a value)
// are now defined inside ggDNAglobals.js
//                        ===============

// ALL of the FUNCTIONS that are specific to this Genetic Genealogy DNA Matrix app,
// which used to be defined in one monolithic 9174 line file, customFns_ggDNAmatrix.js
// have been divvied up by functionality

// ===============
// ggDNAcoreFns.js
// ===============
// this current file will hold the CORE functions that provide the glue with the others


// ===============
// ggDNAtesters.js
// ===============
// this file will contain all the functions to manage DNA Testers in the project

// ===============
// ggDNAancestors.js
// ===============
// this file will contain all the functions to manage DNA Shared Ancestors in the project

// ===============
// ggDNAmatches.js
// ===============
// this file will contain all the functions to manage DNA matches in the project

// ===============
// ggDNAdrawing.js
// ===============
// this file will contain all the functions to Draw various Pedigree charts and trees in the project

// ===============
// ggDNAlists.js
// ===============
// this file will contain all the functions to create the various lists of things in the project


// var thePeopleList = {}; // key for each object in this list will be the WikiTree ID # for person (WTNum) - or - "O" + OtherID from "others" table in DB
// var testerAhnentafels = []; // array of Ahnentafel arrays for each Tester ... using same index as currentMatrix.details.testerList 
// var edgeAncestors = []; // list of ancestors that don't have an entry in thePeopleList (YET) ... if > 10 generations is required, then these are the peeps to retrieve next

// var chartType = 'x'; 
// var theNumGens = 5;
// var arrayOfggDNAmatrix = [];
// var listXDIVsArray = ['XAncsListDIV'];
// var listOfTerminalXAncestors = [];
// var percentOfTerminalXAncChrome = [];
// var percentOfTerminalXAncChromeMale = [];
// var percentOfTerminalXAncChromeFemale = [];
// var arrayOfggDNAmatrixAhnenNums = [];
// var appMode = 'WT'; // GED or WT are the two modes

// var allXAncestorsArray = [];

// var highlightedAncOfRoot = 0;

// var privacySetting = 0; // 0, FN, LN, ABC, Living
// var privacyShowLivingDates = true;
// var privacyShowLivingPlaces = true;

// var currentUserWikiTreeProfile = "";
// var currentNegativeNumberCounter = 100;

// var fileNameINFO = ""; // used to collect the GEDcom filename and last modified date from the input file widget


// var spanProcessing = "<span style='background-color:orange; font-size:18px; font-weight:bold; text-align:center;'>&nbsp;&nbsp;&nbsp;Please be patient ... app is still processing data ...&nbsp;&nbsp;&nbsp;</span><br/>";
// var doneProcessing = "<span style='background-color:lime; font-size:18px; font-weight:bold; text-align:center;'>&nbsp;&nbsp;&nbsp;DONE !&nbsp;&nbsp;&nbsp;</span>";

// var theHlinesATC = {};

// var matrixStatus = {loaded:false,numTesters:0,numAncestors:0,numDNAmatches:0, haveEditRights:true, numOwners:0, numAdmins: 0,  numContributors: 0,  numViewers: 0,  numWithAccess: 0};

// var currentMatrix = {name:"",shortName:"",settings:{},creationDate:"",creatorWTID:"",creatorWTNum:0,creatorName:""};
// var TheMatrixesList = {};

// var allDNAtestTypes = [];
//       allDNAtestTypes[1] = {id:1, type:"auDNA", name:"23andMe"};
//       allDNAtestTypes[2] = {id:2, type:"auDNA", name:"AncestryDNA"};
//       allDNAtestTypes[3] = {id:3, type:"yDNA", name:"AncestryDNA Paternal Lineage"};
//       allDNAtestTypes[4] = {id:4, type:"mtDNA", name:"AncestryDNA Maternal Lineage"};
//       allDNAtestTypes[6] = {id:6, type:"auDNA", name:"Family Tree DNA Family Finder"};
//       allDNAtestTypes[7] = {id:7, type:"mtDNA", name:"Family Tree DNA mtDNA"};
//       allDNAtestTypes[8] = {id:8, type:"yDNA", name:"Family Tree DNA yDNA"};
//       allDNAtestTypes[39] = {id:9, type:"auDNA", name:"Other auDNA"};
//       allDNAtestTypes[30] = {id:10, type:"mtDNA", name:"Other mtDNA"};
//       allDNAtestTypes[31] = {id:11, type:"yDNA", name:"Other yDNA"};
//       allDNAtestTypes[12] = {id:12, type:"auDNA", name:"MyHeritage DNA"};
//       allDNAtestTypes[13] = {id:13, type:"auDNA", name:"Living DNA"};

// var appDNAtestTypes = [
//       {id2:1, idTag:"1", type:"auDNA", name:"23andMe - auDNA"},
//       {id2:2, idTag:"2", type:"auDNA", name:"AncestryDNA - auDNA"} , 
//       {id2:6, idTag:"6", type:"auDNA", name:"Family Tree DNA - Family Finder  - auDNA"} , 
//       {id2:40, idTag:"40", type:"auDNA", name:"GEDmatch - auDNA"} , 
//       {id2:13, idTag:"13", type:"auDNA", name:"Living DNA - auDNA"},  
//       {id2:12, idTag:"12", type:"auDNA", name:"MyHeritage DNA - auDNA"} , 
//       {id2:9, idTag:"9", type:"auDNA", name:"Other auDNA"} , 
//       {id2:-1, idTag:"", type:"mtDNA", name:"-"} , 
//       {id2:4, idTag:"4", type:"mtDNA", name:"AncestryDNA Maternal Lineage - mtDNA"} , 
//       {id2:7, idTag:"7", type:"mtDNA", name:"Family Tree DNA - Full Sequence - mtDNA"} , 
//       {id2:41, idTag:"41", type:"mtDNA", name:"mitoYDNA - mtDNA"} , 
//       {id2:10, idTag:"10", type:"mtDNA", name:"Other mtDNA"} , 
//       {id2:-2, idTag:"", type:"yDNA", name:"-"} , 
//       {id2:3, idTag:"3", type:"yDNA", name:"AncestryDNA Paternal Lineage - Y DNA"} , 
//       {id2:8.1, idTag:"8a", type:"yDNA", name:"Family Tree DNA - 37 marker  - Y DNA"} , 
//       {id2:8.2, idTag:"8b", type:"yDNA", name:"Family Tree DNA - 67 marker  - Y DNA"} , 
//       {id2:8.3, idTag:"8c", type:"yDNA", name:"Family Tree DNA - 111 marker  - Y DNA"} , 
//       {id2:8.8, idTag:"8h", type:"yDNA", name:"Family Tree DNA - BigY  - Y DNA"} , 
//       {id2:42, idTag:"42", type:"yDNA", name:"mitoYDNA - Y DNA"} , 
//       {id2:11, idTag:"11", type:"yDNA", name:"Other Y DNA"} , 
// ];      

// var appDNAtestTypesByIDtag = {
//       "1" : {id2:1, idTag:"1", type:"auDNA", name:"23andMe"},
//       "2" : {id2:2, idTag:"2", type:"auDNA", name:"AncestryDNA"} , 
//       "6" : {id2:6, idTag:"6", type:"auDNA", name:"Family Tree DNA - Family Finder "} , 
//       "40" : {id2:40, idTag:"40", type:"auDNA", name:"GEDmatch"} , 
//       "13" : {id2:13, idTag:"13", type:"auDNA", name:"Living DNA"},  
//       "12" : {id2:12, idTag:"12", type:"auDNA", name:"MyHeritage DNA"} , 
//       "9" : {id2:9, idTag:"9", type:"auDNA", name:"Other auDNA"} , 
      
//       "4" : {id2:4, idTag:"4", type:"mtDNA", name:"AncestryDNA Maternal Lineage"} , 
//       "7" : {id2:7, idTag:"7", type:"mtDNA", name:"Family Tree DNA - Full Sequence"} , 
//       "41" : {id2:41, idTag:"41", type:"mtDNA", name:"mitoYDNA"} , 
//       "10" : {id2:10, idTag:"10", type:"mtDNA", name:"Other mtDNA"} , 

//       "3" : {id2:3, idTag:"3", type:"yDNA", name:"AncestryDNA Paternal Lineage"} , 
//       "8a" : {id2:8.1, idTag:"8a", type:"yDNA", name:"Family Tree DNA - 37 marker "} , 
//       "8b" : {id2:8.2, idTag:"8b", type:"yDNA", name:"Family Tree DNA - 67 marker "} , 
//       "8c" : {id2:8.3, idTag:"8c", type:"yDNA", name:"Family Tree DNA - 111 marker "} , 
//       "8h" : {id2:8.8, idTag:"8h", type:"yDNA", name:"Family Tree DNA - BigY "} , 
//       "42" : {id2:42, idTag:"42", type:"yDNA", name:"mitoYDNA"} , 
//       "11" : {id2:11, idTag:"11", type:"yDNA", name:"Other Y DNA"} , 
// };      

// var currentSelectedDNAtester = -1;
// var currentSelectedAncestor = -1;

// var currentSettings = { 
//     FullPedigree : { nameFormat:"ABC" , showDates:false, numGens:3, directionFormat:"NWNE"}, 
//     SelectedPedigree:{directionFormat:"bottom"},
//     SwapOrders : { 4 : {bottom:[]} , 7:{top:[], bottom:[]}, 10:{top:[], bottom:[]} }
//   };

// var currentDNAtestersTestsCrossMatrix = {};


// var modeH1s = [
//   "My <B>GG DNA Matrix</B> Dashboard" ,
//   "Add DNA Tester",
//   "Remove DNA Tester",
//   "View DNA Tester - Full Pedigree",
//   "View DNA Tester to Shared Ancestors only",
//   "Add Shared Ancestor",
//   "Remove Shared Ancestor",
//   "View Shared Ancestors - ALL Ancestors' Paths to DNA Testers",
//   "View Single Ancestor Path to DNA Testers",
//   "Enter / Edit DNA match info between Testers",
//   "View Full DNA Matrix showing connections among Testers and to Ancestors",
//   "Adjust Settings"
// ];



// FOR every M and N (which are unique testerID #s from the database, not the index arrays in the local testerArray) there are two possible entries in the Matrix:
// cellID: M + "x" + N as well as N + "x" + M

// BUT ... we will only store the lower half of what will be a symmetric array
// e.g. 
//  REAL Object : {CellID:"3x7", TestID:2, TestTag:"2", AppTestID:2.0, Type:"auDNA", MatrixID:9, Tester1ID: 3, Tester2ID:7, Amount:"288 cM", Info:"5 segments", Notes:"2C"}
//  PHANTOM Obj : {CellID:"7x3", TestID:2, TestTag:"2", AppTestID:2.0, Type:"auDNA", MatrixID:9, Tester1ID: 7, Tester2ID:3, Amount:"288 cM", Info:"5 segments", Notes:"2C"}} // NOT STORED

// function counterpartID( "3x7") will return "7x3" as a result
// function properCellID( "3x7") will return "3x7" as a result
// function properCellID( "7x3") will also return "3x7" as a result
// function properCellID( "5x5") will return "" as a result - can't have a match with yourself (redundant - all tests SHOULD = 100% match, unless there was some transporter accident with your DNA)



// HANDLES Key Releases that aren't already handled elsewhere (if needed)
function isUp(k) {
  console.log("IsUp",k);
}


// RETURNS the PROPER CELL ID (where the smaller cell piece goes first) 
// this function is needed because, depending on the circumstance, 
// you may look for the intersection of person 9 and 11 and call for properCellID("9x11") or properCellID("11x9")
// (based on how you are looping through the options)
// BOTH of those should return "9x11"

function properCellID( inpCellID ) {
  let cellPiecesArray = inpCellID.split("x");
  if (cellPiecesArray.length != 2) {
    return "";
  }
  if (cellPiecesArray[0] == cellPiecesArray[1]) {
    return "";
  } else if ( cellPiecesArray[0] == "" ||  cellPiecesArray[1] == "") {
    return "";
  } else if (1.0 * cellPiecesArray[0] < 1.0 * cellPiecesArray[1]) {
    return inpCellID;
  } else if (1.0 * cellPiecesArray[0] > 1.0 * cellPiecesArray[1]) {
    return cellPiecesArray[1]  + "x" +  cellPiecesArray[0];
  }

  return "";
}

// REMOVES a popUp (DIV) from the stage by changing its display to "none"
function removePopup(divName) {
  console.log("HIDING ",divName);
  document.getElementById(divName).style.display = "none";
}

// function used in other apps - called by generic functions, so needs to be defined, even if it does nothing here.
function hideMCard() {
  console.log("hideMCard function called");
}


// This Function is called when the HEADER is swapped from LARGE mode to Minimalist - used in other WTapps by Greg (like SixDegrees )
// There is no alternative header in this app, so it's only called once upon the initial load, and then once again after a successful wikitree login
// There are no other triggers to it within the app
// HOWEVER ... because it is called at the top of the clock, it allows us to custommize some of the standard DIVs, logo image, etc.. 
// ... and then ignore them for the rest of the time

// NOTE: It also sets up the dragging of the popup DIVS (mydiv and matchesDIV)
async function adjustCustomOptionsAfterHeaderSwap() {
  console.log("adjustCustomOptionsAfterHeaderSwap - nothing to see here in the GG DNA Matrix");

  // add GGdnaMatrix IMG to logo DIV if it's not already there
  let logoDIV = document.getElementById("WikiTreeLogoDIV");
  let logoIMG = document.getElementById("WikiTreeLogoIMG");
  if (!logoIMG) {
    // do nothing - logo doesn't exist yet
  } else {
    logoIMG.src = 'https://apps.wikitree.com/apps/clarke11007/pix/WikiTreeNewLogoFlag.png';
    logoIMG.width = 88;
    logoIMG.height = 60;
  }

  let theImgDIV = document.getElementById("GGdnaMatrixImg");
  if (!logoDIV) {
    // can't do anything yet
  } else if (!theImgDIV) {
    // LOGO div exists, but Img div does not (for GGdnaMatrix logo)
    let theImgHTML = '<img id="GGdnaMatrixImg" height="60px" src="https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/GGdnaMatrixLogo.png" >';
    logoDIV.innerHTML += "&nbsp;&nbsp;" + theImgHTML;
  }

  if (this.isLoggedIn == false) {
    document.getElementById("ggDNAmatrixExplainer").style.display = "none";
    document.getElementById("need_login").style.display = "block";
    matrixStatus.loaded = false;
    matrixStatus.numTesters = 0;
    matrixStatus.numAncestors = 0;
    matrixStatus.numDNAmatches = 0;
    document.getElementById("LeftmostTD").width = 150;
    updateButtonBarIconsAndCounters("toggleMode0");
    return;
  }

  let extraTR = "</tr><tr><td align=left id=LeftmostDashboard><I>no matrix loaded</I></td><td align=center id=TesterDashboard><I>0 testers</I></td><td align=center id=AncestorDashboard><I>0 shared ancestors</I></td><td align=center id=DNADashboard><I>0 matches</I></td><td id=SettingsDashboard></td></tr>";
  extraTR += "<tr style='background-color: #f8a51d80; padding:5px;'><td colspan=5 id=ButtonBarROW align=center ></td></tr>";
  document.getElementById("TABLEinBigHeader").innerHTML = document.getElementById("TABLEinBigHeader").innerHTML.replace("2400px","").replace("</tr>", extraTR);
  document.getElementById("SettingsTD").setAttribute("align", "right");

  let theMarginLeft = Math.max(0, (document.getElementById("theBODY").clientWidth - 1500)/2 ) + "px";
  document.getElementById("theHeaderWrapper").style.marginLeft = theMarginLeft;
  // document.getElementById("SETTINGSdivAtagCLICK").onclick = "toggleDIV('settingsPod')";

  let thisID = "toggleMode0";
  let thisRadio = document.getElementById(thisID);
  thisRadio.checked = true;
  
  toggleMode(thisID);

  closeFloater();

  console.log({WikiTree_UserName1});
  console.log("wikitree.session.user_name",wikitree.session.user_name);
  WikiTree_UserName1 = wikitree.session.user_name;

  if (WikiTree_UserName1 == "Clarke-11007") {
    document.getElementById("loginUsingAliasTR").style.display = "revert";
    document.getElementById("showHiddenAdminLoginDIVbutton").style.display = "revert";
  }
  currentUserWikiTreeProfile = await loadSingleProfileFromWikiTree(WikiTree_UserName1);

  console.log({currentUserWikiTreeProfile});
  // $("#popupDIV").draggable();
  dragElement('mydiv');
  dragElement('matchesDIV');
  dragElement('settingsPod');
  updateButtonBarIconsAndCounters("toggleMode0");

}

function closeRecentFloater() {
  console.log("CLOSING RECENT FLOATER"); 
  // document.getElementById('mydiv').className = 'popupBox';
  if(document.getElementById('settingsPod').style.display != 'none') {
    document.getElementById('settingsPod').style.display = 'none'; 
  } else if(document.getElementById('matchesDIV').style.display != 'none') {
    document.getElementById('matchesDIV').style.display = 'none'; 
  } else if(document.getElementById('mydiv').style.display != 'none') {
    document.getElementById('mydiv').style.display = 'none'; 
  } else {
    console.log("No popup floater to hide - all hidden")
  }

  // hideMCard(); 

}

function getInitialParameters(preMessage = '') { 
  console.log("function getInitialParameters(preMessage = '')");
  

  document.getElementById( "SVGchart").style.display = 'none';
  document.getElementById( "ggDNAmatrixExplainer").style.display = 'block';

  // getInitialInfo( parametersArray , preMessage);
  // document.getElementById( "AppInfo").style.display = 'none';
  
}


function sayHiThere (msg) {
  console.log(msg);
}


function adjustAppBarOptions() {
  //console.log("adjustAppBarOptions - nothing to see here");
}


async function updateTheUpdatedDates() {
  let theDates = await retrieveFromSQL("getUpdatedDates",["ID=" + currentMatrix.matrixID]);
  currentMatrix['matrixLastUpdated'] = theDates['matrixLastUpdated'];
  currentMatrix['matrixPrevUpdated'] = theDates['matrixPrevUpdated'];
}

 
async function toggleMode( thisMode ) {
  console.log("Just clicked on toggleMode: ", thisMode, document.getElementById(thisMode + "Img").style.opacity );
  currentMatrix.currentModeNum = 1.0 * thisMode.replace("toggleMode","");

  // document.getElementById("welcomeFullName").innerHTML = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;

  let theMarginLeft = Math.max(10, (document.getElementById("theBODY").clientWidth - 1500)/2 ) + "px";  
  document.getElementById("theHeaderWrapper").style.marginLeft = theMarginLeft;
  document.getElementById("bigContainerDIV").style.marginLeft = theMarginLeft;
  

  if (document.getElementById(thisMode + "Img").style.opacity  && document.getElementById(thisMode + "Img").style.opacity == 0.15) {
    return;
  }

  let thisModeNum = 1.0 * thisMode.replace("toggleMode","");

  
  let userFullName  = "";
  if (!currentUserWikiTreeProfile) {
    // DO NOTHING
  } else {
    userFullName  = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;
    if (!currentUserWikiTreeProfile.RealName && currentUserWikiTreeProfile.BirthNamePrivate > "") {
      userFullName = currentUserWikiTreeProfile.BirthNamePrivate;
    } else if (!currentUserWikiTreeProfile.RealName || currentUserWikiTreeProfile.RealName  == "") {
      userFullName = "You !";
    }
  }

  document.getElementById("ButtonBarROW").style.display = "none";

  let beginBlobTable = "<table  class='blueBorder' id=theBlobTable min-width='75%' max-width='1220px' bgcolor='#FCFCFC' border=0><tr><td style='padding:20px'>"; // <h3 align=center style='color:blue;'>Explain-o-blob</h3>
  let endBlobTable = "</td></tr></table>";

  let loggedInAs = "<P>You are currently logged in as  <B><SPAN id=welcomeFullName>"+userFullName+"</SPAN></B> using WikiTree ID: <B>" + WikiTree_UserName1 + "</B></P><DIV id=WarningMessagesPopup style='background-color:yellow;'></DIV>";

  // DEFAULT CONTENT - if NOT LOGGED IN
  let contentHTML = "<H1>Welcome to the Home Page for the Genetic Genealogy DNA Matrix app!</H1>"+
    "<TABLE align=center><TR>"+
      "<TD align=center valign=top>" + 
      "Take a tour ... <BR/><button  class='bkgdDarkBlue' onclick='startTour();'>Take a Tour of this app</button><BR/><BR/><BR/><BR/>"+
      "Start a brand new GG DNA Matrix ... <BR/><button onclick='createNewMatrix();'>Create a *NEW* GG DNA Matrix</button>"+
      "</TD>" + "<TD align=center valign=top>" + 
      "<SPAN id=LoadUpSPAN style='display:none;'>Load up a GG DNA Matrix ...<BR/><button onclick='loadExistingMatrix();'>Load GG DNA Matrix</button><BR/><BR/></SPAN>"+
      "</TD></TR>" +
    "</TABLE>";

    // "<P align=center>"+
    //   "Take a tour ... <BR/><button  class='bkgdDarkBlue' onclick='startTour();'>Take a Tour of this app</button><BR/><BR/>"+
    //   "<SPAN id=LoadUpSPAN style='display:none;'>Load up a GG DNA Matrix from your list of files ...<BR/><button onclick='loadExistingMatrix();'>Load GG DNA Matrix</button><BR/><BR/></SPAN>"+
    //   "Start a brand new GG DNA Matrix ... <BR/><button onclick='createNewMatrix();'>Create a *NEW* GG DNA Matrix</button>"+
    // "</P>";

  // BUT .... IF LOGGED IN ... then CHANGE the CONTENT based on where you're clicking
  if (thisModeNum == 0 && matrixStatus.loaded == false) {
      loadMatrixes4Admin();
      updateButtonBarIconsAndCounters(thisMode);
  } else if (thisModeNum == 0 && matrixStatus.loaded == true) {
    await updateTheUpdatedDates();

    let quickLinksHTML = "";
    if (currentMatrix.matrixFSP > "" || currentMatrix.matrixFTDNA > "" || currentMatrix.matrixOtherLinks > "") {
        quickLinksHTML = "<H4>QUICK LINKS</H4><UL>" ;
        if (currentMatrix.matrixFSP > "" ) {
          quickLinksHTML += "<LI><A target=_blank href='" + currentMatrix.matrixFSP + "'>Free Space Page on WikiTree</A></LI>";
        }
        if (currentMatrix.matrixFTDNA > "" ) {
          quickLinksHTML += "<LI><A target=_blank href='" + currentMatrix.matrixFTDNA + "'>Family Tree DNA project page</A></LI>";
        }
        if (currentMatrix.matrixOtherLinks > "" ) {
          if (currentMatrix.matrixOtherLinks.indexOf(" ") > -1) {
            let linksArray = currentMatrix.matrixOtherLinks.split(" ");
              
            for (var i = 0; i < linksArray.length; i++) {
              quickLinksHTML += "<LI><A target=_blank href='" + linksArray[i] + "'>" + linksArray[i] + "</A></LI>";
            }


          } else {
            quickLinksHTML += "<LI><A target=_blank href='" + currentMatrix.matrixOtherLinks + "'>" + currentMatrix.matrixOtherLinks + "</A></LI>";
          }
        }

        quickLinksHTML += "</UL>";
    }

     contentHTML = "Currently loaded Genetic Genealogy DNA Matrix ... <BR/><H1 align=center>" + currentMatrix.name +"<SPAN style='font-size:18px'><BR/><I>(a.k.a. <B>" + currentMatrix.shortName + "</B>)</I></SPAN>" + "</H1>" + 
       "<P style='padding:30px; width:450px;'>" + currentMatrix.description + "</P>" +  "<DIV align=right><BR/><button class='small bkgdDarkRed' onclick='closeMatrix();'>Close Matrix" +"</button></DIV>" +
       quickLinksHTML +
       "<H4>QUICK STATS</H4>" + 
          "<UL>" + 
            "<LI><B>" + matrixStatus.numTesters + "</B> DNA Tester" + (matrixStatus.numTesters == 1 ? "" : "s") + (matrixStatus.numTesters == 0 ? "" : " ...   <button onclick=showListTesters(); class=small>See list</button>" ) +"</LI>" + 
            "<LI><B>" + matrixStatus.numAncestors + "</B> Shared Ancestor" + (matrixStatus.numAncestors == 1 ? "" : "s")  + (matrixStatus.numAncestors == 0 ? "" : " ...   <button onclick=showListAncestors(); class=small>See list</button>") + "</LI>" + 
            "<LI><B>" + matrixStatus.numDNAmatches + "</B> DNA Match" + (matrixStatus.numDNAmatches == 1 ? "" : "es") + " between Testers" + (matrixStatus.numDNAmatches == 0 ? "" : " ...   <button onclick=showListMatches(); class=small>See list</button>" ) + "</LI>" + 
          "</UL>" +
       "<H4>USERS</H4>" + 
         "<UL>" + 
          "<LI><B>" + matrixStatus.numWithAccess + "</B> WikiTree Member" + (matrixStatus.numWithAccess == 1 ? "" : "s") + " with access " + (matrixStatus.numWithAccess == 0 ? "" : "...   <button onclick=showListUsers('access'); class=small>See list</button>" ) +"</LI>" + 
            "<UL>" +
              "<LI><B>" + matrixStatus.numOwners + "</B> Owner" + (matrixStatus.numOwners == 1 ? "" : "s")  + (matrixStatus.numOwners == 0 ? "" :  " ...   <button onclick=showListUsers('owner'); class=small>See list</button>" ) + "</LI>" + 
              "<LI><B>" + matrixStatus.numAdmins + "</B> Admin" + (matrixStatus.numAdmins == 1 ? "" : "s")  + ( matrixStatus.numAdmins == 0 ? "" :  " ...   <button onclick=showListUsers('admin'); class=small>See list</button>" ) + "</LI>" + 
              "<LI><B>" + matrixStatus.numContributors + "</B> Contributor" + (matrixStatus.numContributors == 1 ? "" : "s")  + (matrixStatus.numContributors == 0 ? "" : " ...   <button onclick=showListUsers('contributor'); class=small>See list</button>" ) + "</LI>" + 
              "<LI><B>" + matrixStatus.numViewers + "</B> Viewer" + (matrixStatus.numViewers == 1 ? "" : "s")  + (matrixStatus.numViewers == 0 ? "" : " ...   <button onclick=showListUsers('viewer'); class=small>See list</button>")  + "</LI>" +         
            "</UL>" +
          "</UL>" +
       "<H4>PROJECT SETTINGS</H4>" + 
          "<UL>" + 
            "<LI> Matrix Listing:  <B>"+ currentMatrix.isPublicDesc  +"</B></LI>" + 
            "<LI> Allow WikiTree Members to join as Viewers:  <B>"+ currentMatrix.autoJoinDesc  +"</B></LI>" + 
            "<LI> Default Privacy setting <I>(Living people)</I>:  <B>"+ currentMatrix.privacyLiving  +
                "</B> ";

        if (currentMatrix.adminRole == "owner" || currentMatrix.adminRole == "admin"){

          contentHTML +=    " <BR><BR><button  class='small bkgdDarkGreen' onclick=updateMatrixSettings(); class=small>Edit Settings</button>"  ;
          contentHTML +=    " <BR><BR><button  class='small bkgdDarkGreen' onclick=viewLog(); class=small>Log</button>"  ;
          contentHTML +=    " <BR>" + 
                            "<BR>The most recent update was : " + currentMatrix.matrixLastUpdated  ;
          contentHTML +=    "<BR>Previous update took place : " + currentMatrix.matrixPrevUpdated  ;
          contentHTML +=    "<BR><BR><I>NOTE: All time is recorded in UTC time.</I>";
        }

    contentHTML +=              "</LI>" + 
            
          "</UL>" +


       "<BR/><HR/><DIV align=center><BR/><button class='small bkgdDarkRed' onclick='closeMatrix();'>Close this GG DNA Matrix file</button></DIV>" +
       "<BR><BR><HR style='border:solid blue; background-color:blue; border-radius:5px; height:3px; ' />Take a tour ... <BR/><DIV align=center><button class='bkgdDarkBlue' onclick='startTour();'>Take a Tour of this app</button></DIV><BR/><BR/>" ;
     // "Welcome to the Home Page for the Genetic Genealogy DNA Matrix app!<P align=center><button onclick='startTour();'>Take a Tour of the app</button><BR/><BR/><button onclick='loadExistingMatrix();'>Load GG DNA Matrix</button><BR/><BR/><button onclick='createNewMatrix();'>Create a *NEW* GG DNA Matrix</button></P>";

  // =======
  // TESTERS
  // =======
      updateButtonBarIconsAndCounters(thisMode);
  } else if (thisModeNum == 1) {
     

      console.log({allDNAtestTypes});

      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AddDNATesterTableTopH2>Enter information for new DNA Tester</H2></TH></TR>" + 
        "<TR id=TesterTypeRadioBtnTR><TH colspan=2 align=center><label  id=addTesterTopLabel1><input onclick='toggleNewTesterRows(true);' type=radio name=TesterType id=IsWikiTreeMember value=W checked>WIKITREE MEMBER</label><label id=addTesterTopLabel2> <input onclick='toggleNewTesterRows(false);' type=radio name=TesterType id=IsNonMember value=O>Not on WIKITREE</label></TH></TR>" + 
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR class=WikiTreeMemberRow><TH>WikiTree ID:<BR> (e.g. Clarke-11007)</TH><TD><input id=IsWTreeID type=text size=30></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Full Name:</TH><TD id=addTesterFullName><input id=NotWTreeFullName type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Last Name at Birth:</TH><TD id=addTesterLNAB><input id=NotWTreeLastName type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Birth Date:</TH><TD id=addTesterBirthDate><input id=NotWTreeBirthDate type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Birth Location:</TH><TD id=addTesterBirthLocation><input id=NotWTreeBirthLocation type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Gender:</TH><TD><label id=OtherGenderMaleLabel><input onclick='checkYDNAforNonWikiTreerEntryForm();' type=radio name=OtherGender id=OtherGenderMale value=Male >Male</label> <label id=OtherGenderFemaleLabel><input onclick='checkYDNAforNonWikiTreerEntryForm();' type=radio name=OtherGender id=OtherGenderFemale value=Female>Female</label></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Living:</TH><TD><label id=IsOtherLivingLabel><input type=radio name=OtherLiving id=IsOtherLiving value=W checked>YES - still living</label> <label id=IsOtherDeadLabel><input type=radio name=OtherLiving id=IsOtherDead value=O>NO - tester is now deceased</label></TD></TR>" +
        "<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer'><TD colspan=2 align=center><HR/><B>DNA Tests Information</B><BR>Select all the DNA Tests done by this Tester<BR/><BR/></TD></TR>" ;

      contentHTML +="<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer' valign=top><TH valign=top align=center>Autosomal DNA</TH><TD>";

      for (var i = 1; i < allDNAtestTypes.length; i++) {
          if (allDNAtestTypes[i] && allDNAtestTypes[i].type == "auDNA"){
            if (allDNAtestTypes[i].name.indexOf("Other") > -1) {
                contentHTML += "<BR>&nbsp;";
            }
            contentHTML += "<label><input type=checkbox name=OtherTYPEau id=OtherTYPEau" + i + " value=" + i + " >" + allDNAtestTypes[i].name + "</label> <BR/>";
          }
        }
      contentHTML += "<BR><BR></TD></TR>";

      contentHTML +="<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer' valign=top><TH valign=top align=center>Mitochondrial DNA</TH><TD>";
      for (var i = 1; i < allDNAtestTypes.length; i++) {
          if (allDNAtestTypes[i] && allDNAtestTypes[i].type == "mtDNA"){
            if (allDNAtestTypes[i].name.indexOf("Other") > -1) {
                contentHTML += "<BR>&nbsp;";
            }
            contentHTML += "<label><input type=checkbox name=OtherTYPEmt id=OtherTYPEmt" + i + " value=" + i + " > " + allDNAtestTypes[i].name + "</label> <BR/>";
          }
        }
      contentHTML += "<BR><BR></TD></TR>";

      contentHTML +="<TR   id=NotWTreemitoYDNAtestsTR style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer' valign=top><TH valign=top align=center>Y DNA</TH><TD>";
      for (var i = 1; i < allDNAtestTypes.length; i++) {
          if (allDNAtestTypes[i] && allDNAtestTypes[i].type == "yDNA"){
            if (allDNAtestTypes[i].name.indexOf("Other") > -1) {
                contentHTML += "<BR>&nbsp;";
            }
            contentHTML += "<label><input type=checkbox name=OtherTYPEy id=OtherTYPEy" + i + " value=" + i + " > " + allDNAtestTypes[i].name + "</label> <BR/>";
          }
        }
      contentHTML += "<BR><BR></TD></TR>";



       contentHTML += "<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer'><TH>GEDmatch ID:</TH><TD><input class=small id=NotWTreeGEDmatchID type=text size=20></TD></TR>" +
        "<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer'><TH>mitoYDNA.org - mtDNA Kit #:</TH><TD><input class=small id=NotWTreemitoYDNA_mtDNAkit type=text size=20></TD></TR>" +
        "<TR id=NotWTreemitoYDNA_yDNAkitTR style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer'><TH>mitoYDNA.org - Y DNA Kit #:</TH><TD><input class=small id=NotWTreemitoYDNA_yDNAkit type=text size=20><BR><BR></TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" +
        "<TR style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer'><TH>mtDNA Haplogroup:</TH><TD><input class=small id=NotWTreemitoHaploMT type=text size=20></TD></TR>" +
        "<TR id=NotWTreemitoYDNA_HaploY_TR style='display:none;' valign=top class='NOTonWTreeRow NOTonPopUpWTreer'><TH valign=top>Y DNA Haplogroup:</TH><TD><input class=small id=NotWTreemitoHaploY type=text size=20><BR><BR></TD></TR>" ;
        
       

      contentHTML += "<TR  style='display:none;' id=AddTestsUpdateInfoTR><TH  id=AddTestsUpdateInfoTH colspan=2 align=center></TH></TR>" + 
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR id=addDNAtesterTR><TH colspan=2 align=center><button id=addDNAtesterButton class='bkgdDarkGreen' onclick='addDNAtesterNow();'>Add DNA Tester</button></TH></TR>" + 
        "<TR id=saveDNAtesterTR  style='display:none;' ><TH colspan=2 align=center><button class='bkgdDarkGreen' onclick='saveDNAtesterNow();'>Update DNA Tester</button></TH></TR>" + 
        "<TR style='display:none;' ><TH colspan=2 align=center><button class='bkgdDarkGreen' onclick='addDNAtesterNow();'>Add DNA Test</button></TH></TR>";

      contentHTML += "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR  style='display:none;'><TH colspan=2 align=center><button class='small bkgdDarkGreen' onclick='toggleMode(\"toggleMode1\");'>Add Another DNA Tester</button>" +
           "<BR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListTesters();'>View All DNA Testers</button></TH></TR>";
        
       // "<TR><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='editTester();'>Edit an Existing DNA Tester</button></TH></TR>" + 
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
      contentHTML += "</TABLE>";

  } else if (thisModeNum == 2) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose DNA Tester to REMOVE</H2></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT id=removeDNAtesterSELECT><option value=''>Click here to choose DNA Tester to Remove ...... ";
        // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
        for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
          let thisTester = currentMatrix.details.testerList[i];
          contentHTML += "<option value="+ i +">" + thisTester.testerName + "</option>";
        }
      contentHTML += "</SELECT></TH></TR>" + 
        "<TR><TH colspan=2 align=center><button onclick='removeDNAtester();'>Remove DNA Tester</button></TH></TR>" + 
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListTesters();'>View All DNA Testers</button></TH></TR>" +
        "</TABLE>";

  } else if (thisModeNum == 3) {

      //currentSettings = { FullPedigree : { nameFormat:"ABC" , showDates:false, numGens:3, directionFormat:"NWNE"}};
    
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=FullPedigreeNameH2>* DEMO IMAGE BELOW *</H2></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT onchange='reDrawFullPedigree(0);' id=FullPedigreeSELECT><option value=''>Click here to choose DNA Tester for Pedigree Viewing ...... ";
        // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
        for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
          let thisTester = currentMatrix.details.testerList[i];
          contentHTML += "<option value="+ i + " " + (currentSelectedDNAtester == i ? "selected" : "" ) +">" + thisTester.testerName + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" +         
        "<BR>"+"<table id=demoDisplayImgTABLE width='95%'  border=0><tr><td align=center><IMG id=demoDisplayIMG width=100% src='../pix/ggDNAmatrix/ExplainModeImage" + thisModeNum + ".png'><SPAN id=demoDisplayMessageSPAN></span></td></tr></table>" +
        "<svg id=mainDisplaySVG width='18' height='14' style='background-color:#faebd780; '></svg>";

        document.getElementById("ButtonBarROW").style.display = "revert";
        document.getElementById("ButtonBarROW").innerHTML =  
        "<table border=0 width=100%><tr><td align=left>" + 
        "<label><input type=radio name=nameFormat id=nameFormatCheckboxABC onchange='reDrawFullPedigree(0);' value='ABC' " + (currentSettings.FullPedigree.nameFormat == "ABC" ? "checked" : "" ) + ">ABC "  + "</label>" +
          "<label><input type=radio name=nameFormat id=nameFormatCheckboxFirst onchange='reDrawFullPedigree(0);' value='First'" + (currentSettings.FullPedigree.nameFormat == "First" ? "checked" : "" ) + ">First "  + "</label>" +
          "<label><input type=radio name=nameFormat id=nameFormatCheckboxLast onchange='reDrawFullPedigree(0);' value='Last'" + (currentSettings.FullPedigree.nameFormat == "Last" ? "checked" : "" ) + ">Last "  + "</label>" +
          "<label><input type=radio name=nameFormat id=nameFormatCheckboxFull onchange='reDrawFullPedigree(0);' value='Full'" + (currentSettings.FullPedigree.nameFormat == "Full" ? "checked" : "" ) + ">Full "  + "</label>" +
          "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          "<label><input type=checkbox name=showDatesCheckbox id=showDatesCheckbox onchange='reDrawFullPedigree(0);' " + (currentSettings.FullPedigree.showDates == true ? "checked" : "" ) + " >Dates "  + "</label>" +
          "</td><td align=center>" +
          "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          "<a title='Decrease # of generations displayed' onclick='reDrawFullPedigree(-1);'><svg width='18' height='14'><polyline points='0,0 18,0 9,14 0,0' fill='blue' stroke='blue'></polyline><polyline points='5,7 13,7' fill='none' stroke='white' stroke-width='2'></polyline></svg></a> [ <span id='numGensInBBar'>" + currentSettings.FullPedigree.numGens + "</span> generations ] <a title='Increase # of generations displayed' onclick='reDrawFullPedigree(1);'><svg width='18' height='14'><polyline points='0,14 18,14 9,0 0,14' fill='red' stroke='red'></polyline><polyline points='5,8 13,8' fill='none' stroke='white' stroke-width='2'></polyline> <polyline points='9,3 9,13' fill='none' stroke='white' stroke-width='2'></polyline> </svg></a> " +
          // "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          "</td><td align=right>" +
          "<label><input type=checkbox name=showCondenseCheckbox id=condensePedigree onchange='reDrawFullPedigree(0);' " + (currentSettings.FullPedigree.condense == true ? "checked" : "" ) + " >][ "  + "</label>" +
          "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          "<label><input type=radio name=directionFormat id=nameFormatCheckboxNWNE onchange='reDrawFullPedigree(0);' value='NWNE' " + (currentSettings.FullPedigree.directionFormat == "NWNE" ? "checked" : "" ) + ">&nwarr;&nearr; &nbsp;&nbsp; " + "</label>" +
          "<label><input type=radio name=directionFormat id=nameFormatCheckboxUpNE onchange='reDrawFullPedigree(0);' value='UpNE' " + (currentSettings.FullPedigree.directionFormat == "UpNE" ? "checked" : "" ) + ">&uarr;&nearr; &nbsp;&nbsp; " + "</label>" +
          "<label><input type=radio name=directionFormat id=nameFormatCheckboxNWUp onchange='reDrawFullPedigree(0);' value='NWUp' " + (currentSettings.FullPedigree.directionFormat == "NWUp" ? "checked" : "" ) + ">&nwarr;&uarr;"  + "</label>" +
          "</td></tr></table>" ;


  } else if (thisModeNum == 4) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=SelectPedigreeNameH2>* DEMO IMAGE BELOW *</H2></TH></TR>" + 
      "<TR><TH colspan=2 align=center><SELECT  onchange='reDrawSelectPedigree(0);' id=SelectPedigreeSELECT><option value=''>Click here to choose a DNA Tester for Viewing All Their Paths to Shared Ancestors ...... ";

      // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
      for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
          let thisTester = currentMatrix.details.testerList[i];
          contentHTML += "<option value="+ i + " " + (currentSelectedDNAtester == i ? "selected" : "" ) +">" + thisTester.testerName + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" +          
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='reDrawSelectPedigree(0);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; "  + "</label>" +
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='reDrawSelectPedigree(0);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; "  + "</label>" +
          // "</TD></TR>" + 
          
      "</table><BR><table id=demoDisplayImgTABLE width='95%'  border=0><tr><td align=center><IMG id=demoDisplayIMG width=50% src='../pix/ggDNAmatrix/ExplainModeImage" + thisModeNum + ".png'><SPAN id=demoDisplayMessageSPAN></span></td></tr></table>" +
      "<svg id=mainDisplaySVG width='18' height='14' style='background-color:#faebd780; '></svg>";
    
        document.getElementById("ButtonBarROW").style.display = "revert";
        document.getElementById("ButtonBarROW").innerHTML = "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='reDrawSelectPedigree(0);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; "  + "</label>" +
          "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='reDrawSelectPedigree(0);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; "  + "</label>" ;
  
  // =======
  // ANCESTORS
  // =======

  } else if (thisModeNum == 5) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AddSharedAncestorTableTopH2>Enter information for new Ancestor</H2></TH></TR>" + 
        "<TR id=TesterTypeRadioBtnTR><TH colspan=2 align=center><label><input onclick='toggleNewTesterRows(true);' type=radio name=TesterType id=IsWikiTreeMember value=W checked>WIKITREE PROFILE</label><label> <input onclick='toggleNewTesterRows(false);' type=radio name=TesterType id=IsNonMember value=O>Not on WIKITREE</label></TH></TR>" + 
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR class=WikiTreeMemberRow><TH>WikiTree ID:<BR> (e.g. Douglass-2546)</TH><TD><input id=IsWTreeID type=text size=30></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Full Name:</TH><TD><input id=NotWTreeFullName type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Last Name at Birth:</TH><TD><input id=NotWTreeLastName type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Birth Date:</TH><TD><input id=NotWTreeBirthDate type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Birth Location:</TH><TD><input id=NotWTreeBirthLocation type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Death Date:</TH><TD><input id=NotWTreeDeathDate type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Death Location:</TH><TD><input id=NotWTreeDeathLocation type=text size=50></TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Gender:</TH><TD><input type=radio name=OtherGender id=OtherGenderMale value=Male >Male <input type=radio name=OtherGender id=OtherGenderFemale value=Female>Female</TD></TR>" +
        "<TR  style='display:none;' class=NOTonWTreeRow><TH>Living:</TH><TD><input type=radio name=OtherLiving id=IsOtherLiving value=W >YES - still living <input type=radio name=OtherLiving id=IsOtherDead value=O checked>NO - ancestor is now deceased</TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR id=addAncestorTR><TH colspan=2 align=center><button onclick='addSharedAncestor();'>Add Shared Ancestor</button></TH></TR>" + 
        "<TR  style='display:none;' id=AddSharedAncestorUpdateInfoTR><TH  id=AddSharedAncestorUpdateInfoTH colspan=2 align=center></TH></TR>" + 

        "<TR style='display:none;' class=NEWonWTreeRow><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR style='display:none;' class=NEWonWTreeRow><TH colspan=2 align=center><button id=editAncestorButton class='small' onclick='editAncestor();'>Edit This Shared Ancestor</button></TH></TR>" + 
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListAncestors();'>View All Shared Ancestors</button></TH></TR>" +
        "</TABLE>";

  } else if (thisModeNum == 6) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose Shared Ancestor to REMOVE</H2></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT id=removeAncestorSELECT><option value=''>Click here to choose Shared Ancestor to Remove ...... ";
        // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo ";

        for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
          let thisAncestor = currentMatrix.details.ancestorList[i];
          contentHTML += "<option value="+ i +">" + thisAncestor.ancestorName + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" + 
        "<TR><TH colspan=2 align=center><button onclick='removeAncestor();'>Remove Ancestor</button></TH></TR>" + 
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListAncestors();'>View All Shared Ancestors</button></TH></TR>" +
        "</TABLE>";


  } else if (thisModeNum == 7) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AllConnectionsH2>* DEMO IMAGE BELOW *</H2></TH></TR>" + 
        "</table><BR><table  id=demoDisplayImgTABLE width='95%'  border=0><tr><td align=center><IMG id=demoDisplayIMG width=100% src='../pix/ggDNAmatrix/ExplainModeImage" + thisModeNum + ".png'></td></tr></table>"+

      "<svg id=mainDisplaySVG width='18' height='14' style='background-color:#faebd780; '></svg>";

      document.getElementById("ButtonBarROW").style.display = "revert";
      document.getElementById("ButtonBarROW").innerHTML = "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='drawAllConnections(false);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; " + "</label>" +
          "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='drawAllConnections(false);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; " + "</label>" ;


  } else if (thisModeNum == 8) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2  id=SelectDescendancyNameH2>* DEMO IMAGE BELOW *</H2></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT id=SelectDescendancySELECT  onchange='reDrawSelectDescendants(0);'><option value=''>Click here to choose a Shared Ancestor for Viewing All Their Paths down to DNA Testers ...... ";
        // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
        for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
          let thisAncestor = currentMatrix.details.ancestorList[i];
          contentHTML += "<option value="+ i + " " + (currentSelectedAncestor == i ? "selected" : "" ) +">" + thisAncestor.ancestorName + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" + 
        "</table><BR><table id=demoDisplayImgTABLE width='95%'  border=0><tr><td align=center><IMG id=demoDisplayIMG width=100% src='../pix/ggDNAmatrix/ExplainModeImage" + thisModeNum + ".png'><SPAN id=demoDisplayMessageSPAN></td></tr></table>" +
      "<svg id=mainDisplaySVG width='18' height='14' style='background-color:#faebd780; '></svg>";

  
  // =======
  // DNA MATCHES
  // =======

   } else if (thisModeNum == 9) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Enter information for new DNA Matches</H2></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT id=newDNAmatchesPickTesterSELECT onchange='prepAddDNAmatchesInnerTable();'><option value=''>Click here to choose a DNA Tester for whom you will enter DNA Matches ...... ";
        // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
        for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
          let thisTester = currentMatrix.details.testerList[i];
          contentHTML += "<option value="+ i + " " + (currentSelectedDNAtester == i ? "selected" : "" ) +">" + thisTester.testerName + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" + 
        "<TR><TH colspan=2 align=center><SELECT id=newDNAmatchesPickTestSELECT onchange='prepAddDNAmatchesInnerTable();'><option value=''>Click here to choose a specific DNA Test type from above DNA Tester ...... ";

      
        for (var i = 0; i < appDNAtestTypes.length; i++) {
          let thisTest = appDNAtestTypes[i];
          contentHTML += "<option value="+ thisTest.id2 +" class="+ thisTest.type +"optionType >" + thisTest.name + "</option>";
        }

        contentHTML += "</SELECT></TH></TR>" + 

        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        
        "<TR><TD colspan=2 align=center>"+
          "<TABLE id=EnterDNAmatchesInstructions border=1><TR><TD><OL><LI>Choose a DNA Tester from 1st drop down list above</LI><LI>Choose a DNA Test type from 2nd drop down list above</LI><LI>Enter DNA Matches info in Matrix of Possible Matches that will appear</LI><LI>Click <B>Update DNA Matches</B> button</LI><LI>Rinse. Lather. Repeat.</LI></OL></TD></TR></TABLE>"+
          "<TABLE id=EnterDNAmatchesInnerTable style='display:none;' border=1><TR><TD></TD></TR></TABLE>"+

        "</TD></TR>" + 
        
        "<TR><TH colspan=2 align=center><button onclick='updateDNAmatches();'>Add / Update DNA Matches</button></TH></TR>" + 
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
        "</TABLE>";

  } else if (thisModeNum == 10) {
      contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AllConnectionsH2>* DEMO IMAGE BELOW *</H2></TH></TR>" + 
        "</table><table id=demoDisplayImgTABLE width='95%'  border=0><tr><td align=center><IMG id=demoDisplayIMG width=100% src='../pix/ggDNAmatrix/ExplainModeImage" + 7 + ".png'></td></tr></table>"+
      "<svg id=mainDisplaySVG width='18' height='14' style='background-color:#faebd780; '></svg>";

      document.getElementById("ButtonBarROW").style.display = "revert";
      document.getElementById("ButtonBarROW").innerHTML = "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='drawAllConnections(true);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; </label>" +
          "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='drawAllConnections(true);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; </label> " ;
  }

  document.getElementById("ggDNAmatrixExplainer").innerHTML = "<H1 id=ggDNAmatrixExplainerH1>" + modeH1s[thisModeNum] + "</H1>" + loggedInAs + beginBlobTable + contentHTML   + endBlobTable  ;
  document.getElementById("AppInfo").innerHTML = "";
  if (currentUserWikiTreeProfile.RealName){
    document.getElementById("welcomeFullName").innerHTML = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;
  } else if (currentUserWikiTreeProfile.BirthNamePrivate){
    document.getElementById("welcomeFullName").innerHTML = currentUserWikiTreeProfile.BirthNamePrivate ;
  } else {
    document.getElementById("welcomeFullName").innerHTML = "You !";
    console.log({currentUserWikiTreeProfile});
  }

  let toggleFunctions = ["",addTester,subTester,reDrawFullPedigree, reDrawSelectPedigree, addAncestor,subAncestor, drawAllConnections, reDrawSelectDescendants, addDNAmatch, drawAllConnectionsWithTesterInnerLinks];
  if (thisModeNum >= 1 && thisModeNum <= 10) {
    updateButtonBarIconsAndCounters(thisMode);
    toggleFunctions[thisModeNum]();
  }
  //   addTester() ;
  // } else if (thisModeNum ==2 || thisModeNum == 3   || thisModeNum == 4  || thisModeNum == 5 || thisModeNum == 6  || thisModeNum == 7 || thisModeNum == 8 || thisModeNum == 9){
  // } else {

  document.getElementById("adminLoginDIV").style.display = "none";  // always hide the admin login DIV - should only be visible if SuperAdmin is logged in AND at login screen
}

function startTour() {
  document.getElementById("theTourDIV").style.display = "block";
  document.getElementById("theBlobTable").style.display = "none";
  toggleMode4Tour("toggleMode0");
}
function endTour() {
  document.getElementById("theTourDIV").style.display = "none";
  document.getElementById("theBlobTable").style.display = "inline-block";
  
}

function toggleMode4Tour( thisMode ) {
  console.log("Just clicked on toggleMode: ", thisMode);
  let thisModeNum = 1.0 * thisMode.replace("toggleMode","");

  for (var i = 0; i <= 11; i++) {
    let thisID = "toggleMode" + i;
    let tourID = "tourMode" + i;
    let thisRadio = document.getElementById(tourID);
    let thisImage = document.getElementById(tourID + "Img");

    if (thisID == thisMode ) {
      if (thisImage.src.indexOf("True") == -1) {
        thisImage.src = thisImage.src.replace(".png","True.png")
      }
    } else {
      if (thisImage.src.indexOf("True") > 0) {
        thisImage.src = thisImage.src.replace("True.png",".png")
      }
    }
  }

  let beginBlobTable = "<table id=theBlobTable min-width='75%' max-width='1220px' bgcolor='#FCFCFC' border=0><tr><td style='padding:20px'>"; // <h3 align=center style='color:blue;'>Explain-o-blob</h3>
  let endBlobTable = "</td></tr></table>";
  let explainImg = "";
  let availableImgModes = [3,4,7,8,9];
  if (availableImgModes.indexOf(thisModeNum) > -1) {
    let imgMaxWidth = "100%";
    if (thisModeNum == 4) {imgMaxWidth = "50%";}
    explainImg = "<BR><table width='75%'  border=0><tr><td align=center><IMG width="+imgMaxWidth+" src='../pix/ggDNAmatrix/ExplainModeImage" + thisModeNum + ".png'></td></tr></table>";
  }

  let loggedInAs = "<P>You are currently logged in using WikiTree ID: <B>" + WikiTree_UserName1 + "</B></P>";
  let endTour = "<P align=center><button style='color:red;' onclick='endTour();'>End Tour</button></P>";
  document.getElementById("TourDetails").innerHTML = "<H1>" + modeH1s[thisModeNum] + "</H1>" /*+ loggedInAs*/ + beginBlobTable +  modeDetails[thisModeNum] + endBlobTable + explainImg + endTour;
  document.getElementById("AppInfo").innerHTML = "";
}






function grandAhnNumRelationshipOf(ahnNum) {

  let suffix = (ahnNum % 2 == 0 ? "father" : "mother");
  let howGrand = Math.floor(Math.log2(ahnNum));
  let prefix = "";

  console.log({ahnNum},{howGrand});

  if (howGrand == 2) {
      prefix = "grand";
  } else if (howGrand == 3) {
      prefix = "great grand";
  } else if (howGrand > 3) {
      prefix = (howGrand - 2) + "x great grand";
  }

  return prefix + "" + suffix;
}




function getFirstAmount( obj ) {
  let returnText = "";
  for ( var thing1 in obj) {
    if (obj[thing1] && obj[thing1].Amount  && obj[thing1].Amount > "") {
      return obj[thing1].Amount;
    }
  }

  return "";
}

function getPersonType(theIDnum) {
  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
    if(currentMatrix.details.testerList[i].testerWTNum == theIDnum) {
      return "tester";
    }
  }
  for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
    if(currentMatrix.details.ancestorList[i].ancestorWTNum == theIDnum) {
      return "ancestor";
    }
  }
  return "";
}


// loadExistingMatrix = 
// i = matrix index in the theMatrixesList array for the specific GG DNA Matrix to load !
function loadExistingMatrix(i) {
  console.log("loadExistingMatrix", {i});
  
  //Highlight the button by changing its class to bright yellow, bold font
  document.getElementById("LoadButton" + i).className = "bkgdYellow";

  resetAllVariables();

  // matrixStatus.loaded  = true;
  // matrixStatus.haveEditRights = true;
  // matrixStatus.numTesters  = 0;
  // matrixStatus.numAncestors = 0;
  // matrixStatus.numDNAmatches = 0;
  // matrixStatus.numAdmins = 0;
  // matrixStatus.numOwners = 0;
  // matrixStatus.numContributors = 0;
  // matrixStatus.numViewers = 0;
  // matrixStatus.numWithAccess = 0;



  currentMatrix.name = TheMatrixesList.matrixList[i].matrixName; //"William Douglass patrilineal line GG DNA Matrix";
  currentMatrix.shortName = TheMatrixesList.matrixList[i].matrixShortName; //"Wm Douglass YDNA";
  currentMatrix.matrixID = TheMatrixesList.matrixList[i].matrixID; // #

  currentMatrix.adminRole = TheMatrixesList.matrixList[i].adminRole; // owner / admin / contributor / viewer
  currentMatrix.adminSettings = TheMatrixesList.matrixList[i].adminSettings; // view:all dates:hide places:show

  console.log("TheMatrixesList.matrixList[ " + i +" ]", TheMatrixesList.matrixList[i]);
  console.log("currentMatrix.adminRole",currentMatrix.adminRole);
  console.log("currentMatrix.adminSettings",currentMatrix.adminSettings);

  // PRESET / RESTRICT SETTINGS based on admin Settings and current users adminRole
  if (currentMatrix.adminSettings.indexOf("view:FN") > -1) {
    document.getElementById("privacyRadio2").checked = true;
    document.getElementById("privacySettingLabelFN").style.display = "revert";
    document.getElementById("privacySettingLabelFull").style.display = "none";
    document.getElementById("privacySettingLabelLN").style.display = "none";
    document.getElementById("privacySettingLabelABC").style.display = "none";
    document.getElementById("privacySettingLabelLiving").style.display = "revert";
  } else if (currentMatrix.adminSettings.indexOf("view:LN") > -1) {
    document.getElementById("privacyRadio3").checked = true;
    document.getElementById("privacySettingLabelFN").style.display = "none";
    document.getElementById("privacySettingLabelFull").style.display = "none";
    document.getElementById("privacySettingLabelLN").style.display = "revert";
    document.getElementById("privacySettingLabelABC").style.display = "none";
    document.getElementById("privacySettingLabelLiving").style.display = "revert";
  } else if (currentMatrix.adminSettings.indexOf("view:ABC") > -1) {
    document.getElementById("privacyRadio4").checked = true;
    document.getElementById("privacySettingLabelFN").style.display = "none";
    document.getElementById("privacySettingLabelFull").style.display = "none";
    document.getElementById("privacySettingLabelLN").style.display = "none";
    document.getElementById("privacySettingLabelABC").style.display = "revert";
    document.getElementById("privacySettingLabelLiving").style.display = "revert";
  } else if (currentMatrix.adminSettings.indexOf("view:Living") > -1) {
    document.getElementById("privacyRadio5").checked = true;
    document.getElementById("privacySettingLabelFN").style.display = "none";
    document.getElementById("privacySettingLabelFull").style.display = "none";
    document.getElementById("privacySettingLabelLN").style.display = "none";
    document.getElementById("privacySettingLabelABC").style.display = "none";
    document.getElementById("privacySettingLabelLiving").style.display = "revert";
  } else  {
    document.getElementById("privacyRadio1").checked = true;
    document.getElementById("privacySettingLabelFN").style.display = "revert";
    document.getElementById("privacySettingLabelFull").style.display = "revert";
    document.getElementById("privacySettingLabelLN").style.display = "revert";
    document.getElementById("privacySettingLabelABC").style.display = "revert";
    document.getElementById("privacySettingLabelLiving").style.display = "revert";
  }

  if (currentMatrix.adminSettings.indexOf("dates:hide") > -1) {
    document.getElementById("privacyShowLivingDates").checked = false;
    document.getElementById("privacySettingLabelDates").style.display = "none";    
  } else {
    document.getElementById("privacyShowLivingDates").checked = true;
    document.getElementById("privacySettingLabelDates").style.display = "revert";    
  }

  if (currentMatrix.adminSettings.indexOf("places:hide") > -1) {
    document.getElementById("privacyShowLivingPlaces").checked = false;
    document.getElementById("privacySettingLabelPlaces").style.display = "none";    
  } else {
    document.getElementById("privacyShowLivingPlaces").checked = true;
    document.getElementById("privacySettingLabelPlaces").style.display = "revert";    
  }

  currentMatrix.isPublic = TheMatrixesList.matrixList[i].matrixIsPublic;; //"Greg's mtDNA lineage";
  currentMatrix.isPublicDesc = (currentMatrix.isPublic == 1 ? "Public":"Private"); //"Greg's mtDNA lineage";
  currentMatrix.autoJoin = TheMatrixesList.matrixList[i].matrixAutoJoin;; //"Greg's mtDNA lineage";
  currentMatrix.autoJoinDesc = (currentMatrix.autoJoin == 1 ? "Auto-Join":"By Request"); //"Greg's mtDNA lineage";
  currentMatrix.description = TheMatrixesList.matrixList[i].matrixDescription; //"Greg's mtDNA lineage";
  
  let theSettingsArray = TheMatrixesList.matrixList[i].matrixSettings.split("|");
  currentMatrix.settings = {LivingNames:"Full",ShowLivingDates:true,ShowLivingPlaces:true,NameFormat:"LNAB",LastNameAllCaps:false};

  for (var j = 0; j < theSettingsArray.length; j++) {
    let whereColon = theSettingsArray[j].indexOf(":");
    if (whereColon > 1) {
      let key = theSettingsArray[j].substring(0, whereColon );
      let val = theSettingsArray[j].substring(whereColon + 1);
      currentMatrix.settings[key] = val;
    }
  }

  updateCurrentMatrixSettings();


  currentMatrix.creatorWTID = TheMatrixesList.matrixList[i].matrixCreatorWTID; 
  currentMatrix.creatorWTNum = TheMatrixesList.matrixList[i].matrixCreatorWTNum; 


  currentMatrix.creatorName = "";
  if (currentMatrix.creatorWTNum == currentUserWikiTreeProfile.Id){
    currentMatrix.creatorName = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;
    if (!thePeopleList[currentMatrix.creatorWTNum]) {
      thePeopleList[currentMatrix.creatorWTNum] = currentUserWikiTreeProfile;
    }
  }

  let privacySettingObjects = document.getElementsByName("privacySettingDefaultLiving");
  let translatePrivacyLiving = {"FN":"First Names only", "LN":"First Names only", "ABC":"Initials only", "Living":"\"Living\""}
  currentMatrix.privacyLiving = translatePrivacyLiving[currentMatrix.settings.living];
  currentMatrix.privacyDates = 0;
  currentMatrix.privacyPlaces = 0;

  document.getElementById("welcomeFullName").innerHTML = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;

  // NOW that all the administrivia is done ... time to get to work and load the actual records needed - testers / ancestors / matches etc..
  getMatrixDetailsAndUpdate(  currentMatrix.matrixID );
  
}

// load the actual records needed - testers / ancestors / matches etc..

async function getMatrixDetailsAndUpdate( ID, returnHomeAfterDetails = true ) {
  console.log("Following progress of returnHomeAfterDetails - start of getMatrixDetailsAndUpdate");
  startLoadTime = new Date().getTime();
  showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience ....  </H4>",  "yellow", "blue", "getMatrixDetails" );
  TheMatrixesDetails = await retrieveFromSQL("getMatrixDetails",["ID=" + ID]);
  console.log({TheMatrixesDetails},{returnHomeAfterDetails})


  matrixStatus.numTesters  = TheMatrixesDetails.numTesters;
  matrixStatus.numAncestors = TheMatrixesDetails.numAncestors;
  matrixStatus.numDNAmatches = TheMatrixesDetails.numDNAmatches;
  matrixStatus.numAdmins = TheMatrixesDetails.numadmins;
  matrixStatus.numOwners = TheMatrixesDetails.numowners;
  matrixStatus.numContributors = TheMatrixesDetails.numcontributors;
  matrixStatus.numViewers = TheMatrixesDetails.numviewers;
  matrixStatus.numWithAccess = 1.0 * matrixStatus.numAdmins + 1.0 * matrixStatus.numOwners + 1.0 * matrixStatus.numContributors + 1.0 * matrixStatus.numViewers;

  currentMatrix.matrixFSP = TheMatrixesDetails.matrix.matrixFSP;
  currentMatrix.matrixFTDNA = TheMatrixesDetails.matrix.matrixFTDNA;
  currentMatrix.matrixOtherLinks = TheMatrixesDetails.matrix.matrixOtherLinks;
  currentMatrix.details = TheMatrixesDetails;
  currentMatrix.calculatedTesterAncestorMatches = false;

  currentSelectedDNAtester = -1;
  currentSelectedAncestor = -1;

  currentSettings = { FullPedigree : { nameFormat:"Full" , showDates:false, numGens:3, directionFormat:"NWNE"},  SelectedPedigree:{directionFormat:"bottom"},SwapOrders :  {4 : {bottom:[]} , 7:{top:[], bottom:[]}, 10:{top:[], bottom:[]} }};

  showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience .... Stage 1 of 10 : * </H4>",  "yellow", "blue" , "getMatrixDetails-1" );
  updateTestsCrossMatrix ();
  showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience .... Stage 2 of 10 : * * </H4>",  "yellow", "blue" , "getMatrixDetails-1" );
  await makeWTmemberAccessList();
  showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience .... Stage 3 of 10 : * * * </H4>",  "yellow", "blue" , "getMatrixDetails-1" );
  await retrieveTestersAncestorsFromWikiTree();
  let newMsg = document.getElementById("WarningMessagesPopup").innerText.replace("Stage 7 of","Stage 8 of") + " * ";
  showWarningMessage( "<H4>" + newMsg + "</H4>",  "yellow", "blue" , "getMatrixDetails-1b" );

  // showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience .... * * * *  </H4>",  "yellow", "blue" , "getMatrixDetails-1" );

  console.log("Following progress of returnHomeAfterDetails - Updates done");
  for (var i = 0; i < TheMatrixesDetails.testerMatchList.length; i++) {
    let newMsg = document.getElementById("WarningMessagesPopup").innerText.replace("Stage 8 of","Stage 9 of") + " * ";
    showWarningMessage( "<H4>" + newMsg + "</H4>",  "yellow", "blue" , "getMatrixDetails-2" );
    let thisMatch = TheMatrixesDetails.testerMatchList[i];
    await connectTesterMatchOnLoadingMatrix(thisMatch.tmTesterID,thisMatch.tmAhnenNum, thisMatch.tmAncestorWTID );
  }
  console.log("Following progress of returnHomeAfterDetails - testerMatchList");

  doTesterParentCheck(); // just to make sure that each tester is properly attached to the parent in their testerAhnentafels (only issue with super private black-level peeps)

  for (var i = 0; i < TheMatrixesDetails.ancestorMatchList.length; i++) {
    let thisMatch = TheMatrixesDetails.ancestorMatchList[i];
    await connectAncestorMatchOnLoadingMatrix(thisMatch.amAncestorID,thisMatch.amAhnenNum, thisMatch.amDescendantWTNum );
  }
  
  if (TheMatrixesDetails.ancestorMatchList.length > 0) {
      updateTesterAhnentafelsWithSharedAncestorMatches();
  }

  console.log("Following progress of returnHomeAfterDetails - ancestorMatchList");

  
  // SHOW the EDIT menu again
  document.getElementById("bigTopMenuCat1").style.display = "inline-block"

  if (returnHomeAfterDetails == true) {
    console.log("SHOULD returnHomeAfterDetails NOW !");
    toggleMode("toggleMode0");
    // showWarningMessage( "<H4>LOADING data for this GG DNA Matrix ... thank you for your patience ....  </H4>",  "yellow", "blue" );
    showWarningMessage("");
    updateButtonBarIconsAndCounters("toggleMode0");
  } else {
    console.log("Do NOT returnHomeAfterDetails ???", {returnHomeAfterDetails});
  }
} 


function doTesterParentCheck() {
  console.log("DO PARENT TESTER CHECK");
  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
    let thisTester = currentMatrix.details.testerList[i];
    let thisWTNum = thisTester.testerWTNum;
    if (thisTester.testerType == "O") {
      thisWTNum = "T" + thisTester.testerID;
    }
    let thisPeep = thePeopleList[thisWTNum];

    // Q 4 GPC: IS THIS ENOUGH - OR - DO WE HAVE TO CHECK FOR NULL / UNDEFINED EVEN FURTHER UP THE FOOD CHAIN - AT LEAST GRANDPARENTS ??  DESERVES A TEST CASE OR TWO!!!
    // console.log(i, thisTester.testerName, thisPeep.Father, thisPeep.Mother, testerAhnentafels[i][2],testerAhnentafels[i][3]);
    if (testerAhnentafels[i]) {
      if ((testerAhnentafels[i][3] > "" || testerAhnentafels[i][3] > 0) && (thisPeep.Mother == null || thisPeep.Mother == undefined)) {
          thisPeep.Mother = testerAhnentafels[i][3];
        }
        if ((testerAhnentafels[i][2] > "" || testerAhnentafels[i][2] > 0) && (thisPeep.Father == null || thisPeep.Father == undefined)) {
          thisPeep.Father = testerAhnentafels[i][2];
        }
      }
    
  }
}


async function makeWTmemberAccessList() {

  currentMatrix.details["accessList"] = [];
  if (currentMatrix && currentMatrix.details && currentMatrix.details.ownerList){
    for (var i = 0; i < currentMatrix.details.ownerList.length; i++) {
      currentMatrix.details["accessList"].push( currentMatrix.details.ownerList[i]);
    }
  }
  if (currentMatrix && currentMatrix.details && currentMatrix.details.adminList){
    for (var i = 0; i < currentMatrix.details.adminList.length; i++) {
      currentMatrix.details["accessList"].push( currentMatrix.details.adminList[i]);
    }
  }
  if (currentMatrix && currentMatrix.details && currentMatrix.details.contributorList){
    for (var i = 0; i < currentMatrix.details.contributorList.length; i++) {
      currentMatrix.details["accessList"].push( currentMatrix.details.contributorList[i]);
    }
  }
  if (currentMatrix && currentMatrix.details && currentMatrix.details.viewerList){
    for (var i = 0; i < currentMatrix.details.viewerList.length; i++) {
      currentMatrix.details["accessList"].push( currentMatrix.details.viewerList[i]);
    }
  }

  // NOW ... make sure that each of these admin types has a record in thePeoplesList
  for (var i = 0; i < currentMatrix.details.accessList.length; i++) {
    await checkAddToPeopleList( currentMatrix.details.accessList[i].adminWTID);
  }

}

// var currentDNAtestersTestsCrossMatrix = {};
// FOR every M and N (which are unique testerID #s from the database, not the index arrays in the local testerArray) there are two possible entries in the Matrix:
// cellID: M + "x" + N as well as N + "x" + M

// BUT ... we will only store the lower half of what will be a symmetric array
// e.g. 
//  REAL Object : {CellID:"3x7", TestID:2, TestTag:"2", AppTestID:2.0, Type:"auDNA", MatrixID:9, Tester1ID: 3, Tester2ID:7, Amount:"288 cM", Info:"5 segments", Notes:"2C"}
//  PHANTOM Obj : {CellID:"7x3", TestID:2, TestTag:"2", AppTestID:2.0, Type:"auDNA", MatrixID:9, Tester1ID: 7, Tester2ID:3, Amount:"288 cM", Info:"5 segments", Notes:"2C"}} // NOT STORED

// function counterpartID( "3x7") will return "7x3" as a result
// function properCellID( "3x7") will return "3x7" as a result
// function properCellID( "7x3") will also return "3x7" as a result
// function properCellID( "5x5") will return "" as a result - can't have a match with yourself (redundant - all tests SHOULD = 100% match, unless there was some transporter accident with your DNA)

function updateTestsCrossMatrix () {
  // START of by populating a blank Cross Matrix
  currentDNAtestersTestsCrossMatrix = {};

  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
    for (var j = 0; j < currentMatrix.details.testerList.length; j++) {
      let iID = currentMatrix.details.testerList[i].testerID;
      let jID = currentMatrix.details.testerList[j].testerID;

      if (iID == jID) {
        // do nothing - we don't add an entry for the main diagonal in the matrix
      }
      let thisCellID = properCellID(iID + "x" + jID); // we only want the lower half of the symmetric matrix
      let cellPiecesArray = thisCellID.split("x");
      if (currentDNAtestersTestsCrossMatrix[thisCellID]) {
        // already created this object in the matrix, so don't need to go through it again
      } else if (thisCellID == "") {
        // invalid option - no need to do anything here either 
      } else {
        currentDNAtestersTestsCrossMatrix[thisCellID] = {CellID:thisCellID, Tester1ID: cellPiecesArray[0], Tester2ID:cellPiecesArray[1], auTests:{}, mtTests:{},yTests:{}, auDNAnum:0, mtDNAnum:0,yDNAnum:0};
      }
    }
  }

  for (var i = 0; i < currentMatrix.details.DNAmatchList.length; i++) {
      let thisDNAmatch = currentMatrix.details.DNAmatchList[i];
      let thisCellID = thisDNAmatch.dmCellID; // we only want the lower half of the symmetric matrix
      let cellPiecesArray = thisCellID.split("x");
      let thisTestBin = thisDNAmatch.dmType.replace("DNA","Tests");
      let thisTestNum = thisDNAmatch.dmType + "num";
      let thisTestTag = thisDNAmatch.dmTestTag;

      let thisMatchObject = {
        "Amount" : thisDNAmatch.dmAmount, 
        "Info" : thisDNAmatch.dmInfo, 
        "Notes" : thisDNAmatch.dmNotes
      };    

      if (currentDNAtestersTestsCrossMatrix[thisCellID]){
        currentDNAtestersTestsCrossMatrix[thisCellID][ thisTestBin ][ thisTestTag ]  = thisMatchObject ;
        currentDNAtestersTestsCrossMatrix[thisCellID][ thisTestNum ]++;
      }
  }

  console.log({currentDNAtestersTestsCrossMatrix});

}

async function insertNewMatrixIntoDatabase() {
  matrixStatus.loaded  = true;
  matrixStatus.haveEditRights = true;
  matrixStatus.numTesters  = 0;
  matrixStatus.numAncestors = 0;
  matrixStatus.numDNAmatches = 0;
  matrixStatus.numOwners = 0;
  matrixStatus.numAdmins = 0;
  matrixStatus.numOwners = 0;
  matrixStatus.numContributors = 0;
  matrixStatus.numViewers = 0;
  matrixStatus.numWithAccess = 0;

  currentMatrix.name = /*encodeURI*/( document.getElementById("newMatrixFullName").value) ;//.replace(/'/g, "%27"); // "Greg's Matrilineal line following mtDNA back to France";
  currentMatrix.shortName = /*encodeURI*/( document.getElementById("newMatrixShortName").value); //.replace(/'/g, "%27"); //"Greg's mtDNA lineage";
  currentMatrix.isPublic = document.getElementById("newMatrixListingSettingRadioT").checked; // TheMatrixesList.matrixList[i].matrixShortName;; //"Greg's mtDNA lineage";
  currentMatrix.autoJoin = document.getElementById("newMatrixAutoJoinSettingRadioT").checked; //"Greg's mtDNA lineage";
  currentMatrix.description = /*encodeURI*/( document.getElementById("newMatrixDescription").value); //.replace(/'/g, "%27");; //"Greg's mtDNA lineage";
  

  currentMatrix.creatorName = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;

  let privacySettingObjects = document.getElementsByName("privacySettingDefaultLiving");
  currentMatrix.privacyLiving = "";
  currentMatrix.privacyDates = 0;
  currentMatrix.privacyPlaces = 0;

  for (var i = 0; i < privacySettingObjects.length; i++) {
    if (privacySettingObjects[i].checked == true) {
      currentMatrix.privacyLiving = privacySettingObjects[i].value;
      break;
    }
  }

  currentMatrix.matrixFSP = document.getElementById("newMatrixFSP").value;
  currentMatrix.matrixFTDNA = document.getElementById("newMatrixFTDNA").value;
  currentMatrix.matrixOtherLinks = document.getElementById("newMatrixOtherLinks").value;

  currentMatrix.firstTester = document.getElementById("newMatrixFirstTesterT").checked; //"Greg's mtDNA lineage";

  console.log("Using this for inserting: ", {currentMatrix});

  let TheMatrixesList = await retrieveFromSQL("insertNewMatrix",
      ["WTID=" + WikiTree_UserName1,
        "name=" + currentMatrix.name, 
        "shortName=" + currentMatrix.shortName, 
        "creatorName=" + currentMatrix.creatorName, 
        "creatorWTID=" + currentUserWikiTreeProfile.Name, 
        "creatorWTNum=" + currentUserWikiTreeProfile.Id, 
        "isPublic=" + currentMatrix.isPublic, 
        "autoJoin=" + currentMatrix.autoJoin, 
        "settings=living:" + currentMatrix.privacyLiving + "|dates:0|places:0", 
        "firstTester=" + currentMatrix.firstTester, 
        "description=" + currentMatrix.description, 
      ]);

  console.log("AFTER inserting the Matrix - here is the new list:", {TheMatrixesList});
  currentMatrix.matrixID = TheMatrixesList.matrixList[TheMatrixesList.numMatrixes - 1].matrixID;


  let theFSP =  document.getElementById("newMatrixFSP").value; 
  let theFTDNA  = document.getElementById("newMatrixFTDNA").value; 
  let theOtherLinks  = document.getElementById("newMatrixOtherLinks").value; 

  if (theFSP > "") {
    currentMatrix.FSP = theFSP;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=" + currentMatrix.matrixID, "type=FSP", "value=" + theFSP]);
  }
  if (theFTDNA > "") {
    currentMatrix.FTDNA = theFTDNA;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=" + currentMatrix.matrixID, "type=FTDNA", "value=" + theFTDNA]);
  }
  if (theOtherLinks > "") {
    currentMatrix.OtherLinks = theOtherLinks;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=" + currentMatrix.matrixID, "type=OtherLinks", "value=" + theOtherLinks]);
  }

  currentMatrix.name = /*decodeURI*/(currentMatrix.name);
  currentMatrix.shortName = /*decodeURI*/(currentMatrix.shortName);
  currentMatrix.description = /*decodeURI*/(currentMatrix.description);
  

  toggleMode("toggleMode0");
}

async function updateMatrixInDatabase() {
 
  currentMatrix.name = /*encodeURI*/( document.getElementById("newMatrixFullName").value) ;//.replace(/'/g, "%27"); // "Greg's Matrilineal line following mtDNA back to France";
  currentMatrix.shortName = /*encodeURI*/( document.getElementById("newMatrixShortName").value); //.replace(/'/g, "%27"); //"Greg's mtDNA lineage";
  currentMatrix.isPublic = document.getElementById("newMatrixListingSettingRadioT").checked; // TheMatrixesList.matrixList[i].matrixShortName;; //"Greg's mtDNA lineage";
  currentMatrix.autoJoin = document.getElementById("newMatrixAutoJoinSettingRadioT").checked; //"Greg's mtDNA lineage";
  currentMatrix.description = /*encodeURI*/( document.getElementById("newMatrixDescription").value); //.replace(/'/g, "%27");; //"Greg's mtDNA lineage";
  

  currentMatrix.isPublicDesc = (currentMatrix.isPublic == 1 ? "Public":"Private"); //"Greg's mtDNA lineage";
  currentMatrix.autoJoinDesc = (currentMatrix.autoJoin == 1 ? "Auto-Join":"By Request"); //"Greg's mtDNA lineage";


  // currentMatrix.creatorName = currentUserWikiTreeProfile.RealName + " " + currentUserWikiTreeProfile.LastNameAtBirth;

  let privacySettingObjects = document.getElementsByName("privacySettingDefaultLiving");
  currentMatrix.privacyLiving = "";
  currentMatrix.privacyDates = 0;
  currentMatrix.privacyPlaces = 0;

  for (var i = 0; i < privacySettingObjects.length; i++) {
    if (privacySettingObjects[i].checked == true) {
      currentMatrix.privacyLiving = privacySettingObjects[i].value;
      currentMatrix.settings.living = privacySettingObjects[i].value;
      break;
    }
  }

  currentMatrix.matrixFSP = document.getElementById("newMatrixFSP").value;
  currentMatrix.matrixFTDNA = document.getElementById("newMatrixFTDNA").value;
  currentMatrix.matrixOtherLinks = document.getElementById("newMatrixOtherLinks").value.replace(/\n/g, " "); 

  // currentMatrix.firstTester = document.getElementById("newMatrixFirstTesterT").checked; //"Greg's mtDNA lineage";

  console.log("Using this for updating: ", {currentMatrix});

  let TheMatrixesList = await retrieveFromSQL("updateExistingMatrix",
      ["ID=" + currentMatrix.matrixID,
        "name=" + currentMatrix.name, 
        "shortName=" + currentMatrix.shortName, 
        "isPublic=" + currentMatrix.isPublic, 
        "autoJoin=" + currentMatrix.autoJoin, 
        "settings=living:" + currentMatrix.privacyLiving + "|dates:0|places:0",         
        "description=" + currentMatrix.description, 
      ]);

  console.log("AFTER inserting the Matrix - here is the new list:", {TheMatrixesList});
  // currentMatrix.matrixID = TheMatrixesList.matrixList[TheMatrixesList.numMatrixes - 1].matrixID;


  let theFSP =  document.getElementById("newMatrixFSP").value; 
  let theFTDNA  = document.getElementById("newMatrixFTDNA").value; 
  let theOtherLinks  = document.getElementById("newMatrixOtherLinks").value.replace(/\n/g, " "); 

  if (theFSP > "") {
    currentMatrix.FSP = theFSP;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=" + currentMatrix.matrixID, "type=FSP", "value=" + theFSP]);
  }
  if (theFTDNA > "") {
    currentMatrix.FTDNA = theFTDNA;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=" + currentMatrix.matrixID, "type=FTDNA", "value=" + theFTDNA]);
  }
  if (theOtherLinks > "") {
    currentMatrix.OtherLinks = theOtherLinks;
    await retrieveFromSQL("insertNewLinkInMatrix", ["ID=\"" + currentMatrix.matrixID + "\"", "type=OtherLinks", "value=" + theOtherLinks]);
  }

  // currentMatrix.name = /*decodeURI*/(currentMatrix.name);
  // currentMatrix.shortName = /*decodeURI*/(currentMatrix.shortName);
  // currentMatrix.description = /*decodeURI*/(currentMatrix.description);
  

  toggleMode("toggleMode0");
}

function createNewMatrix() {
  closeMatrix();
  console.log("createNewMatrix");
  matrixStatus.loaded  = true;
  matrixStatus.haveEditRights = true;
  matrixStatus.numTesters  = 0;
  matrixStatus.numAncestors = 0;
  matrixStatus.numDNAmatches = 0;

  // currentMatrix.name = document.getElementById("newMatrixFullName").value; // "Greg's Matrilineal line following mtDNA back to France";
  // currentMatrix.shortName = document.getElementById("newMatrixShortName").value; //"Greg's mtDNA lineage";

  let contentHTML = "<TR><TD>Create a new Genetic Genealogy DNA Matrix ... <BR/><H1 align=center>Enter information for new Genetic Genealogy DNA Matrix</H1>" + 
        "</TD></TR>" +
        "<TR><TD>" +
            
       "<H4>GG DNA MATRIX NAME & DESCRIPTION</H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
            "<TR><TH style='padding:10px;'> Full Name of DNA Matrix:</TH><TD> <input id=newMatrixFullName style='padding:5px;' type=text size=50>   "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Short Name of DNA Matrix:<BR><I>(for use in button bar.  30 characters max)</I></TH><TD> <input  id=newMatrixShortName style='padding:5px;' type=text size=30>   "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Description of DNA Matrix:<BR><I>(optional, but recommended)</I></TH><TD> <textarea id=newMatrixDescription rows=3 cols=50></textarea>   "  +"</TD></TR>" + 
          "</TABLE><BR/><BR/>" +
        "</TD></TR>" +
        "<TR><TD>" +
       "<BR/><BR/><H4>GG DNA MATRIX SETTINGS</H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
            "<TR><TH style='padding:10px;'> Matrix Listing is Public:</TH><TD> <input type=radio name=newMatrixListingSetting id=newMatrixListingSettingRadioT value=true> Yes <input type=radio name=newMatrixListingSetting id=newMatrixListingSettingRadioF value=false> No  "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Allow WikiTree Members to<BR>join as Viewers:</TH><TD> <input type=radio name=newMatrixAutoJoinSetting id=newMatrixAutoJoinSettingRadioT value=true> Yes <input type=radio name=newMatrixAutoJoinSetting id=newMatrixAutoJoinSettingRadioF value=false> No  "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Default Privacy setting:</TH><TD>  " +
                "<input type=radio id=newMatrixPrivacyRadio2 name=privacySettingDefaultLiving value='FN'  onclick='updatePrivacySetting(1, true);' >Living people: First Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio3 name=privacySettingDefaultLiving value='LN'  onclick='updatePrivacySetting(2, true);' >Living people: Last Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio4 name=privacySettingDefaultLiving value='ABC'  onclick='updatePrivacySetting(3, true);' >Living people: Initials only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio5 name=privacySettingDefaultLiving value='Living'  onclick='updatePrivacySetting(4, true);' >Living people: 'Living'  "  
            +"</TD></TR>" + 
                
          "</TABLE>" +
        "</TD></TR>" +
        "<TR><TD>" +


       "<BR/><BR/><H4>ADD LINKS <I>(Optional)</I></H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
           "<TR><TH style='padding:10px;'> WikiTree Free Space Page:</TH><TD> <input id=newMatrixFSP style='padding:5px;' type=text size=50>   "  +"</TD></TR>" + 
           "<TR><TH style='padding:10px;'> Family Tree DNA Project:</TH><TD> <input id=newMatrixFTDNA style='padding:5px;' type=text size=50>   "  +"</TD></TR>" + 
           "<TR><TH style='padding:10px;'> Other Links:<BR><I>(One per line)</I></TH><TD> <textarea id=newMatrixOtherLinks rows=3 cols=50></textarea>   "  +"</TD></TR>" + 
                
          "</TABLE>" +
        "</TD></TR>" +
        "<TR><TD>" +

      "<BR/><BR/><H4>FIRST DNA TESTER</H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
            "<TR><TH style='padding:10px;'> Are YOU the first DNA Tester to add to this GG DNA Matrix ? </TH><TD style='padding:10px;'> <input type=radio id=newMatrixFirstTesterT value=true> Yes <input type=radio id=newMatrixFirstTesterF value=false> No  "  +"</TD></TR>" + 
            
                
          "</TABLE>" +
        "</TD></TR>" +
        "<TR><TD>" +


       // "<BR/><DIV align=center><BR/><button class=small onclick='closeMatrix();'>Close this GG DNA Matrix file</button></DIV>" +
       "<BR><BR>Save these settings and start working on your brand new GG DNA Matrix ... <BR/><button onclick='insertNewMatrixIntoDatabase();'>CREATE New GG DNA Matrix Now!</button><BR/><BR/>" +
        "</TD></TR>"
       ;

  document.getElementById("theBlobTable").innerHTML = contentHTML
  // toggleMode("toggleMode0");
}


async function redoLog() {  
  console.log("redoLog");
  let isChecked = document.getElementById("showLoginsInLog").checked;

  let contentHTML = "<TR><TD colspan=4><H2 align=center>Activity Log for: <B>"+ currentMatrix.shortName+"</B></H2></TD></TR>";
  contentHTML += "<TR><TD colspan=4 align=center><label><input onclick='redoLog();' type=checkbox name=showLoginsInLog id=showLoginsInLog value=Y " + (isChecked ? "checked":"") + "> show loadMatrix activity with log</label></TD></TR>";
  contentHTML += "<TR><TH>Date / Time</TH><TH>Person</TH><TH>Activity</TH><TH>Details</TH></TR>";

  for (var i = 0; i < theLog.numEntries; i++) {
      let thisEntry = theLog.logEntries[i];
      if (thisEntry.logChangeType != "loadMatrix" || (thisEntry.logChangeType == "loadMatrix" && isChecked) ){
        contentHTML += "<TR><TD style='border:solid green; padding:3px;'>"+thisEntry.logTime.substring(0,16)+"</TD><TD style='border:solid green; padding:3px;'>"+ getFullName(thisEntry.logAdminID)+"</TD><TD style='border:solid green; padding:3px;'>"+thisEntry.logChangeType+"</TD><TD style='border:solid green; padding:3px;'>"+thisEntry.logDetails.replace(/`/g,"<BR>") +"</TD></TR>";
      }
  }

  let currentDate = new Date();
  let currentUTCtime = currentDate.getUTCFullYear() + "-" + ("0" + (1 + currentDate.getUTCMonth())).substr(-2) + "-" + ("0" + (currentDate.getUTCDate() ) ).substr(-2) + " " + ("0" + currentDate.getUTCHours()).substr(-2) + "-" + ("0" + currentDate.getUTCMinutes()).substr(-2) ;
  contentHTML += "<TR><TD colspan=4 align=center><BR><BR>NOTE: All time is recorded in UTC time.<BR>Current UTC time is "+ currentUTCtime  + "<BR><BR>Local time is " + currentDate +"</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = contentHTML;
}

async function viewLog() {  
  console.log("viewLog");

  let contentHTML = "<TR><TD colspan=4><H2 align=center>Activity Log for: <B>"+ currentMatrix.shortName+"</B></H2></TD></TR>";
  contentHTML += "<TR><TD colspan=4 align=center><label><input onclick='redoLog();' type=checkbox name=showLoginsInLog id=showLoginsInLog value=Y checked> show loadMatrix activity with log</label></TD></TR>";
  contentHTML += "<TR><TH>Date / Time</TH><TH>Person</TH><TH>Activity</TH><TH>Details</TH></TR>";

  theLog = await retrieveFromSQL("viewLog", ["mID=" + currentMatrix.matrixID ]);

  for (var i = 0; i < theLog.numEntries; i++) {
      let thisEntry = theLog.logEntries[i];
      contentHTML += "<TR><TD style='border:solid green; padding:3px;'>"+thisEntry.logTime.substring(0,16)+"</TD><TD style='border:solid green; padding:3px;'>"+ getFullName(thisEntry.logAdminID)+"</TD><TD style='border:solid green; padding:3px;'>"+thisEntry.logChangeType+"</TD><TD style='border:solid green; padding:3px;'>"+thisEntry.logDetails.replace(/`/g,"<BR>") +"</TD></TR>";
    
  }

  let currentDate = new Date();
  let currentUTCtime = currentDate.getUTCFullYear() + "-" + ("0" + (1 + currentDate.getUTCMonth())).substr(-2) + "-" + ("0" + (currentDate.getUTCDate() ) ).substr(-2) + " " + ("0" + currentDate.getUTCHours()).substr(-2) + "-" + ("0" + currentDate.getUTCMinutes()).substr(-2) ;
  contentHTML += "<TR><TD colspan=4 align=center><BR><BR>NOTE: All time is recorded in UTC time.<BR>Current UTC time is "+ currentUTCtime  + "<BR><BR>Local time is " + currentDate +"</TD></TR>";


  document.getElementById("theBlobTable").innerHTML = contentHTML;

}

function updateMatrixSettings() {  
  console.log("updateMatrixSettings");
 

  // currentMatrix.name = document.getElementById("newMatrixFullName").value; // "Greg's Matrilineal line following mtDNA back to France";
  // currentMatrix.shortName = document.getElementById("newMatrixShortName").value; //"Greg's mtDNA lineage";

  let contentHTML = "<TR><TD><H1 align=center>Update information for Genetic Genealogy DNA Matrix: <B>"+ currentMatrix.shortName+"</B></H1>" + 
        "</TD></TR>" +
        "<TR><TD>" +
            
       "<H4>GG DNA MATRIX NAME & DESCRIPTION</H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
            "<TR><TH style='padding:10px;'> Full Name of DNA Matrix:</TH><TD> <input id=newMatrixFullName style='padding:5px;' type=text size=50 value=\""+currentMatrix.name+"\">   "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Short Name of DNA Matrix:<BR><I>(for use in button bar.  30 characters max)</I></TH><TD> <input  id=newMatrixShortName style='padding:5px;' type=text size=30 value=\""+currentMatrix.shortName+"\">   "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Description of DNA Matrix:<BR><I>(optional, but recommended)</I></TH><TD> <textarea id=newMatrixDescription rows=3 cols=50>"+currentMatrix.description+"</textarea>   "  +"</TD></TR>" + 
          "</TABLE><BR/><BR/>" +
        "</TD></TR>" +
        "<TR><TD>" +
       "<BR/><BR/><H4>GG DNA MATRIX SETTINGS</H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
            "<TR><TH style='padding:10px;'> Matrix Listing is Public:</TH><TD> <input type=radio name=newMatrixListingSetting id=newMatrixListingSettingRadioT value=true "+ (currentMatrix.isPublic == 1 ? "checked":"") +"> Yes <input type=radio name=newMatrixListingSetting id=newMatrixListingSettingRadioF value=false "+ (currentMatrix.isPublic != 1 ? "checked":"") +"> No  "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Allow WikiTree Members to<BR>join as Viewers:</TH><TD> <input type=radio name=newMatrixAutoJoinSetting id=newMatrixAutoJoinSettingRadioT value=true "+ (currentMatrix.autoJoin == 1 ? "checked":"") +"> Yes <input type=radio name=newMatrixAutoJoinSetting id=newMatrixAutoJoinSettingRadioF value=false "+ (currentMatrix.autoJoin != 1 ? "checked":"") +"> No  "  +"</TD></TR>" + 
            "<TR><TH style='padding:10px;'> Default Privacy setting:</TH><TD>  " +
                "<input type=radio id=newMatrixPrivacyRadio2 name=privacySettingDefaultLiving value='FN'  onclick='updatePrivacySetting(1, true);' "+ (currentMatrix.settings.living == "FN" ? "checked":"") +">Living people: First Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio3 name=privacySettingDefaultLiving value='LN'  onclick='updatePrivacySetting(2, true);' "+ (currentMatrix.settings.living == "LN" ? "checked":"") +">Living people: Last Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio4 name=privacySettingDefaultLiving value='ABC'  onclick='updatePrivacySetting(3, true);' "+ (currentMatrix.settings.living == "ABC" ? "checked":"") +">Living people: Initials only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio5 name=privacySettingDefaultLiving value='Living'  onclick='updatePrivacySetting(4, true);' "+ (currentMatrix.settings.living == "Living" ? "checked":"") +">Living people: 'Living'  "  
            +"</TD></TR>" + 
                
          "</TABLE>" +
        "</TD></TR>" +
        "<TR><TD>" +


       "<BR/><BR/><H4>ADD LINKS <I>(Optional)</I></H4><BR>" + 
          "<TABLE border=1 align=left width=auto>" + 
           "<TR><TH style='padding:10px;'> WikiTree Free Space Page:</TH><TD> <input id=newMatrixFSP style='padding:5px;' type=text size=50 value=\""+ currentMatrix.matrixFSP +"\">   "  +"</TD></TR>" + 
           "<TR><TH style='padding:10px;'> Family Tree DNA Project:</TH><TD> <input id=newMatrixFTDNA style='padding:5px;' type=text size=50 value=\""+ currentMatrix.matrixFTDNA +"\">   "  +"</TD></TR>" + 
           "<TR><TH style='padding:10px;'> Other Links:<BR><I>(One per line)</I></TH><TD> <textarea id=newMatrixOtherLinks rows=3 cols=50>"+ currentMatrix.matrixOtherLinks +"</textarea>   "  +"</TD></TR>" + 
                
          "</TABLE>" +
        "</TD></TR>" +
            
                
          "</TABLE>" +
        "</TD></TR>" +
        "<TR><TD>" +


       // "<BR/><DIV align=center><BR/><button class=small onclick='closeMatrix();'>Close this GG DNA Matrix file</button></DIV>" +
       "<BR><BR>Save these settings  ... <BR/><button onclick='updateMatrixInDatabase();'>UPDATE  <B style=color:orange>"+ currentMatrix.shortName+"</B> matrix settings Now!</button><BR/><BR/>" +
        "</TD></TR>"
       ;

  document.getElementById("theBlobTable").innerHTML = contentHTML
  // toggleMode("toggleMode0");
}

function closeMatrix() {
  console.log("closeNewMatrix");
  document.getElementById("bigTopMenuCat1").style.display = "none";
  matrixStatus.loaded  = false;
  matrixStatus.haveEditRights = true;
  matrixStatus.numTesters  = 0;
  matrixStatus.numAncestors = 0;
  matrixStatus.numDNAmatches = 0;

  currentMatrix.name = "";
  currentMatrix.shortName = "";

  toggleMode("toggleMode0");
  updateButtonBarIconsAndCounters("toggleMode0");
}

function returnHome() {
  // console.log("returnHome");
  toggleMode("toggleMode0");
}

function removeAdminUser(adminWTNum = -1) {
  let adminName = ""; 
  if (adminWTNum > -1) {
    adminName = thePeopleList[adminWTNum].RealName + " " + thePeopleList[adminWTNum].LastNameAtBirth;
  } else {
    
      showWarningMessage("You need to choose a <B>User with Admin Access to REMOVE</B>.");
      return;
    
  }

  let thisRole = "";

  for (var i = 0; i < currentMatrix.details.accessList.length; i++) {
    if (currentMatrix.details.accessList[i].adminWTNum == adminWTNum) {
        thisRole = currentMatrix.details.accessList[i].adminRole;
    }
  }

  if (thisRole == "owner") {
    showWarningMessage("You CANNOT remove an OWNER's Access");
    // returnHome();
    return;
  }



   let contentHTML = "<H2>Are you SURE you want to Remove Access to this GG DNA Matrix from this WikiTree Member ?</H2>" +       

        "<H4><B>ARE YOU SURE you want to remove access from "+ adminName.toUpperCase() +" ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove access from "+ adminName + " to this Genetic Genealogy DNA Matrix</LI><LI>There will be one less WikiTree Member with " + thisRole.toUpperCase() + " access</LI><LI><I>(Consider changing access instead of removing it completely, if appropriate)</I></LI></UL></P>"   +
        "<P align=center><button onclick='removeAdminUserNow(" + adminWTNum + ");'>YES - Please Remove access from WikiTree Member - "+ adminName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function removeAdminUserNow(adminWTNum) {
  showWarningMessage("");
   let adminName = ""; 
    
      adminName = thePeopleList[adminWTNum].RealName + " " + thePeopleList[adminWTNum].LastNameAtBirth;
    


   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Remove Access to this GG DNA Matrix from this WikiTree Member ?</H2>" +       
      "<H4><B>ARE YOU REALLY SURE you want to remove the access of "+ adminName.toUpperCase() +" ?</B></H4>" +
        "<BR/><BR/><BR/><P align=center><button onclick='removeAdminUserRightNow("+adminWTNum + ");'>YES - I'm DEFINITELY Sure - Please Remove the access from WikiTree Member - "+ adminName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function removeAdminUserRightNow(adminWTNum) {
  // matrixStatus.numTesters--;
  // returnHome() ;
  showWarningMessage("Access removed from this GG DNA Matrix.", 'darkgreen', 'white');
  
  

  await retrieveFromSQL("removeAdmin", ["ID=" + currentMatrix.matrixID, "WTNum=" + adminWTNum ]);
  getMatrixDetailsAndUpdate( currentMatrix.matrixID );
}


  
function extractFromBioString(fullBio = "",field="") {
  if (fullBio == "" || field == "") {
    return "";
  }
  let whereField = fullBio.indexOf(field + ":");
  if (whereField == -1) {
    return "";
  }
  fullBio += "|"; // make sure there's a pipe even at the end of the string
  let whereValueBegins = whereField + field.length + 1;
  let wherePipe = fullBio.indexOf("|", whereValueBegins);

  let value = fullBio.substring(whereValueBegins, wherePipe);

  return value;
} 


function editAdmin( adminNum) {
  console.log("editAdmin", {adminNum});

  let accessRec = "";
  for (var i = 0; i < currentMatrix.details.accessList.length; i++) {
    if (currentMatrix.details.accessList[i].adminWTNum == adminNum) {
        accessRec = currentMatrix.details.accessList[i];
        break;
    }
  }

  if (accessRec == "") {
    return;
  }
  console.log({accessRec});
  let accessPeep = thePeopleList[adminNum];
  console.log({accessPeep});

  
  let viewSetting = extractFromBioString(accessRec.adminSettings, "view");
  let datesSetting = extractFromBioString(accessRec.adminSettings, "dates");
  let placesSetting = extractFromBioString(accessRec.adminSettings, "places");

   // let contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose an existing Shared Ancestor to EDIT</H2></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><SELECT><option value=''>Click here to choose Shared Ancestor to Edit ...... <option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo </SELECT></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><button onclick='removeDNAAncestorNow();'>Edit Shared Ancestor</button></TH></TR>" + 
        // "</TABLE>";
  contentHTML = "<table border=0 align=center><TR><TD colspan=2 align=right>"+ "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>" +"</TD></TR><TR><TH colspan=2 align=center><H2 id=AddSharedAncestorTableTopH2>Edit Access Information for WikiTree Member</H2></TH></TR>" ;

  
  contentHTML +=  "<TR class=WikiTreeMemberRow><TH>WikiTree ID:</TH><TD>"+ "<B>" + accessPeep.RealName  + " " + accessPeep.LastNameAtBirth + "</B><BR/>" 
  + "<A target=_blank href=\"https://www.wikitree.com/wiki/"+ accessRec.adminWTID + "\">" + accessRec.adminWTID + "</TD></TR>" ; //+
  // + "<input type=hidden id=accessPeepWTNum name=accessPeepWTNum value="+ accessRec.adminWTNum + ">" ;
  

  let selectorHTML = "<SELECT id=roleSELECT>"+
  "<OPTION value=owner "+ (accessRec.adminRole == "owner" ? "selected":"") + " >owner</OPTION>" +
  "<OPTION value=admin "+ (accessRec.adminRole == "admin" ? "selected":"") + " >admin</OPTION>" +
  "<OPTION value=contributor "+ (accessRec.adminRole == "contributor" ? "selected":"") + " >contributor</OPTION>" +
  "<OPTION value=viewer "+ (accessRec.adminRole == "viewer" ? "selected":"") + " >viewer</OPTION>" +
  "</SELECT>";
  
  let accessHTML = "<input type=radio name=viewRadios id=viewRadioAll value=all  "+ (viewSetting == "all" ? "checked":"") +">View All<br><br>" +
    "<input type=radio name=viewRadios id=viewRadioFN value=FN  "+ (viewSetting == "FN" ? "checked":"") +">View First Names only<br>" +
    "<input type=radio name=viewRadios id=viewRadioLN value=LN  "+ (viewSetting == "LN" ? "checked":"") +">View Last Names only<br>" +
    "<input type=radio name=viewRadios id=viewRadioABC value=ABC  "+ (viewSetting == "ABC" ? "checked":"") +">View Initials<br>" +
    "<input type=radio name=viewRadios id=viewRadioLiving value=Living  "+ (viewSetting == "Living" ? "checked":"") +">View 'Living'<br><br>" +
    "<input type=checkbox name=showCheckBoxes id=showCheckDates "+ (datesSetting == "show" || datesSetting =="" ? "checked":"") +">Show Dates for Living people<br>" +
    "<input type=checkbox name=showCheckBoxes id=showCheckPlaces "+ (placesSetting == "show" || placesSetting =="" ? "checked":"") +">Show Places for Living people<br>" ;
    

  contentHTML +=  "<TR  id=selectRoleRow style='display:revert;' class=NOTonWTreeRow><TH>Role:</TH><TD>" + selectorHTML + "</TD></TR>";

    contentHTML +=  "<TR  style='display:revert; border:dotted blue;' class=NOTonWTreeRow><TH>Access:</TH><TD>" + accessHTML + "</TD></TR>";
	  

  contentHTML +=  
       "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
       "<TR id=addAncestorTR><TH colspan=2 align=center><button onclick='updateMemberAccess("+adminNum+");'>Update WikiTreeMember  Access</button></TH></TR>" +
       "<TR  style='display:revert;' id=AddSharedAncestorUpdateInfoTR><TH  id=AddSharedAncestorUpdateInfoTH colspan=2 align=center></TH></TR>" ;

  contentHTML +=       
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;</TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListUsers(\"access\");'>View All WikiTree Members with Access</button></TH></TR>" +
        "</TABLE>";

    document.getElementById("theBlobTable").innerHTML = contentHTML;
    document.getElementById("ggDNAmatrixExplainerH1").innerText = "Update WikiTreeMember  Access";
}


function updateBioString(fullBio = "",field="", newValue="") {
  let newBio = fullBio;
  if (fullBio == "" || field == "") {
    return fullBio;
  }
  let whereField = fullBio.indexOf(field + ":");
  if (whereField == -1) {
    return fullBio;
  }
  fullBio += "|"; // make sure there's a pipe even at the end of the string
  let whereValueBegins = whereField + field.length + 1;
  let wherePipe = fullBio.indexOf("|", whereValueBegins);

  let value = fullBio.substring(whereValueBegins, wherePipe);

  newBio = fullBio.substring(0,whereValueBegins) + newValue + newBio.substring(wherePipe);

  return newBio;
} 


function addDNAmatch() {
  // matrixStatus.numDNAmatches++;
  // updateButtonBarIconsAndCounters("toggleMode9") ;
}


function updateButtonBarIconsAndCounters(thisMode) {
  // var matrixStatus = {loaded:false,numTesters:0,numAncestors:0,numDNAmatches:0, haveEditRights:true};
  let toggleActive = { 
      0 :     true, // home btn
      // TESTER icons
      1 : matrixStatus.loaded && matrixStatus.haveEditRights && currentMatrix.adminRole != "viewer"  , // + Tester
      2 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numTesters > 0 && currentMatrix.adminRole != "viewer" && currentMatrix.adminRole != "contributor"  , // - Tester
      3 : matrixStatus.loaded && matrixStatus.numTesters > 0 , // Tester Full Pedigree
      4 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0 , // Tester Shared Ancestors
      
      // ANCESTOR icons
      5 : matrixStatus.loaded && matrixStatus.haveEditRights && currentMatrix.adminRole != "viewer"  , // + Ancestor
      6 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numAncestors > 0  && currentMatrix.adminRole != "viewer" && currentMatrix.adminRole != "contributor" , // - Ancestor
      7 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0, // All Paths
      8 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0, // One Ancestor to All Descendants
      
      // DNA icons
      9 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numTesters > 1  && currentMatrix.adminRole != "viewer" , // Edit DNA Matches
      10 : matrixStatus.loaded && matrixStatus.numTesters > 1  && matrixStatus.numAncestors > 0 && matrixStatus.numDNAmatches > 0, // View All DNA Matches
      
      
    };

  if (matrixStatus.loaded == 0) {
    if (document.getElementById("LeftmostDashboard")) document.getElementById("LeftmostDashboard").innerHTML = "<I>no matrix loaded</I>";
    // HIDE the EDIT menu
    document.getElementById("bigTopMenuCat1").style.display = "none";
  } else {
    if (document.getElementById("LeftmostDashboard")) document.getElementById("LeftmostDashboard").innerHTML = "<B>" + "<A class=blueColor onclick=toggleMode('toggleMode0');>" + currentMatrix.shortName  + "</A>" + "</B>";
  }

  if (matrixStatus.numTesters == 0) {
    if (document.getElementById("TesterDashboard")) document.getElementById("TesterDashboard").innerHTML = "<I>0 testers</I>";
  } else {
    if (document.getElementById("TesterDashboard")) document.getElementById("TesterDashboard").innerHTML ="<A class=blueColor onclick=showListTesters()>" + matrixStatus.numTesters + " tester" + (matrixStatus.numTesters == 1?"":"s") + "</A>";
  }
  
  if (matrixStatus.numAncestors == 0) {
    if(document.getElementById("AncestorDashboard")) document.getElementById("AncestorDashboard").innerHTML = "<I>0 ancestors</I>";
  } else {
    if(document.getElementById("AncestorDashboard")) document.getElementById("AncestorDashboard").innerHTML = "<A class=blueColor onclick=showListAncestors()>" + matrixStatus.numAncestors + " ancestor" + (matrixStatus.numAncestors == 1?"":"s") + "</A>";
  }
  
  if (matrixStatus.numDNAmatches == 0) {
    if (document.getElementById("DNADashboard")) document.getElementById("DNADashboard").innerHTML = "<I>0 DNA matches</I>";
  } else {
    if (document.getElementById("DNADashboard")) document.getElementById("DNADashboard").innerHTML = "<A class=blueColor onclick=showListMatches()>" + matrixStatus.numDNAmatches + " DNA match" + (matrixStatus.numDNAmatches == 1?"":"es") + "</A>";
  }
  
  console.log({toggleActive});

  for (var i = 0; i <= 10; i++) {
    let thisID = "toggleMode" + i;
    let thisRadio = document.getElementById(thisID);
    let thisImage = document.getElementById(thisID + "Img");

    if (thisID == thisMode ) {
      if (thisImage.src.indexOf("True") == -1) {
        thisImage.src = thisImage.src.replace(".png","True.png")
      }
    } else {
      if (thisImage.src.indexOf("True") > 0) {
        thisImage.src = thisImage.src.replace("True.png",".png")
      }
      let opacityFactor = "";
      if (toggleActive[i] == false) {
        opacityFactor = "opacity:0.15;";
        thisImage.setAttribute("style",  opacityFactor);
      } else {
        opacityFactor = "opacity:1.0;";
        thisImage.setAttribute("style",  opacityFactor);
      }
    }
  }

}

async function fillInSpanNameFor(spanStarter, WTID, parentWTID = "") {
  let personObj = thePeopleList[WTID];
  if (!personObj) {
    let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
    personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];
    console.log({personObj});
    thePeopleList[personObj.Id] = personObj;
  }

  let thisSpan = document.getElementById(spanStarter + WTID) ;
  if (thisSpan) {
    thisSpan.innerText = personObj.RealName + " " + personObj.LastNameAtBirth;
  }

  if (parentWTID > "") {
    if (document.getElementById("showRelatedWikiTreeTestersDIV") && document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML > "") {
      if (thePeopleList[parentWTID]) {
        thePeopleList[parentWTID]['RelatedWikiTreersHTML'] = document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML;
      }
    }
  }
}

async function checkAddToPeopleList( WTID) {
  let personObj = thePeopleList[WTID];
  if (!personObj) {
    let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
    personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];
    console.log({personObj});
    thePeopleList[personObj.Id] = personObj;
  }

  console.log("checkAddToPeopleList", {WTID}, thePeopleList[personObj.Id]);
}



async function getDNAtestsArrayObject(WTID, includeSelf = false) {
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getConnectedDNATestsByProfile",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNAnum" : 0, "mtDNAnum":0, "yDNAnum":0, "auDNATesters":{}, "mtDNATesters":{}, "yDNATesters":{}, "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      


  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);

      // DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";
      if (!DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name]) {
        DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "num"]++;
        DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name] = {dna_type:responseTests[0].dnaTests[i].dna_type, Name:responseTests[0].dnaTests[i].taker.Name, Id:responseTests[0].dnaTests[i].taker.Id, haplo:responseTests[0].dnaTests[i].haplo, haplom:responseTests[0].dnaTests[i].haplom, gedmatch:responseTests[0].dnaTests[i].gedmatch, mitoydna:responseTests[0].dnaTests[i].mitoydna};
      } else {

        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].gedmatch == "" && responseTests[0].dnaTests[i].gedmatch > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].gedmatch = responseTests[0].dnaTests[i].gedmatch;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplo == "" && responseTests[0].dnaTests[i].haplo > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplo = responseTests[0].dnaTests[i].haplo;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplom == "" && responseTests[0].dnaTests[i].haplom > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplom = responseTests[0].dnaTests[i].haplom;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].mitoydna == "" && responseTests[0].dnaTests[i].mitoydna > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].mitoydna = responseTests[0].dnaTests[i].mitoydna;
        }
      }

      // DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].taker.dna_name + "</LI>";

      // if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
      //   GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      // } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
      //   mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      // } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
      //   mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      // }

      // if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
      //   HaploMT = responseTests[0].dnaTests[i].haplom;
      // } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
      //   HaploY = responseTests[0].dnaTests[i].haplo;
      // }
    }
  }

  let relationshipFinderStarter = "https://www.wikitree.com/index.php?title=Special:Relationship&action=calculate&person1Name="+personObj.Name+"&person2Name=";
  let iconIMG = `<img style="height:12px; cursor:pointer;" src="https://www.wikitree.com/images/icons/icon-connect.svg">`;
  if (DNAtestsArrayObject.auDNAnum == 0) {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList += "<UL style='justify-items:left;'>" ;
    for ( var obj in DNAtestsArrayObject.auDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.auDNATesters[obj] , DNAtestsArrayObject.auDNATesters[obj].Id,{WTID} , (DNAtestsArrayObject.auDNATesters[obj].Id == WTID), {includeSelf} ); 
      if (DNAtestsArrayObject.auDNATesters[obj].Id == WTID && includeSelf == false) {
        // let's skip this one
        DNAtestsArrayObject.auDNAnum--;
      } else {
        let relationshipFinderLink = "<A target=_blank href=" + relationshipFinderStarter + DNAtestsArrayObject.auDNATesters[obj].Name + ">" + iconIMG + "</A>";
        let addTesterButton = " &nbsp; " + addSpecialButton( "add", "addTesterFromPersonPopupList",  DNAtestsArrayObject.auDNATesters[obj].Id );
        if (currentMatrix.testerCrossReference[ DNAtestsArrayObject.auDNATesters[obj].Id]) {
          // this person is a TESTER  - let's use an INFO button for him instead ...
          addTesterButton = " &nbsp; " + addSpecialButton( "info", "showPersonPopup",  DNAtestsArrayObject.auDNATesters[obj].Id );
        }
        DNAtestsArrayObject.auDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.auDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterAU_" + DNAtestsArrayObject.auDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.auDNATesters[obj].Name + 
        " " + relationshipFinderLink + 
        (DNAtestsArrayObject.auDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + "</A>": "") + 
        (DNAtestsArrayObject.auDNATesters[obj].haplom > "" ? ", <I>(mt haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplom + ")</I>": "") + 
        (DNAtestsArrayObject.auDNATesters[obj].haplo > "" ? ", <I>(Y haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplo + ")</I>": "") + 
        " "  + addTesterButton + 
          "</LI>";

        fillInSpanNameFor("SharedAncestorTesterAU_", DNAtestsArrayObject.auDNATesters[obj].Name, WTID);      
      }
    }

    DNAtestsArrayObject.auDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.mtDNAnum == 0) {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList += "<UL style='justify-items:left;'>" ;
    for ( var obj in DNAtestsArrayObject.mtDNATesters) { 
      // console.log ("auDNA: ", DNAtestsArrayObject.mtDNATesters[obj] ); 
        
      if (DNAtestsArrayObject.mtDNATesters[obj].Id == WTID && includeSelf == false) {
        // let's skip this one
        DNAtestsArrayObject.mtDNAnum--;
      } else {
        let relationshipFinderLink = "<A target=_blank href=" + relationshipFinderStarter + DNAtestsArrayObject.mtDNATesters[obj].Name + "&relationshipLimit=maternal>" + iconIMG + "</A>";
        let addTesterButton = " &nbsp; " + addSpecialButton( "add", "addTesterFromPersonPopupList",  DNAtestsArrayObject.mtDNATesters[obj].Id );
        if (currentMatrix.testerCrossReference[ DNAtestsArrayObject.mtDNATesters[obj].Id]) {
          // this person is a TESTER  - let's use an INFO button for him instead ...
          addTesterButton = " &nbsp; " + addSpecialButton( "info", "showPersonPopup",  DNAtestsArrayObject.mtDNATesters[obj].Id );
        }
        DNAtestsArrayObject.mtDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.mtDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterMT_" + DNAtestsArrayObject.mtDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.mtDNATesters[obj].Name + 
        " " + relationshipFinderLink + 
        (DNAtestsArrayObject.mtDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + "</A>": "") + 
        (DNAtestsArrayObject.mtDNATesters[obj].haplom > "" ? ", mt haplo: <B>" + DNAtestsArrayObject.mtDNATesters[obj].haplom + "</B>" : "") + 
        (DNAtestsArrayObject.mtDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + "</A>" : "") + 
        " " + addTesterButton + 
          "</LI>";

        fillInSpanNameFor("SharedAncestorTesterMT_", DNAtestsArrayObject.mtDNATesters[obj].Name, WTID);      
      }
    }

    DNAtestsArrayObject.mtDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.yDNAnum == 0) {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList += "<UL style='justify-items:left;'>" ;
    for ( var obj in DNAtestsArrayObject.yDNATesters) { 
      // console.log ("auDNA: ", DNAtestsArrayObject.yDNATesters[obj] ); 
    
      if (DNAtestsArrayObject.yDNATesters[obj].Id == WTID && includeSelf == false) {
        // let's skip this one
        DNAtestsArrayObject.yDNAnum--;
      } else {
        let relationshipFinderLink = "<A target=_blank href=" + relationshipFinderStarter + DNAtestsArrayObject.yDNATesters[obj].Name + "&relationshipLimit=paternal>" + iconIMG + "</A>";
        let addTesterButton = " &nbsp; " + addSpecialButton( "add", "addTesterFromPersonPopupList",  DNAtestsArrayObject.yDNATesters[obj].Id );
        if (currentMatrix.testerCrossReference[ DNAtestsArrayObject.yDNATesters[obj].Id]) {
          // this person is a TESTER  - let's use an INFO button for him instead ...
          addTesterButton = " &nbsp; " + addSpecialButton( "info", "showPersonPopup",  DNAtestsArrayObject.yDNATesters[obj].Id );
        }
        DNAtestsArrayObject.yDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.yDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterY_" + DNAtestsArrayObject.yDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.yDNATesters[obj].Name + 
        " " + relationshipFinderLink + 
        (DNAtestsArrayObject.yDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + "</A>": "") + 
        (DNAtestsArrayObject.yDNATesters[obj].haplo > "" ? ", Y haplo: <B>" + DNAtestsArrayObject.yDNATesters[obj].haplo + "</B>" : "") + 
        (DNAtestsArrayObject.yDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + "</A>" : "") + 
        " " + addTesterButton + 
          "</LI>";

        fillInSpanNameFor("SharedAncestorTesterY_", DNAtestsArrayObject.yDNATesters[obj].Name, WTID);      
      }
    }

    DNAtestsArrayObject.yDNATestsList += "</UL>" ;
  }

  return DNAtestsArrayObject;
}


function showWarningMessage( newMsg, bkgdColor = "yellow", fontColor = "black" , from = "") {
  console.log("MSG:",{from},newMsg)
  document.getElementById("WarningMessagesPopup").innerHTML = newMsg;
  document.getElementById("WarningMessagesPopup").style.backgroundColor = bkgdColor;
  document.getElementById("WarningMessagesPopup").style.color = fontColor;
}

function prepAddDNAmatchesInnerTable() {
  updateDNAmatches();
  console.log("prepAddDNAmatchesInnerTable");
  let theTester = document.getElementById("newDNAmatchesPickTesterSELECT").value
  let theTest = document.getElementById("newDNAmatchesPickTestSELECT").value
  let theTestersArray = {}; // {1:"Greg Clarke", 2:"Mags Gaulden", 3:"Betsy Ko", 4:"Chris Ferraiolo"};

  let isTheTesterFemale = false;
  let thisTestObject = {};
  let thisTestIsYDNA = false;

  if (theTester > "") {
    currentSelectedDNAtester = theTester;
  }

// USE MAGIC HERE TO HIDE the YDNA TEST TYPES IF THE TESTER IS FEMALE - yDNAop
  if (theTester > ""){
    isTheTesterFemale = (currentMatrix.details.testerList[theTester].testerGender[0] == "F");
    $(".yDNAoptionType").map(function() { this.style.display = (isTheTesterFemale == true ? "none" : "revert" ); });
  }

  if (theTest > "") {
    for (var i = 0; i < appDNAtestTypes.length; i++) {
      if (appDNAtestTypes[i].id2 == theTest) {
        thisTestObject = appDNAtestTypes[i];
        thisTestObject["TestBin"] = thisTestObject.type.replace("DNA","Tests");
        thisTestIsYDNA = (appDNAtestTypes[i].type == "yDNA");
        break;
      }
    }

  }
  // LATER  - USE MAGIC TO HIDE FEMALE TESTERS IN THE ARRAY BELOW IF THE TEST CHOSEN (by a MALE TESTER) IS YDNA

  // for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
  //     let thisTester = currentMatrix.details.testerList[i];
  //     contentHTML += "<option value="+ i +">" + thisTester.testerName + "</option>";
  //   }

for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
          let thisTester = currentMatrix.details.testerList[i];
          theTestersArray[i] = thisTester.testerName;
          // contentHTML += "<option value="+ i +">" + thisTester.testerName + "</option>";
        }


  if (theTester > "" && theTest > "") {
    console.log("HURRAY");
    document.getElementById("EnterDNAmatchesInstructions").style.display = "none";

    

    let theInnerTableHTML = "<TR><TH>DNA Tester</TH><TH>Amount of Match<BR>(e.g. cM / % / GD)</TH><TH>Additional Info<BR>(e.g. # segments)</TH><TH>Notes</TH></TR>";

    for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
      let isThisTesterFemale = (currentMatrix.details.testerList[i].testerGender[0] == "F");
      if (i == theTester) {
        // skip this one
      } else if (thisTestIsYDNA && isThisTesterFemale){
        // skip this one - Females cannot take YDNA tests - does not compute ... DANGER DANGER - WARNING WILL ROBINSON
      } else {
          let thisMatchCellID = properCellID( currentMatrix.details.testerList[theTester].testerID + "x" + currentMatrix.details.testerList[i].testerID) ;

          let rowID = thisMatchCellID + "_" + thisTestObject.type + "_" + thisTestObject.idTag;
          let thisRowAmount = "";
          let thisRowInfo = "";
          let thisRowNotes = "";

          if ( currentDNAtestersTestsCrossMatrix[thisMatchCellID] &&  thisTestObject.TestBin > "" && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ] && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ) {
            let thisMatchObject = currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ;
            thisRowAmount = thisMatchObject.Amount;
            thisRowInfo = thisMatchObject.Info;
            thisRowNotes = thisMatchObject.Notes;
          }
           
          theInnerTableHTML += "<TR><TD>" + theTestersArray[i] + "</TD>"+
          "<input id=DNAmatchRowID_" + i + " type=hidden value=" + rowID + ">" + 
          "<TD><input class='lessPadding' id=DNAmatchAmount_" + i + " type=text size=10 value='" + thisRowAmount + "'></TD>"+
          "<TD><input class='lessPadding' id=DNAmatchAddlInfo_" + i + " type=text size=20 value='" + thisRowInfo + "'></TD>"+
          "<TD><textarea class='lessPadding' id=DNAmatchNotes_" + i + " rows=1 cols=80>"+thisRowNotes+"</textarea></TD></TR>";
      }
    }

    document.getElementById("EnterDNAmatchesInnerTable").innerHTML = theInnerTableHTML;

    document.getElementById("EnterDNAmatchesInnerTable").style.display = "revert";
  } else {
    console.log("BOO!");
    document.getElementById("EnterDNAmatchesInnerTable").style.display = "none";
    document.getElementById("EnterDNAmatchesInstructions").style.display = "revert";
  } 
}

function sortArrayBySecondInCommand( inputArray) {
  console.log("sortArrayBySecondInCommand", inputArray.length)
  let outputArray = inputArray.slice();

  let swapMade = true; // set to TRUE the first time around to ensure it goes through the WHILE loop at least once

  while (swapMade == true ) {
    swapMade = false; // then RESET it for each loop to false
    for (var i = 1; i < inputArray.length; i++) {

      if (outputArray[i-1].length < 2 || outputArray[i].length < 2) {
        continue;
      } else if (outputArray[i-1][0] !=  outputArray[i][0]) {
        // if they do not have the same First In Command, then we can't swap them
        // we are ONLY interested in sorting them by Second in Command IF they belong to the same First in Command's group
        continue;
      } 
      // console.log("Good to check for swap of ", i-1, "&",i);
      let mFull = outputArray[i-1].slice();
      let nFull = outputArray[i].slice();
      let m1 = mFull.splice(1);
      let n1 = nFull.splice(1);

      if (m1 >  n1) {
        // NOW we want to swap ... because we always want the second commands to go smallest to largest
        let oldIminus1 = outputArray[i-1].slice();
        let oldI = outputArray[i].slice();
        outputArray[i] = oldIminus1;
        outputArray[i-1] = oldI;
        swapMade = true; // flip the switch - we've made at least one SWAP during this iteration of the loop - who knows if there are more to be made ?
      }
    }
  }
    console.log({swapMade});
  return outputArray; 

}




async function loadMatrixes4Admin(WTID = "") {
      if (WTID == "") {
        WTID = wikitree.session.user_name;
      }
      TheMatrixesList = await retrieveFromSQL("matrixListFor",["WTID=" + WTID]);
      console.log({TheMatrixesList});
      console.log("TheMatrixesList.matrixList" , TheMatrixesList.matrixList);
      console.log("TheMatrixesList.matrixList.length" , TheMatrixesList.matrixList.length);

      if (!TheMatrixesList || !TheMatrixesList.matrixList || TheMatrixesList.matrixList.length == 0) {
        document.getElementById("LoadUpSPAN").style.display = "none";
      } else {
        let theHTML = "Load up a GG DNA Matrix ...<br>";
        let loadOrder = [{role:"owner",desc:"My Own", count:0}, {role:"admin",desc:"Admin", count:0}, {role:"contributor",desc:"Shared", count:0}, {role:"viewer",desc:"View Only", count:0}];

        for (var i = 0; i < TheMatrixesList.roleCount.length; i++) {
          for (var lo = 0; lo < loadOrder.length; lo++) {
            if (TheMatrixesList.roleCount[i].adminRole == loadOrder[lo].role) {
              loadOrder[lo].count = TheMatrixesList.roleCount[i].Count;
            }
          }
        }

        for (var lo = 0; lo < loadOrder.length; lo++) {
          if (loadOrder[lo].count > 0){
            theHTML += "<BR/><SPAN style='background-color:orange; font-weight:bold;'>" + loadOrder[lo].desc + " Matrixes</SPAN><BR/>";
            for (var i = 0; i < TheMatrixesList.matrixList.length; i++) {
              if (TheMatrixesList.matrixList[i].adminRole == loadOrder[lo].role) {
                theHTML += "<button class='bkgdDarkGreen' id=LoadButton" + i + " onclick='loadExistingMatrix(" + i + ");'>Load: " + TheMatrixesList.matrixList[i].matrixShortName + "</button><br><br>";
              }
            }
          }
        }
        document.getElementById("LoadUpSPAN").innerHTML = theHTML;
        document.getElementById("LoadUpSPAN").style.display = "revert";
        console.log({loadOrder});
      }
      // let theHTML = "<SELECT onChange='ChangeIDnow();' id=idNum><OPTION value=0>Choose ID #</OPTION>";

      // theHTML += "</SELECT>";
      // document.getElementById("IDsListSPAN").innerHTML = theHTML;// "<I>I'm ready for my close up now!</I>";
      // loadUnClaimedList();
    }

function checkYDNAforNonWikiTreerEntryForm() {
  let hideShow = document.getElementById("OtherGenderMale").checked ? "revert" : "none" ;
  document.getElementById("NotWTreemitoYDNAtestsTR").style.display = hideShow;
  document.getElementById("NotWTreemitoYDNA_yDNAkitTR").style.display = hideShow;
  document.getElementById("NotWTreemitoYDNA_HaploY_TR").style.display = hideShow;

}

function showHideExtendedListFields() {
  let showNow = document.getElementById("showExtendedFieldsCheckBox").checked;
  $(".extField").map(function() { this.style.display = showNow == false ? "none" : "revert" ; });
}

function showExtraIcons() {
    let doShow = false;
    if (document.getElementById("showExtraIconsCheckBox") && document.getElementById("showExtraIconsCheckBox").checked == true){
      doShow = true;
    }
    showListMatches(doShow);
}

async function updateMemberAccess(WTNum) {
  console.log("updateMemberAccess");
  let goodToGo = true;

  if (document.getElementById("selectRoleRow") && document.getElementById("roleSELECT") && !document.getElementById("roleSELECT").value){
      document.getElementById("selectRoleRow").style = 'background-color:yellow;';
      goodToGo = false;
  } else {
    document.getElementById("selectRoleRow").style = 'background-color:white;';
    if (document.getElementById("roleSELECT") && document.getElementById("roleSELECT").value && document.getElementById("roleSELECT").value > ""){
      role = document.getElementById("roleSELECT").value;
    }
  }

  if (goodToGo == true) {
    
    let ID = currentMatrix.ID;
    // let WTNum = document.getElementById("accessPeepWTNum").value;

    let radioBtns = document.getElementsByName("viewRadios");
    let settings = "view:all";
    for (var i = 0; i < radioBtns.length; i++) {
      if(radioBtns[i].checked) {
        settings = "view:" + radioBtns[i].value;
        break;
      }
    }

    if (document.getElementById("showCheckDates").checked) {
      settings += "|dates:show";
    } else {
      settings += "|dates:hide";
    }

    if (document.getElementById("showCheckPlaces").checked) {
      settings += "|places:show";
    } else {
      settings += "|places:hide";
    }

    // UPDATE the ACCESS LIST internally
    for (var i = 0; i < currentMatrix.details.accessList.length; i++) {
      // SEARCH through the Access List for a matching WTNum
      if (currentMatrix.details.accessList[i].adminWTNum == WTNum) {
          // update the SETTINGS when it is found
          currentMatrix.details.accessList[i].adminSettings = settings;
          // IF the ROLE has changed, then we need to do some extra hocus pocus
          if (role != currentMatrix.details.accessList[i].adminRole) {
            console.log("NEED TO SWITCH ROLE LISTS");
            // First - save the old Role before we lose it
            let oldRole = currentMatrix.details.accessList[i].adminRole;
            // Then, update the role to the NEW role
            currentMatrix.details.accessList[i].adminRole = role;

            // AND ... let's scour through the oldRole list of members with that role access
            for (var j = 0; j < currentMatrix.details[oldRole + "List"].length; j++) {
                // AND... when finding a match ...
                if (currentMatrix.details[oldRole + "List"][j].adminWTNum == WTNum) {
                  // SPLICE that old one off
                  currentMatrix.details[oldRole + "List"].splice(j,1); 
                  // THEN ... PUSH a copy of the new revised one onto the NEW ROLE's LIST
                  currentMatrix.details[role + "List"].push ( currentMatrix.details.accessList[i] );

                  currentMatrix.details["num" + oldRole + "s"] = currentMatrix.details[oldRole + "List"].length;
                  currentMatrix.details["num" + role + "s"] = currentMatrix.details[role + "List"].length;
                  // end Scene
                  break;
                }
            }

          }
          break;
      }
    }
        
    let retrievedUpdate = await retrieveFromSQL("updateAdmin", ["ID=" + currentMatrix.matrixID, "WTNum=" + WTNum, "settings=" + settings, "role=" + role]);

    matrixStatus.numOwners = currentMatrix.details.numowners;
    matrixStatus.numAdmins = currentMatrix.details.numadmins;
    matrixStatus.numContributors = currentMatrix.details.numcontributors;
    matrixStatus.numViewers = currentMatrix.details.numviewers;

    matrixStatus.numWithAccess = matrixStatus.numOwners+ matrixStatus.numAdmins+ matrixStatus.numContributors+ matrixStatus.numViewers;

    toggleMode("toggleMode0");

 
  }

}


function updateAddAdminButton() {
  document.getElementById("addAdminBUTTON").innerHTML = "Add " + document.getElementById("addAdminSELECT").value + " Now!";
}

async function addAdminNow(role) {
  console.log("addAdminNow:",role);
  let goodToGo = true;
  if (document.getElementById("NewWikiTreeID").value.trim() == "" || document.getElementById("NewWikiTreeID").value.trim().indexOf("-") == -1) {
    // not a valid WikiTree ID
    document.getElementById("addWikiTreeIDrow").style = 'background-color:yellow;';
    goodToGo = false;
  } else {
    document.getElementById("addWikiTreeIDrow").style = 'background-color:white;';
  }

  if (document.getElementById("selectRoleRow") && document.getElementById("addAdminSELECT") && !document.getElementById("addAdminSELECT").value){
      document.getElementById("selectRoleRow").style = 'background-color:yellow;';
      goodToGo = false;
  } else {
    document.getElementById("selectRoleRow").style = 'background-color:white;';
    if (document.getElementById("addAdminSELECT") && document.getElementById("addAdminSELECT").value && document.getElementById("addAdminSELECT").value > ""){
      role = document.getElementById("addAdminSELECT").value;
    }
  }

  let radioBtns = document.getElementsByName("viewRadios");
  let settings = "view:";
  for (var i = 0; i < radioBtns.length; i++) {
    if(radioBtns[i].checked) {
      settings = "view:" + radioBtns[i].value;
      break;
    }
  }

  if (document.getElementById("selectAccessRow") && settings == "view:"){
      document.getElementById("selectAccessRow").style = 'background-color:yellow;';
      goodToGo = false;
  } else {
    document.getElementById("selectAccessRow").style = 'background-color:white;';
  }

  if (goodToGo == true) {
    let WTID = document.getElementById("NewWikiTreeID").value.trim();

    let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
    let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

    console.log({personObj});

    let ID = currentMatrix.ID;
    let WTNum = personObj.Id;
    let name = personObj.RealName + " " + personObj.LastNameAtBirth;
    
    if (document.getElementById("showCheckDates").checked) {
      settings += "|dates:show";
    } else {
      settings += "|dates:hide";
    }

    if (document.getElementById("showCheckPlaces").checked) {
      settings += "|places:show";
    } else {
      settings += "|places:hide";
    }


    if (!thePeopleList[WTNum]) {
      thePeopleList[WTNum] = personObj;
    }

    let newAdmin = await retrieveFromSQL("addAdmin", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID , "WTNum=" + WTNum, "name=" + name ,
    "settings=" + settings, "role=" + role]);

    let thisNewAdmin = {adminID:newAdmin.adminID, adminLastLogin:newAdmin.adminLastLogin, adminMatrixID:ID, adminName:name, adminRole:role,adminSettings:settings,adminWTID:WTID,adminWTNum:WTNum};
    console.log({thisNewAdmin});
    if (!currentMatrix.details[role + "List"]) {
      currentMatrix.details[role + "List"] = [];
    }
    currentMatrix.details[role + "List"].push(thisNewAdmin);
    currentMatrix.details.accessList.push(thisNewAdmin);
    currentMatrix.details["num" + role + "s"]++;

    matrixStatus.numOwners = currentMatrix.details.numowners;
    matrixStatus.numAdmins = currentMatrix.details.numadmins;
    matrixStatus.numContributors = currentMatrix.details.numcontributors;
    matrixStatus.numViewers = currentMatrix.details.numviewers;

    matrixStatus.numWithAccess = matrixStatus.numOwners+ matrixStatus.numAdmins+ matrixStatus.numContributors+ matrixStatus.numViewers;

    toggleMode("toggleMode0");


// adminID
// : 
// "1"
// adminLastLogin
// : 
// "2025-08-07 20:27:31"
// adminMatrixID
// : 
// "9"
// adminName
// : 
// "Greg Clarke"
// adminRole
// : 
// "owner"
// adminSettings
// : 
// "view:all"
// adminWTID
// : 
// "Clarke-11007"
// adminWTNum

    // addNewAdmin($ID, $WTID, $WTNum, $name, $role, $settings);
    // addAdmin($ID, $WTID);
  }

}




function addAdmin(role) {
  let roleDesc = role.toUpperCase();
  if (role == "access") {
    roleDesc = "WikiTree Member with Access";
  }
  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================
  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>" +
    "<H2>Add New " + roleDesc + "</H2>" ;
    

  theInnerHTML += "<TABLE border=1>";


  // // SETUP the LIST of THINGS with the COLUMN HEADERS for the Testers  (column headings)
  // // ========================
  theInnerHTML += "<TR id=addWikiTreeIDrow><TD>WikiTree ID:</TD> <TD><input type=text id=NewWikiTreeID> <I>e.g. Clarke-11007</I></TD> </TR>";
  theInnerHTML += "<TR id=selectRoleRow><TD>Role:</TD> "; // <TD><input type=text id=NewWikiTreeID> <I>e.g. Clarke-11007</I></TD> </TR>";
  if (role == "access") {
    theInnerHTML += "<TD><SELECT id=addAdminSELECT onchange='updateAddAdminButton();'>" + 
      "<OPTION value=''>Choose one:</OPTION>" +
      "<OPTION value=admin>ADMIN</OPTION>" +
      "<OPTION value=contributor>CONTRIBUTOR</OPTION>" +
      "<OPTION value=viewer>VIEWER</OPTION>" +
      + "</SELECT></TD> ";

  } else {
    theInnerHTML += "<TD>" + roleDesc + "</TD> ";
  }
  theInnerHTML += "</TR>";

  
   let accessHTML = "<input type=radio name=viewRadios id=viewRadioAll value=all >View All<br><br>" +
    "<input type=radio name=viewRadios id=viewRadioFN value=FN >View First Names only<br>" +
    "<input type=radio name=viewRadios id=viewRadioLN value=LN >View Last Names only<br>" +
    "<input type=radio name=viewRadios id=viewRadioABC value=ABC >View Initials<br>" +
    "<input type=radio name=viewRadios id=viewRadioLiving value=Living >View 'Living'<br><br>" +
    "<input type=checkbox name=showCheckBoxes id=showCheckDates >Show Dates for Living people<br>" +
    "<input type=checkbox name=showCheckBoxes id=showCheckPlaces >Show Places for Living people<br>" ;
    
  theInnerHTML += "<TR id=selectAccessRow style='border:dotted blue;'><TD>Access:</TD> <TD>" + accessHTML + "</TD></TR>"; 


  theInnerHTML += "</TABLE>";


    theInnerHTML += "<BR><BR><P align=center><button id=addAdminBUTTON class='small bkgdDarkGreen' onclick=addAdminNow('" + role + "');" +  " class=small>Add " + roleDesc + " Now!</button></P>";

  

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function changeOwner() {
  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================
  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>" +
    "<H2>Change Owner</H2>" ;
    
  if (currentMatrix.details.adminList.length > 0) {


    theInnerHTML += "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose a DNA Project ADMIN to swap roles with OWNER</H2></TH></TR>" + 
          "<TR><TH colspan=2 align=center><SELECT id=swapAdmin4OwnerSELECT><option value=''>Click here to choose Admin to become Owner ...... ";
          // "<option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo "+
          for (var i = 0; i < currentMatrix.details.adminList.length; i++) {
            let thisAdmin = currentMatrix.details.adminList[i];
            theInnerHTML += "<option value="+ i +">" + thisAdmin.adminName + "</option>";
          }
    theInnerHTML += "</SELECT></TH></TR>" + 
        "<TR><TH colspan=2 align=center><button onclick='swapAdmin4Owner();'>Swap ADMIN with OWNER</button></TH></TR>" +         
        "</TABLE>";

  }  else {
    theInnerHTML += "<h3>NO WikiTreers with ADMIN role found!</h3><BR/>You can only change an OWNER of a GG DNA Matrix<br/>by swapping with someone who has the ADMIN role.";
  }   

   

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function swapAdmin4Owner(adminValue = -1) {
  console.log("swapAdmin4Owner:",adminValue , (adminValue == ""));
  if (adminValue == -1){
    adminValue = document.getElementById("swapAdmin4OwnerSELECT").value;
  }

  if (adminValue === "") {
    showWarningMessage("You need to choose an <B>WikiTreer with ADMIN rights to SWAP</B> from the drop-down list.");
    return;
  } else {
    adminValue = 1.0 * adminValue;
    showWarningMessage("");
  }

  let adminName = ""; 
  let ownerName = ""; 

  if (adminValue > -1) {
      adminName = currentMatrix.details.adminList[adminValue].adminName;    
  }

  if (currentMatrix.details.ownerList.length > 0) {
      ownerName = currentMatrix.details.ownerList[0].adminName;    
  }

  console.log ({adminValue},{adminName},{ownerName});


   let contentHTML = "<H2>Are you SURE you want to Swap this Admin for the Owner ?</H2>" +         
      "<H4><B>ARE YOU SURE you want to make "+ adminName.toUpperCase() +" the new Owner ?</B></H4>"   +
      "<H4><B>ARE YOU SURE you want to demote "+ ownerName.toUpperCase() +" to mere Admin ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove "+ ownerName + " as the Owner of this Genetic Genealogy DNA Matrix</LI><LI>They will no longer be able to perform the Owner-specific functions in this project:"+
        "<UL><LI>Edit & Lock in some of the GG DNA Matrix Settings (optional)</LI><LI>Delete this GG DNA Matrix</LI><LI>Change the Ownership of this GG DNA Matrix to someone else.</LI></UL></LI>" +
        "<LI>The new owner, "+ adminName + ", will have all of these options, including the option to swap the ownership back, if desired.</LI></UL></P>"   +
        "<P align=center><button onclick='swapAdmin4OwnerNow("+ adminValue + ");'>YES - Please Swap this Admin for the Owner - "+ adminName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function swapAdmin4OwnerNow(adminValue) {
  let adminName = currentMatrix.details.adminList[adminValue].adminName;
  let ownerName = ""; 
  if (currentMatrix.details.ownerList.length > 0) {
      ownerName = currentMatrix.details.ownerList[0].adminName;    
  }

  showWarningMessage("");
   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Swap this Admin for the Owner ?</H2>" +         
    "<H4><B>ARE YOU REALLY SURE you want to make "+ adminName.toUpperCase() +" the new Owner ?</B></H4>"   +
    "<H4><B>ARE YOU REALLY SURE you want to demote "+ ownerName.toUpperCase() +" to mere Admin ?</B></H4>"   +
        "<BR/><BR/><BR/><P align=center><button onclick='swapAdmin4OwnerRightNow(" + adminValue + ");'>YES - I'm DEFINITELY Sure - Please Promote "+ adminName + " to Owner</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function swapAdmin4OwnerRightNow(adminValue) {
  
  returnHome() ;
  showWarningMessage("Admin and Owner swapped roles for this GG DNA Matrix.", 'darkgreen', 'white');
  let adminIDtoSwap = currentMatrix.details.adminList[adminValue].adminID;
  let ownerIDtoSwap = currentMatrix.details.ownerList[0].adminID;

  // UPDATE INTERNAL VARIABLES
  //    * currentMatrix.details.adminList  (Array)
  let theOldAdminRecord = currentMatrix.details.adminList.splice(adminValue,1);
  let theOldOwnerRecord = currentMatrix.details.ownerList.splice(0,1);

  theOldAdminRecord[0].adminRole = "owner";
  theOldOwnerRecord[0].adminRole = "admin";

  currentMatrix.details.adminList.push(theOldOwnerRecord[0]);
  currentMatrix.details.ownerList.push(theOldAdminRecord[0]);



  // UPDATE DATABASE DETAILS
  await retrieveFromSQL("swapAdmin4Owner", ["newOwnerID=" + adminIDtoSwap , "newAdminID=" + ownerIDtoSwap ]);
  // getMatrixDetailsAndUpdate( currentMatrix.matrixID );
}



function swapTopPeeps( swapNum ) {  
  let theDirection = "";

  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }
  console.log("Going to SWAP positions " + (swapNum-1) + " and " + swapNum, "IN mode # ", currentMatrix.currentModeNum, "DIRECTION: " + theDirection);

  if (currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection].length == 0) {
    currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection] = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25];
  }

  let tmpNum = currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection][swapNum];
  currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection][swapNum] = currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection][swapNum - 1];
  currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection][swapNum - 1] = tmpNum;


  if (currentMatrix.currentModeNum == 4) {
    reDrawSelectPedigree(0);
  }else if (currentMatrix.currentModeNum == 7) {
    drawAllConnections(false);
  } else if (currentMatrix.currentModeNum == 10) {
    drawAllConnections(true);
  }
}


 

function getBestFirstNameSize(personID, wid) {
  if (PeopleCollection[personID]  && PeopleCollection[personID].FirstName){
    let theName = PeopleCollection[personID].FirstName;
    let nameLength = theName.length;
    let fontSize = (wid * 10 / nameLength) / 4;
    //console.log("xTree: Name : ", theName, nameLength, fontSize);
    return Math.round(fontSize);
  } else {
    return 16;
  }

}
function getFirstNameBeforeBlank( personID) { condLog("function getFirstNameBeforeBlank( " + personID + " )");
  if (personID > 0){
    if (PeopleCollection[personID]  && PeopleCollection[personID].FirstName){
      if (PeopleCollection[personID].FirstName.indexOf(" ") > 0) {
        return PeopleCollection[personID].FirstName.substring(0, PeopleCollection[personID].FirstName.indexOf(" ") ); 
      } else {
        return PeopleCollection[personID].FirstName;
      }
    } else {
      return "" ;
    }
  }
  return "" ;
  
  
}

function getPrivateFieldName(personID, fieldName) {
  if (PeopleCollection[personID].IsLiving === true || PeopleCollection[personID].IsLiving === 1 ) {
    if (fieldName.indexOf("Death") > -1) {
      return "";
    } else {
      if (fieldName.indexOf("Date") > -1 && privacyShowLivingDates == true) {
        return PeopleCollection[personID][fieldName];
      } else if (fieldName.indexOf("Location") > -1 && privacyShowLivingPlaces == true) {
        return PeopleCollection[personID][fieldName];
      } else {
        console.log("getPrivateFieldName", {fieldName}, PeopleCollection[personID][fieldName], privacyShowLivingDates, privacyShowLivingPlaces)
        if (PeopleCollection[personID][fieldName] > ""){
          return "(private)";
        } else {
          return "";
        }
      } 
    }

  } else {
    return PeopleCollection[personID][fieldName];
  }  
}

function getFullName(personID) {
  return getFirstName(personID) + " " + getLastNameAtBirth(personID);
}

function getFirstName ( personID) { console.log("function getFirstName ( " + personID + " )");
  let theName = "";
  if (thePeopleList[personID]  && thePeopleList[personID].FirstName){
    theName = thePeopleList[personID].FirstName
    console.log("getFirstName:",theName,thePeopleList[personID].IsLiving, thePeopleList[personID].BirthDate, thePeopleList[personID].DeathDate);
  } else if (thePeopleList[personID]  && thePeopleList[personID].RealName){
    theName = thePeopleList[personID].RealName;
  } else {
    return "" ;
  }
     
  if (thePeopleList[personID].IsLiving === true || thePeopleList[personID].IsLiving === 1 ) {
    if (privacySetting == "0" || privacySetting == "FN" || privacySetting == "Full") {
      return theName;
    } else if (privacySetting == "LN" ) {
      return "";
    } else if (privacySetting == "ABC" ) {
      return theName[0] + thePeopleList[personID].LastNameAtBirth[0];
    } else if (privacySetting == "Living" ) {
      return "Living";
    }

  } else {
    return theName;
  }  
  
}

function getLastNameAtBirth ( personID) { condLog("function getFirstName ( " + personID + " )");
  if (thePeopleList[personID]  && thePeopleList[personID].LastNameAtBirth){
    // if (thePeopleList[personID].FirstName.indexOf(" ") > 0) {
    //   return thePeopleList[personID].FirstName.substring(0, thePeopleList[personID].FirstName.indexOf(" ") ); 
    // } else {
    if (thePeopleList[personID].IsLiving === true || thePeopleList[personID].IsLiving === 1 ) {
      if (privacySetting == "0" || privacySetting == "LN" || privacySetting == "Full") {
        return thePeopleList[personID].LastNameAtBirth;
      } else if (privacySetting == "FN" || privacySetting == "ABC"  ||privacySetting == "Living"  ) {
        return "";
      }
      
    } else {
      return thePeopleList[personID].LastNameAtBirth;
    }  
  
  } else {

    return "" ;
  }
  
}


function formatNameWikiLinkCompareBirth( personID) { condLog("function formatNameWikiLinkCompareBirth( personID)", privacySetting);
  if (PeopleCollection[personID]  && PeopleCollection[personID].WikiTreeID){
    liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
    liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
  } else if (PeopleCollection[personID]  && PeopleCollection[personID].Name && appMode == "WT"){
    PeopleCollection[personID].WikiTreeID = PeopleCollection[personID].Name;
    liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
    liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
  } else if (PeopleCollection[personID] ) {
    liveName = formatName(personID, false, privacySetting);
  }

  // //console.log(formatName(personID, false), theStatus);

  if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate && PeopleCollection[personID].BirthLocation) {
    return  liveName + ", b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") + ", " + getPrivateFieldName(personID, "BirthLocation") ;
  } else if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate ) {
    return liveName + ", b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") ;
  } else if (PeopleCollection[personID] &&  PeopleCollection[personID].BirthLocation) {
    return liveName + ", b. " + getPrivateFieldName(personID, "BirthLocation") ;
  } else {
    return liveName ;
  }
}

function formatNameWithWikiLink( personID) { condLog("function formatNameWithWikiLink( personID)", privacySetting);
  if (PeopleCollection[personID]  && PeopleCollection[personID].WikiTreeID){
    liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
    liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
  } else if (PeopleCollection[personID]  && PeopleCollection[personID].Name && appMode == "WT"){
    PeopleCollection[personID].WikiTreeID = PeopleCollection[personID].Name;
    liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
    liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
  } else if (PeopleCollection[personID] ) {
    liveName = formatName(personID, false, privacySetting);
  }

  // //console.log(formatName(personID, false), theStatus);
    return liveName ;

}

function formatWikiUserNameBirth( personID ) { condLog("function formatWikiUserNameBirth( personID )", privacySetting);
  if ( PeopleCollection[personID] && PeopleCollection[personID].Name){
    liveName =  PeopleCollection[personID].Name   ;
    
  } else  {
    liveName = "";
  }

  // //console.log(formatName(personID, false), theStatus);

  if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate && PeopleCollection[personID].BirthLocation) {
    return  liveName + ", b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") + ", " + getPrivateFieldName(personID, "BirthLocation") ;
  } else if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate ) {
    return liveName + ", b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") ;
  } else if (PeopleCollection[personID] &&  PeopleCollection[personID].BirthLocation) {
    return liveName + ", b. " + getPrivateFieldName(personID, "BirthLocation") ;
  } else {
    return liveName ;
  }
}

function formatNameBirth( ahnenNum , theType) { condLog("function formatNameBirth( ahnenNum , theType)", privacySetting);
  var liveName = "";
  var liveWikiName = "";
  var theStatus = "";
  var theLink = "";
  var personID = AhnenArray[ ahnenNum ];
  var childID = AhnenArray[ Math.floor(ahnenNum/2)];
  
  
  if (PeopleCollection[personID]  && PeopleCollection[personID].Name){
    if (appMode == "WT"){
      PeopleCollection[personID].WikiTreeID = PeopleCollection[personID].Name;
    }
    if (PeopleCollection[personID].WikiTreeID) {
      liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
      liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
    } else {
      liveName = formatName(personID, false, privacySetting);  
    }
  } else if (PeopleCollection[personID] ) {
    liveName = formatName(personID, false, privacySetting);
  }

  // //console.log(formatName(personID, false), theStatus);

  if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate  && PeopleCollection[personID].BirthLocation) {
    return  liveName + ", b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") + ", " + getPrivateFieldName(personID, "BirthLocation") + theStatus + theLink;
  } else if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate  ) {
    return liveName + ",b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") + theStatus + theLink;
  } else if (PeopleCollection[personID] &&  PeopleCollection[personID].BirthLocation) {
    return liveName + ", b. " + getPrivateFieldName(personID, "BirthLocation") + theStatus + theLink;
  } else {
    return liveName + theStatus + theLink;
  }
}

function showBirthPlace( ahnenNum ) { condLog("function showBirthPlace( ahnenNum )");
  var personID = AhnenArray[ ahnenNum ];
  if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate  && PeopleCollection[personID].BirthLocation) {
    return   " b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") + ", " + getPrivateFieldName(personID, "BirthLocation") ;
  } else if (PeopleCollection[personID] && PeopleCollection[personID].BirthDate  ) {
    return  " b. " + getPrivateFieldName(personID, "BirthDate").replace("-00-00", "") ;
  } else if (PeopleCollection[personID] &&  PeopleCollection[personID].BirthLocation) {
    return  " b. " + getPrivateFieldName(personID, "BirthLocation") ;
  } else {
    return '';
  }
}

function formatNameLiveLinkBlankTarget( ahnenNum ) { condLog("function formatNameLiveLinkBlankTarget( ahnenNum )", privacySetting);
  var liveName = "";
  var liveWikiName = "";
  var theStatus = "";
  var theLink = "";
  var personID = AhnenArray[ ahnenNum ];
  var childID = AhnenArray[ Math.floor(ahnenNum/2)];
   
  
  if (PeopleCollection[personID]  && PeopleCollection[personID].Name){
    if (appMode == "WT"){
      PeopleCollection[personID].WikiTreeID = PeopleCollection[personID].Name;
    }
    if (PeopleCollection[personID].WikiTreeID) {
      liveWikiName = "[[" + PeopleCollection[personID].WikiTreeID + "|" + formatName(personID, false, privacySetting) + "]]";
      liveName = "<A target=_blank href=\"https://wikitree.com/wiki/" + PeopleCollection[personID].WikiTreeID + "\">" + formatName(personID, false, privacySetting) + "</A>" ;
    } else {
      liveName = formatName(personID, false, privacySetting);
    }

  } else if (PeopleCollection[personID] ) {
    liveName = formatName(personID, false, privacySetting);
  }

  // //console.log(formatName(personID, false), theStatus);

  return liveName ;

}



  
 
function ggSonDaughter( ahnNum , ancNum, genderOf ){ //condLog("function ggSonDaughter("); 
    let rel = "";
    let depth = Math.floor(getBaseLog(2, ahnNum));
    let prefix = '';
    if (depth == 2) {
      prefix = "grand";
    } else if (depth == 3) {
      prefix = "great grand";
    } else if (depth > 3) {
      prefix = (depth - 2) + "x great grand";
    }
    if (genderOf == "Male") {
      rel = prefix + "son";
    } else {
      rel = prefix + "daughter";
    }
   
      rel += " of " + PeopleCollection[AhnenArray[ancNum]].FirstName + " " + PeopleCollection[AhnenArray[ancNum]].LastNameAtBirth;
   
    return "<I> ("  +  rel  + ")</I>";
}

function getBaseLog(x, y)  {//condLog("function getBaseLog(x"); 
  return Math.log(y) / Math.log(x);
}


function ggMotherFather( ahnNum , showBase = false ){ //condLog("function ggMotherFather("); 
      let rel = "";
      let depth = Math.floor(getBaseLog(2, ahnNum));
      let prefix = '';
      if (depth == 2) {
        prefix = "grand";
      } else if (depth == 3) {
        prefix = "great grand";
      } else if (depth > 3) {
        prefix = (depth - 2) + "x great grand";
      }
      if (ahnNum % 2 == 0) {
        rel = prefix + "father";
      } else {
        rel = prefix + "mother";
      }
      if (showBase) {
        rel += " of " + PeopleCollection[AhnenArray[1]].FirstName + " " + PeopleCollection[AhnenArray[1]].LastNameAtBirth;
      }
      console.log(ahnNun, rel);
      return "<I> ("  +  rel  + ")</I>";
  }


function showDeathPlace( personID ) { //condLog("function showDeathPlace("); 
  // var personID = AhnenArray[ ahnenNum ];
    let theText = "";

     if (PeopleCollection[personID]) {
      if(PeopleCollection[personID].IsLiving && PeopleCollection[personID].IsLiving == 1) {
        return "";
      }
      if (PeopleCollection[personID].DeathDate) {
          // //console.log("Year of Death for Summary: " , PeopleCollection[personID].DeathDate, PeopleCollection[personID].IsLiving);
        }
      }

  if (PeopleCollection[personID] && PeopleCollection[personID].DeathDate && PeopleCollection[personID].DeathLocation) {
    theText =    " d. " + PeopleCollection[personID].DeathDate.replace("-00-00", "") + ", " + PeopleCollection[personID].DeathLocation ;
  } else if (PeopleCollection[personID] && PeopleCollection[personID].DeathDate ) {
    theText =   " d. " + PeopleCollection[personID].DeathDate.replace("-00-00", "") ;
  } else if (PeopleCollection[personID] &&  PeopleCollection[personID].DeathLocation) {
    theText =   " d. " + PeopleCollection[personID].DeathLocation ;
  }

  if (theText > "") {
      theText = "<BR>" + theText;
    }
    // //console.log("TheTEXT:",theText,"*");
    return theText;
}

  
 
function formatJumpMenuItem( i , prefix ,  personID ) {
  // //console.log("JUMP TO: ",prefix + i , formatName( personID, false, privacySetting), privacySetting);
  let item = "<A HREF=#" + prefix + i + ">"  + formatName( personID, false, privacySetting) + "</A>";
  return item;
}
  
 
 
function addToThisAhnenArray( thisAhnenArray , ahnNum , thisID) { //condLog("function addToThisAhnenArray("); 
  thisAhnenArray[ahnNum] = thisID;
  if (PeopleCollection[thisID] && PeopleCollection[thisID].Father && PeopleCollection[thisID].Father > 0) {
    addToThisAhnenArray(thisAhnenArray , 2*ahnNum, PeopleCollection[thisID].Father);
  }
  if (PeopleCollection[thisID] && PeopleCollection[thisID].Mother && PeopleCollection[thisID].Mother > 0) {
    addToThisAhnenArray(thisAhnenArray , 2*ahnNum + 1, PeopleCollection[thisID].Mother);
  }
}




function loadAhnenArraysForAllggDNAmatrix (currIndex, primaryNum) { condLog("function loadAhnenArraysForAllggDNAmatrix (" , currIndex); 
  // //console.log( "** loadAhnenArraysForAllggDNAmatrix" , arrayOfggDNAmatrix[currIndex][0]);
  if (currIndex == primaryNum && currIndex == arrayOfggDNAmatrix.length - 1) {
    //console.log("(all done)")
    redoSummaryTabsWithAccurateInfo();
  } else if (currIndex == primaryNum && currIndex < arrayOfggDNAmatrix.length - 1) {
    // Primary Person - move along to the next currIndex
    //console.log("(skip ahead)")
    loadAhnenArraysForAllggDNAmatrix (currIndex + 1, primaryNum)
  } else if (arrayOfggDNAmatrixAhnenNums[ currIndex ] && arrayOfggDNAmatrixAhnenNums[ currIndex ].length > 2 ) {
    // already loaded the Ahnen Numbers array for this person - must have been a relative of the Primary Person
    // THEREFORE - depending on how the currIndex relates to the length of the arrayOfggDNAmatrix, we either try the next index, or we're all done.
    //console.log("(relative - already has Ahnen done )")
    if (currIndex == arrayOfggDNAmatrix.length - 1) {
      redoSummaryTabsWithAccurateInfo();
    } else if (currIndex < arrayOfggDNAmatrix.length - 1) {
      // Primary Person - move along to the next currIndex
      loadAhnenArraysForAllggDNAmatrix (currIndex + 1, primaryNum)
    }


  } else {
    // We NEED to load the ancestors of this XFriend - not a direct relative of the primary person

    let theWikiUserID = arrayOfggDNAmatrix[currIndex][0];
    //console.log("CREATE the AhnenArray for XFriend # " + currIndex + ",  person ID " , theWikiUserID);
    var thisggDNAmatrixAhnenArray = [ PeopleCollection[theWikiUserID].Name, theWikiUserID];
    //console.log("--> thisggDNAmatrixAhnenArray = " , thisggDNAmatrixAhnenArray);
    if (PeopleCollection[theWikiUserID].Father > 0) {
      addToThisAhnenArray(thisggDNAmatrixAhnenArray , 2, PeopleCollection[theWikiUserID].Father);
    }
    if (PeopleCollection[theWikiUserID].Mother > 0) {
      addToThisAhnenArray(thisggDNAmatrixAhnenArray , 3, PeopleCollection[theWikiUserID].Mother);
    }

    arrayOfggDNAmatrixAhnenNums[currIndex] = thisggDNAmatrixAhnenArray;

    if (currIndex == arrayOfggDNAmatrix.length - 1) {
      redoSummaryTabsWithAccurateInfo();
    } else if (currIndex < arrayOfggDNAmatrix.length - 1) {
      // Primary Person - move along to the next currIndex
      loadAhnenArraysForAllggDNAmatrix (currIndex + 1, primaryNum)
    }

     

  }

} 

function conditionallyAddPersonToPeopleCollection( theID , thePersonObj  ) { condLog("function conditionallyAddPersonToPeopleCollection( theID , thePersonObj  ) ");
  
  if (PeopleCollection[theID]) {
    // no need to add this person to the collection or the array - they are already there !
    // however, I suppose it wouldn't hurt to cycle through the fields and update them .... 
    // for now, I'm going to leave that alone - but - NOTE it here, in case we need to come back to it

  } else {
    PeopleCollection[theID] = thePersonObj;

  }

}  

 

 // ATC = AIR TRAFFIC CONTROLLER
function checkDropLineXwithATC(thisY, bigDropX, kidXsArray, thisLeaf) {
    let hasChanged = false;
    bigDropX = Math.round(bigDropX);
    condLog("checkDropLineXwithATC",thisY, bigDropX, kidXsArray, thisLeaf.Who);
    if (thisY == 0) {
        return {hasChanged:false};
    }
    if (SuperBigFamView.VlinesATC[thisY]) {
        // NOT the first rodeo at this Y value (Y value of the parent, where the bigDrop originates from)
        if (
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 3) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 2) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 1) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX - 3) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX - 2) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX - 1) == -1
        ) {
            SuperBigFamView.VlinesATC[thisY].push(bigDropX);
            SuperBigFamView.VlinesATCpeep[thisY].push({ x: bigDropX, y:thisY, leaf: thisLeaf.Who, code: thisLeaf.Code });
        } else {
            condLog(
                "WE HAVE A DROP LINE CONFLICT HERE !",
                thisLeaf,
                thisY,
                bigDropX,
                kidXsArray,
                SuperBigFamView.VlinesATC
            );
            let conflictingPeepIndex = SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX);
            condLog(
                "Location # ",
                conflictingPeepIndex,
                SuperBigFamView.VlinesATC[thisY][conflictingPeepIndex],
                SuperBigFamView.VlinesATCpeep[thisY][conflictingPeepIndex]
            );

            if (
                SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 0) == -1 &&
                SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 3) == -1 &&
                SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 2) == -1 &&
                SuperBigFamView.VlinesATC[thisY].indexOf(bigDropX + 1) == -1 
            ) {
                // CONFLICT is NOT to the RIGHT ... so, we can safely add 10 pixels to that side to avoid the run on
                bigDropX += 10;
            } else {
                // CONFLICT is ON THE RIGHT ... so, we should be able to safely subtract 10 pixels to that side to avoid the run on
                bigDropX -= 10;
            }
            hasChanged = true;
            SuperBigFamView.VlinesATC[thisY].push(bigDropX);
            SuperBigFamView.VlinesATCpeep[thisY].push({
                x: bigDropX,
                y: thisY,
                leaf: thisLeaf.Who,
                code: thisLeaf.Code,
            });
            
        } 

    } else {
        // First entry at this generation
        SuperBigFamView.VlinesATC[thisY] = [bigDropX];
        SuperBigFamView.VlinesATCpeep[thisY] = [{x:bigDropX, y:thisY, leaf:thisLeaf.Who, code:thisLeaf.Code}];
        
    }

    // CHECK THE KIDS X values now !
    for (let k = 0; k  < kidXsArray.length; k++) {
        let kidX = kidXsArray[k]   ;
        if (
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 1) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 2) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 3) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX - 1) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX - 2) == -1 &&
            SuperBigFamView.VlinesATC[thisY].indexOf(kidX - 3) == -1
        ) {
            SuperBigFamView.VlinesATC[thisY].push(kidX);
        } else {
            if (kidX == bigDropX) {
                // condLog("NO PROBLEM - we have a KID and its PARENT drop line at the same X location - super coolio");
            } else {
                condLog(
                    "WE HAVE A DROP LINE CONFLICT HERE with a KID !",
                    thisY,
                    kidX,
                    SuperBigFamView.VlinesATC
                );

                if (
                    SuperBigFamView.VlinesATC[thisY].indexOf(kidX) == -1 &&
                    SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 1) == -1 &&
                    SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 2) == -1 &&
                    SuperBigFamView.VlinesATC[thisY].indexOf(kidX + 3) == -1
                ) {
                    // CONFLICT is NOT to the RIGHT ... so, we can safely add 10 pixels to that side to avoid the run on
                    kidX += 10;
                    
                } else {
                    // CONFLICT is ON THE RIGHT ... so, we should be able to safely subtract 10 pixels to that side to avoid the run on
                    kidX -= 10;
                }

                hasChanged = true;
                kidXsArray[k] = kidX;
                SuperBigFamView.VlinesATC[thisY].push(kidX);
                SuperBigFamView.VlinesATCpeep[thisY].push({
                    x: kidX,
                    y: thisY,
                    leaf: thisLeaf.Who + "'s kid",
                    code: thisLeaf.Code + "_K",
                });
            }
        }         
    }     
    
    return { hasChanged: hasChanged, centre: bigDropX, kids: kidXsArray };
}

function checkCrossBarYwithATC(theY, minX, maxX) {
    let doLoop = true;
    let loopCounter = 0;
    let thisY = theY;

    // condLog("checkCrossBarYwithATC", theY, minX, maxX);
    while (doLoop && loopCounter < 8) {
        doLoop = false; // start off assuming there will be no collisions
        loopCounter++;
        // condLog("testing Y = ", thisY);
        if (theHlinesATC[thisY]) {
            // do the check now
            for (let c = 0; doLoop == false && c < theHlinesATC[thisY].length; c++) {
                const pts = theHlinesATC[thisY][c];
                if (pts.min < minX && minX < pts.max) {
                    doLoop = true;
                    // condLog("Conflict with [", pts.min, pts.max, "] and ", minX);
                } else if (pts.min < maxX && maxX < pts.max) {
                    doLoop = true;
                    // condLog("Conflict with [", pts.min, pts.max, "] and ", maxX);
                } else if (minX < pts.min && maxX > pts.max) {
                    // condLog("Conflict with [", pts.min, pts.max, "] and ", minX, maxX);
                    doLoop = true;
                } else if (minX == pts.max) {
                    // condLog("Conflict border with [", pts.min, pts.max, "] and ", minX);
                    doLoop = true;
                    thisY += 25;
                } else if (maxX == pts.min) {
                    // condLog("Conflict border with [", pts.min, pts.max, "] and ", minX);
                    doLoop = true;
                    thisY += 25;
                }
            }
            if (doLoop == true) {
                // we need to go another round ... .so let's adjust thisY value up a level
                thisY -= 20;
            } else {
                // yay - we're out of this endless loop ... so let's record where we ended up into the Air Traffic Controller, and move on
                theHlinesATC[thisY].push({ min: minX, max: maxX });
            }
        } else {
            theHlinesATC[thisY] = [{ min: minX, max: maxX }];
        }
    }
    // condLog("OK with ", thisY);
    return thisY;
}




function getStatsFromArrayOfNumbers(theArray) {
  let avg = 0;
  let min = 9999999999;
  let max = 0;
  let sum = 0;
  if (!theArray || theArray.length < 1) {
    return 0;
  }

  for (var i = 0; i < theArray.length; i++) {
    sum +=theArray[i];
    min = Math.min(min,theArray[i]);
    max = Math.max(max,theArray[i]);
  }
  avg = sum / theArray.length;
  return {avg:avg, min:min, max:max};
}


    


function showDIV(whichDIV) { condLog("function showDIV(whichDIV)");
  // console.log("SHOWING the DIV : " , whichDIV);
  let bigContainerDIV = document.getElementById("bigContainerDIV"); 
  bigContainerDIV.align = "center";  
  

  //'EKAsDIV',
  let bigDIVs = [ 'XAncsListDIV', 'XSummary1DIV', 'XSummary2DIV', "HomeDIV" , "XTreeDIV"];
  if (bigDIVs.indexOf(whichDIV) > -1) {
    for (var i = 0; i < bigDIVs.length; i++) {
      let thisDIV = document.getElementById(bigDIVs[i]); 
      let thisDIVbtnDIV = document.getElementById(bigDIVs[i] + "btn"); 
      if (thisDIV && thisDIVbtnDIV){
        thisDIV.style.display = 'none';
        thisDIVbtnDIV.classList.remove('selectedButton');
      }
    }
    let thisDIV = document.getElementById(whichDIV); 
    let thisDIVbtnDIV = document.getElementById(whichDIV + "btn"); 
    if (thisDIV && thisDIVbtnDIV){
      thisDIV.style.display = 'block';
      thisDIVbtnDIV.classList.add('selectedButton');
      if (whichDIV == "XTreeDIV") {
        console.log("FOUND the XTreeDIV !");
        // console.log(thisDIV.innerHTML);
        if (thisDIV.innerHTML == "") {
          thisDIV.innerHTML = "Building X Family Tree ... please hold ...";
          buildXBigFamilyTree();
        }
        bigContainerDIV.align = "left";  
      }
    }
  }
}

// ======== ======= === ======== == ===== === ==== ======= ====
//
// WIKITREE INITIAL BIG FUNCTION TO START THE BALL ROLLING !!!!
//
// ======== ======= === ======== == ===== === ==== ======= ====



function exportCSVfile() { condLog("function exportCSVfile() {");
    alert("The CSV file will download now. You can import it into any spreadsheet application.\n\nX chromosome ancestors are labelled with an A code.\nThe D0 code refers to living people.\nD1 refers to those who passed away after DNA testing was available.\nD2 refers to those who passed away prior to that.");

    // HEADER ROW
    let theCSV = "Code,FirstName,LastName,BirthDate,BirthLocation,DeathDate,DeathLocation,WikiTreeID,GEDmatch";
    for (i = 0; i < listOfTerminalXAncestors.length; i++) {
      theCSV += "," + "A" + (i+1) ;
    }
    theCSV += "\n";

    // TERMINAL X-ANCESTORS
    for (i = 0; i < listOfTerminalXAncestors.length; i++) {
      if (!PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].WikiTreeID || PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].WikiTreeID == undefined) {
        PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].WikiTreeID = "";
      }
      if (!PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].GEDmatch || PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].GEDmatch == undefined) {
        PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].GEDmatch = "";
      }
      let thisRow = "A" + (i+1)  + ",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].FirstName  + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].LastNameAtBirth + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].BirthDate + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].BirthLocation + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].DeathDate + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].DeathLocation +  "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].WikiTreeID + "\",\"" + PeopleCollection[ AhnenArray[ listOfTerminalXAncestors[i]  ]].GEDmatch + "\"";
      for (j = 0; j < listOfTerminalXAncestors.length; j++) {
        if (j==i) {
          thisRow += ",100" ;
        } else {
          thisRow += ",0" ;
        }
      }

      theCSV += thisRow + "\n";

    }

    // X-FRIENDS

    for (let jjj = 0; jjj < arrayOfggDNAmatrix.length  ; jjj++) {
      // BASE the ORDER on the type of SORTING !
      let j = jjj;
      let personID = arrayOfggDNAmatrix[j][0];
      let theTypeNum = "D" + getProperCategoryBasedOnDeath( arrayOfggDNAmatrix[j][0] );
      if (!PeopleCollection[ personID ].WikiTreeID || PeopleCollection[ personID ].WikiTreeID == undefined) {
        PeopleCollection[ personID ].WikiTreeID = "";
      }
      if (!PeopleCollection[ personID ].GEDmatch || PeopleCollection[ personID ].GEDmatch == undefined) {
        PeopleCollection[ personID ].GEDmatch = "";
      }

      thisRow = theTypeNum +  ",\"" + PeopleCollection[ personID  ].FirstName  + "\",\"" + PeopleCollection[ personID  ].LastNameAtBirth + "\",\"" + PeopleCollection[ personID  ].BirthDate + "\",\"" + PeopleCollection[ personID  ].BirthLocation + "\",\"" + PeopleCollection[ personID  ].DeathDate + "\",\"" + PeopleCollection[ personID  ].DeathLocation + "\",\"" + PeopleCollection[ personID  ].WikiTreeID  + "\",\"" + PeopleCollection[ personID  ].GEDmatch + "\"";
      
      for (let i = 0; i < listOfTerminalXAncestors.length ; i++) {
        let whichK = arrayOfggDNAmatrix[j][2].indexOf(i);

        let howMuchX = 0;
        if ( whichK > -1) {   
          
          if (arrayOfggDNAmatrix[j][3] == 'Male') {
            howMuchX =   percentOfTerminalXAncChromeMale[ arrayOfggDNAmatrix[j][4][whichK] ];
            
          } else if (arrayOfggDNAmatrix[j][3] == 'Female') {
            // //console.log("2ndLast" , arrayOfggDNAmatrix[j][6][whichK] , arrayOfggDNAmatrix[j][6][whichK].length - 2, arrayOfggDNAmatrix[j][6][whichK].substr(-3, 1)  );
            //console.log("Female Friend - need to determine if THIS segment " + whichK + " is from Female or Male side", arrayOfggDNAmatrix[j]);
            howMuchX =   percentOfTerminalXAncChromeFemale[ arrayOfggDNAmatrix[j][4][whichK] ];            
            // //console.log("segmentWidth for Girlie is ",segmentWidth, " based on " , percentOfTerminalXAncChromeFemale[ arrayOfggDNAmatrix[j][4][whichK] ]);
          }
          

        }
        thisRow += "," + howMuchX;
      }

      theCSV += thisRow + "\n";

    }
      
    
  

    // SETUP LINK - and AUTO - DOWNLOAD   

    //console.log(theCSV);

    var a = document.createElement("a");

    a.href = window.URL.createObjectURL(new Blob([theCSV], {type: "text/plain"}));
    a.download = "ggDNAmatrix-" + PeopleCollection[AhnenArray[1]].FirstName + PeopleCollection[AhnenArray[1]].LastNameAtBirth +"-" + Date.now() + ".csv";
    a.click();
  }


  function getPeepsDate( rawDate ) {
    //console.log("rawDate:",rawDate);
    let allMonthsCAPS = ["", "JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC", "JAN"];

    if (rawDate.length == 10) {
      // must be in 1964-01-16 format YYYY @ 0 , 01 @5 , 16 @8
      return rawDate.substr(8,2) + " " + allMonthsCAPS[ 1*rawDate.substr(5,2) ] + " " + rawDate.substr(0,4);
    } else {
      return "";
    }
  }


  function loginUsingAlias() {
    let WTID = document.getElementById("aliasWikiTreeID").value;
    console.log("Try to login now using WikiTree ID:", WTID);
    if (WTID > "" && WTID.indexOf("-") > -1) {
      loadMatrixes4Admin(WTID);
      updateButtonBarIconsAndCounters("toggleMode0");
    }


  }





