// NOW inside ggDNAglobals.js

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

function isUp(k) {
  console.log("IsUp",k);
}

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

function removePopup(divName) {
  console.log("HIDING ",divName);
  document.getElementById(divName).style.display = "none";
}

// let PeopleCollection = []; // defined in ggDNAmatrix2.php --> associated list, accessed by WikiTree or GEDcom ID numbers (ie. PeopleCollection[93026836] for Clarke-11007 or PeopleCollection[0123] for GEDcom-0123 )
// let FamilyCollection = []; // associated list for families, those that are imported from a GEDcom file.  index is the F # @F12@ -->  FamilyCollection['12']

// arrayOfggDNAmatrix = [] --> array of all the X Friends (people who are potential sharers of the X-chromosome of the root individual)
// --> Each ARRAY inside the array of X Friends is made up of the following:
// arrayOfggDNAmatrix [ xFriendNumberStartingAt0 ] = [ ID# , WikiTreeOrGEDcomIDname , ArrayOfTerminalXAncestorsIndexes, Gender, AhnenNumbersCorrespondingToTerminalXAncestors, arrayOfID# , 'none' OR pedigree.ToString , GEDmatch Kit #, WikiTreeID]
// arrayOfggDNAmatrix [ xFriendNumberStartingAt0 ] = [ 0   , 1                       , 2                                , 3      ,   4                                       ,     5      ,     6                        ,   7  ,             8 ]
// listOfTerminalXAncestors = []; --> array of all the TERMINAL X Ancestors (the X Ancestors at the top of the food chain, furthest back in time, along each X-Chromosome line)

// percentOfTerminalXAncChromeMale = [];  --> array of % that an ancestor COULD have (if all recombinations were 50% exactly) for MALE descendants - index is the AhnenNumber of the ancestor in question
// percentOfTerminalXAncChromeFemale = []; --> same thing, for FEMALE descendants (amounts inherited are different for male and female, and not all ancestors are contributors)

// arrayOfggDNAmatrixAhnenNums = []; --> an array of AhnenArrays  - one for each X Friend  (Used to compare against the list of Terminal X Ancestors for matches) : 
// NOTE:  Just because there's a match doesn't mean it's an X-Chromosome match - could have a Terminal X Ancestor in your AhnenArray but from a non-X-chromosome related ancestral pathway - so - need to check!!!


// AUGUST 2023 --> change API calls from a series of getDescendants to just TWO getPeople calls - one to go UP the tree (ancestors:), 
// and most importantly, and affecting this file in particular, replace the multitude of getDescendant calls to a single getPeople, with repeated calls if the # returned is 1000, starting at 1001, and so on ...

// THEN ... after ALL the Descendants of the Terminal X Ancestors have been gathered - THEN
// --> Assign them to families (go through and put them in the .Children array of Mother and Father)
// --> Start at the top and work your way down (from Terminal X Ancestors till you run out) - only following X routes - populating ggDNAmatrix array along the way
// --> create AhnenArrays for ggDNAmatrix (NEEDED ?? OR just to track the respective Ahnen#s ??)


// INITIAL BIG FUNCTIONS TO START THE BALL ROLLING !!!! 

// function positionBlocks (for WikiTree)
// function findggDNAmatrix (for GEDcom)



function hideMCard() {
  console.log("hideMCard function called");
}

function createPersonForSVG(thePerson, theX, theY, ahnNum, theStyle = "Full", showDates, personType = "") {
  // console.log("createPersonForSVG", thePerson.Id, personType);
  let displayName = "*";
  let personWidth = 100;
  let personColour = "green";
  let thePersonID = -1;
  if (thePerson && thePerson.Id && thePerson.Id > "") {
    thePersonID = thePerson.Id;
  }

// 1. Full Name
// 2. First Names only
// 3. Living people: Last Names only
// 4. Living people: Initials only
// 5. Living people: 'Living'
    if (!thePerson.IsLiving && thePerson.Id[0] == "T") {
      let thisTesterIndex = currentMatrix.testerCrossReference[thePerson.Id].i;
      thePerson.IsLiving = currentMatrix.details.testerList[thisTesterIndex].testerLiving;
    }

  if (thePerson.IsLiving == true){
    if (document.getElementById("privacyRadio1").checked) {
      // the Style = Full // or maybe SpaceBRs
    } else if (document.getElementById("privacyRadio2").checked) {
      theStyle = "First";
    } else if (document.getElementById("privacyRadio3").checked) {
      theStyle = "Last";
    } else if (document.getElementById("privacyRadio4").checked) {
      theStyle = "ABC";
    } else if (document.getElementById("privacyRadio5").checked) {
      theStyle = "Living";
    }
  } else {
    // console.log("NotLiving ?" , thePerson.RealName, thePerson.LastNameAtBirth, thePerson);

  }


  if (ahnNum % 2 == 0) {
    personColour = "blue";
  } else if (ahnNum > 1) {
    personColour = "red";
  } else if (ahnNum == 1) {
    if (thePerson.Gender && thePerson.Gender == "Male") {
        personColour = "blue";
    } else if (thePerson.Gender && thePerson.Gender == "Female") {
        personColour = "red";
    }
    if (theStyle == "ABC") {
      // theX = Math.max(0, theX - 33);
    }
    theStyle = "Full";
  }

  if (thePerson && thePerson.Gender && thePerson.Gender.length > 0) {
    if (thePerson.Gender && thePerson.Gender[0] == "M") {
        personColour = "blue";
    } else if (thePerson.Gender && thePerson.Gender[0] == "F") {
        personColour = "red";
    }
  }

  if (thePerson && thePerson.RealName && thePerson.LastNameAtBirth){
    if (theStyle == "Full" || theStyle == "SpaceBRs" ){
      displayName = thePerson.RealName + "<BR/>" + thePerson.LastNameAtBirth;
    } else if (theStyle == "First"){
      displayName = thePerson.RealName ;
    } else if (theStyle == "Last"){
      displayName =  thePerson.LastNameAtBirth;
    } else if (theStyle == "ABC"){
      displayName = thePerson.RealName[0] + thePerson.LastNameAtBirth[0];
      personWidth = 34;
      // theX = Math.max(0, theX - 33);
    } else {
      displayName = thePerson.RealName[0] + thePerson.LastNameAtBirth[0];
      personWidth = 34;
    }
  } else if (thePerson && thePerson.RealName && theStyle == "SpaceBRs"){
      displayName = thePerson.RealName.replace(" ","<BR/>");
  } else {
    displayName = thePerson.RealName + "<BR/>" + thePerson.LastNameAtBirth;
  }

  if (theStyle == "Living" && thePerson.IsLiving) {
    displayName = "Living";
    personWidth = 75;
    theX = Math.max(0, theX + 10);
  }

  displayName = "<B>" + displayName + "</B>";
  if (showDates == true) {
    if (thePerson && (thePerson.BirthDate || thePerson.DeathDate)){

      displayName += "<BR/>";

      if (theStyle == "ABC"){
          personWidth = 50;
        }

      if (thePerson.BirthDate && thePerson.DeathDate && thePerson.BirthDate.length >=4 && thePerson.DeathDate.length >=4){
        let BirthYear = thePerson.BirthDate.substring(0,4);
        let DeathYear = thePerson.DeathDate.substring(0,4);
        if (BirthYear == "0000" && DeathYear == "0000") {
          displayName += "?";
        } else if (BirthYear == "0000" ) {
          displayName += "? - " + DeathYear;
        } else if (DeathYear == "0000" ) {
          displayName += BirthYear + "- ?";
        } else {
          displayName += BirthYear + "-" + DeathYear;
        }

      } else if (thePerson.BirthDate && thePerson.BirthDate.length >=4 ){
        let BirthYear = thePerson.BirthDate.substring(0,4);
        
        if (BirthYear == "0000") {
          displayName += "?";
        } else {
          displayName += "b. " + BirthYear ;
        }
      } else if (thePerson.DeathDate && thePerson.DeathDate.length >=4 ){
        
        let DeathYear = thePerson.DeathDate.substring(0,4);
        if (DeathYear == "0000" ) {
          displayName +=  "?";
        } else {
          displayName +=  "d. " + DeathYear;
        }
      } else {
        displayName += "?";
      }



    }
  }

  let boxColour = "white";
  if (personType == "ancestor") {
    boxColour = "lightgoldenrodyellow";
  } else if (personType == "tester") {
    boxColour = "LightCyan";
  }

  let eyeImageCode = "";
  if (personType == "tester" && currentMatrix.currentModeNum == 10) {
    eyeImageCode = `<img id=testerEye` + thePersonID + ` src="/apps/clarke11007/pix/ggDNAmatrix/eyeOpen.png" width="20px" style="float:right;" onclick="toggleTesterEye('` + thePersonID + `');">`;
    console.log("toggleTester EyeMakeup:" , thePersonID, thePeopleList[thePersonID]['eyeOpen']);
    if (thePeopleList[thePersonID]['eyeOpen'] == false) {
      eyeImageCode = eyeImageCode.replace("Open","Closed");
    } else {
      thePeopleList[thePersonID]['eyeOpen'] = true;
    }
  }

  let thePersonSVG = `<g  id="gPerson` + thePersonID + `" class="person ancestor" transform="translate(` + theX + "," + theY + `)">
                        <foreignObject id="foreignObj` + thePersonID + `" width="` + personWidth + `" height="50" x="0" y="-16" style="overflow: visible;">
                          <div> ` + eyeImageCode + `
                            <div onclick='showPersonPopup("` + thePersonID + `");' id="wedgeBoxFor`+ ahnNum +`" class="box staticPosition" style="background-color: ` + boxColour + ` ; text-align:center;  border:1; cursor:pointer; padding: 0px; border: ` + personColour + ` solid 2px; border-radius:15px;" title="Click to show/hide Person Pop-up">
                              <div id="nameDivFor`+ ahnNum +`" class="name fontArial" style="font-size: 14px;">` + displayName + `</div>
                            </div>
                          </div>
                        </foreignObject></g>`;

  // console.log("Creating Person SVG:", displayName , theStyle, "for", thePerson);
  return thePersonSVG;
}

function toggleTesterEye ( ID ) {
  console.log("toggleTesterEye", ID);
  let eyeIMG = document.getElementById("testerEye" + ID);
  let thePerson = thePeopleList[ID];
  if (eyeIMG) {
    if (eyeIMG.src.indexOf("Open") > -1) {
      eyeIMG.src = eyeIMG.src.replace("Open","Closed");
      if (thePerson) {
        thePerson['eyeOpen'] = false;
      }
    } else {
      eyeIMG.src = eyeIMG.src.replace("Closed","Open");
      if (thePerson) {
        thePerson['eyeOpen'] = true;
      }
    }
  }
  if (currentMatrix.currentModeNum == 10){
    toggleMode('toggleMode10');
  }
}

function isEyeOpen( ID ) {
  if (thePeopleList[ID] && thePeopleList[ID]['eyeOpen'] && thePeopleList[ID]['eyeOpen'] == true) {
    return true;
  } else {
    return false;
  }
}


/*  CLASSES NEEDED

id="mydiv" 
id=popupDivIMG 
id=popupDivNameAtag 
id=popupDivURL4fanchart 
id=popupDivURL4descendants 
id=popupDivURL4superbig 
id=popupDivWikiTreeID
id=popupDivCopyButton 
popupDivVITALbirth
popupDivVITALdeath

*/

let currentPersonPopup = "";

function showPersonPopup(theID) {
  console.log("Popping up right now! :  #",theID);

  if (document.getElementById("mydiv").style.display && document.getElementById("mydiv").style.display == "revert" && theID == currentPersonPopup) {
    document.getElementById("mydiv").style.display = "none";
    return;
  }

  currentPersonPopup = theID;


  let isWikiTreer = false;
  if (thePeopleList[theID]) {
    isWikiTreer = true;
  } else {
    theID = "T" + theID;
  }
  if (thePeopleList[theID]) {

    console.log(thePeopleList[theID].RealName,thePeopleList[theID].LastNameAtBirth);


    if (thePeopleList[theID].PhotoData && thePeopleList[theID].PhotoData.url && thePeopleList[theID].PhotoData.url > "") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com" + thePeopleList[theID].PhotoData.url;

    } else if (thePeopleList[theID].Gender) {
      if (thePeopleList[theID].Gender[0] == "M") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/male.gif";
      } else if (thePeopleList[theID].Gender[0] == "F") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/female.gif";
      } 
    } else {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/no-gender.gif";
      
    }

    document.getElementById("popupDivNameAtag").innerText = thePeopleList[theID].RealName + " "  + thePeopleList[theID].LastNameAtBirth;

    let birthHTML = "<B>b. ";
    let deathHTML = "";

    let extraTestingHTML = "";

    // hide/show the Tree Apps icons based on whether a WikiTree Member or not
    $(".tree-links").map(function() { this.style.display = isWikiTreer == false ? "none" : "revert" ; });

    if (theID[0] == "O" || theID[0] == "T" || isWikiTreer == false) {
      console.log("THIS IS AN OTHER PERSON ... don't show any WIKITREE related stuff");
      document.getElementById("popupDivIMG").href = "";
      document.getElementById("popupDivWikiTreeID").innerText = "none";
      document.getElementById("popupDivNameAtag").href = "";
      document.getElementById("popupDivCopyButton").style.display = "none";
    } else {

        document.getElementById("popupDivCopyButton").style.display = "revert";

        document.getElementById("popupDivWikiTreeID").innerText = thePeopleList[theID].Name;
        document.getElementById("popupDivIMG").href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
        document.getElementById("popupDivCopyButton").setAttribute("data-copy-text",thePeopleList[theID].Name);

        document.getElementById("popupDivNameAtag").href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
        

        let TreeAppsURLstarter = "https://www.wikitree.com/apps/"+WikiTree_UserName1+"#name="+thePeopleList[theID].Name+"&view=";

        let treeAppsList = ["fanchart","descendants","superbig"];
        for (var i = 0; i < treeAppsList.length; i++) {
          document.getElementById("popupDivURL4" + treeAppsList[i] ).href = TreeAppsURLstarter + treeAppsList[i];
        }

        
        let birthDateAdded = false;
        if (thePeopleList[theID].BirthDate && thePeopleList[theID].BirthDate > "") {
          birthHTML += thePeopleList[theID].BirthDate;
          birthDateAdded = true;
        } else if (thePeopleList[theID].BirthDateDecade && thePeopleList[theID].BirthDateDecade > "") {
          birthHTML += thePeopleList[theID].BirthDateDecade;
          birthDateAdded = true;
        }
        birthHTML += "</B>";
        if (thePeopleList[theID].BirthLocation && thePeopleList[theID].BirthLocation > "") {
          if (birthDateAdded) {
            birthHTML += ", ";
          }
          birthHTML += thePeopleList[theID].BirthLocation;
        }
          

        
        let deathDateAdded = false;
        if (thePeopleList[theID].DeathDate && thePeopleList[theID].DeathDate > "") {
          deathHTML = "<B>d. " + thePeopleList[theID].DeathDate + "</B>";
          deathDateAdded = true;
        } else if (thePeopleList[theID].DeathDateDecade && thePeopleList[theID].DeathDateDecade > "") {
          deathHTML += "<B>d. " + thePeopleList[theID].DeathDateDecade+ "</B>";      
          deathDateAdded = true;
        }


        if (thePeopleList[theID].DeathLocation && thePeopleList[theID].DeathLocation > "") {
          if (deathDateAdded) {
            deathHTML += ", ";
          } else {
            deathHTML = "<B>d. </B>";
          }
          deathHTML += thePeopleList[theID].DeathLocation;
        }

        // SEARCH to see if this person is in fact a Tester

        console.log("Checking for ID", theID);
        if (currentMatrix.testerCrossReference[theID] ) {
            console.log("Checking for ID - inside if", theID);
          let theTesterI = currentMatrix.testerCrossReference[theID].i;
            console.log("Checking for ID - inside if", theTesterI);
            console.log("Checking for ID - inside if", currentMatrix.details.testerList[theTesterI]);
          if (currentMatrix.details.testerList[theTesterI] && currentMatrix.details.testerList[theTesterI].testerWTNum == theID) {
            console.log("Checking for ID - inside the inside if", theID);              

              if (currentMatrix.details.testerList[theTesterI].testerHaploMT > "") {
                extraTestingHTML += "mtDNA Haplogroup: <SPAN style='color:red; font-weight:bold;'>" + currentMatrix.details.testerList[theTesterI].testerHaploMT + "</SPAN><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerHaploY > "") {
                extraTestingHTML += "Y DNA Haplogroup: <SPAN style='color:blue; font-weight:bold;'>" + currentMatrix.details.testerList[theTesterI].testerHaploY + "</SPAN><BR/>";
              }

              let theKitNumsHTML = "";
              if (currentMatrix.details.testerList[theTesterI].testerGEDmatch > "") {
                theKitNumsHTML += "GEDmatch Kit #: <A target=_blank href='https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + currentMatrix.details.testerList[theTesterI].testerGEDmatch + "'>" + currentMatrix.details.testerList[theTesterI].testerGEDmatch + "</A><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerMitoYmtKit > "") {
                theKitNumsHTML += "mitoYDNA.org mtDNA Kit #: <A target=_blank href='https://www.mitoydna.org/public/mtKit?MtyID=" + currentMatrix.details.testerList[theTesterI].testerMitoYmtKit + "'>" + currentMatrix.details.testerList[theTesterI].testerMitoYmtKit + "</A><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerMitoYyKit > "") {
                theKitNumsHTML += "mitoYDNA.org mtDNA Kit #: <A target=_blank href='https://www.mitoydna.org/public/YKit?MtyID=" + currentMatrix.details.testerList[theTesterI].testerMitoYyKit + "'>" + currentMatrix.details.testerList[theTesterI].testerMitoYyKit + "</A><BR/>";
              }

              if (extraTestingHTML > "" && theKitNumsHTML > "") { extraTestingHTML += "<BR>";}
              extraTestingHTML += theKitNumsHTML;

              extraTestingHTML += "<BR><label><input onclick='showRelatedWikiTreeTesters("+theID+");' type=checkbox id=showRelatedWikiTreeTestersCheckBox value=1>show related WikiTree Testers</label><BR><DIV id=showRelatedWikiTreeTestersDIV></DIV>";

              // extraTestingHTML += "<BR>dx: <input class=small id=TesterDX type=text size=5><BR>dy: <input class=small id=TesterDY type=text size=5><BR><button class=small onclick=updateDXDY(" + theID + ");>Update DX/DY</button>";

          }
        } else if (currentMatrix.ancestorCrossReference[theID] ) {
          console.log("ADD ANCESTOR INFO HERE !!!!", theID);
          let theAncestorI = currentMatrix.ancestorCrossReference[theID].i;
          let thisTestersAncestorMatches = currentMatrix.details.ancestorList[theAncestorI].testerMatches;
          let ancestorName = currentMatrix.details.ancestorList[theAncestorI].ancestorName;

          if (thisTestersAncestorMatches){


          for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
            console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
            if (thisTestersAncestorMatches[i] && thisTestersAncestorMatches[i].length > 0) {

              for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
                console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
                let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
                let testerNum = i;
                let testerName = currentMatrix.details.testerList[testerNum].testerName;
                if (ahnNum4Ancestor) {
                  extraTestingHTML +=  grandAhnNumRelationshipOf(ahnNum4Ancestor) + " of " + testerName  + "<BR/>";
                }

              }

            }

          }
        }

        extraTestingHTML += "<BR><label><input onclick='showRelatedWikiTreeTesters("+theID+");' type=checkbox id=showRelatedWikiTreeTestersCheckBox value=1>show related WikiTree Testers</label><BR><DIV id=showRelatedWikiTreeTestersDIV></DIV>";


      }
    }

    if (extraTestingHTML > "") { extraTestingHTML = "<HR>" + extraTestingHTML;}

    document.getElementById("popupDivVITALbirth").innerHTML = birthHTML;
    document.getElementById("popupDivVITALdeath").innerHTML = deathHTML;
    document.getElementById("popupDivDNAtestInfo").innerHTML = extraTestingHTML;

    document.getElementById("mydiv").style.display = "revert";
  }


}

function updateDXDY( theID ) {
  let TesterDX = 1.0 * document.getElementById("TesterDX").value;
  let TesterDY = 1.0 * document.getElementById("TesterDY").value;
  console.log("Need to update the DX / DY for ", theID, TesterDX , TesterDY);

  let testerI = currentMatrix.testerCrossReference[theID].i;
  currentMatrix.details.testerList[testerI]["dx"] = TesterDX;
  currentMatrix.details.testerList[testerI]["dy"] = TesterDY;
}

async function showRelatedWikiTreeTesters( theID ){
  let doShow = document.getElementById("showRelatedWikiTreeTestersCheckBox").checked;
  console.log("Time to showRelatedWikiTreeTesters for ", theID, " : " , doShow);

  if (!doShow) {
    // document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "" ;
    document.getElementById("showRelatedWikiTreeTestersDIV").style.display = "none" ;
    return;
  }

  document.getElementById("showRelatedWikiTreeTestersDIV").style.display = "revert" ;
  if(thePeopleList[theID] && thePeopleList[theID]['RelatedWikiTreersHTML'] && thePeopleList[theID]['RelatedWikiTreersHTML'] > "") {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = thePeopleList[theID]['RelatedWikiTreersHTML'] ;
    return;
  }

  let theObj = await getDNAtestsArrayObject(theID);
  console.log(theObj);

  let theDIVhtml = "";
  if (theObj.auDNAnum > 0) {
      theDIVhtml  += "<B>auDNA Relatives</B><BR>" + theObj.auDNATestsList;
  }
  if (theObj.mtDNAnum > 0) {
      theDIVhtml  += "<B>mtDNA Relatives</B><BR>" + theObj.mtDNATestsList;
  }
  if (theObj.yDNAnum > 0) {
      theDIVhtml  += "<B>Y DNA Relatives</B><BR>" + theObj.yDNATestsList;
  }

  if (theDIVhtml > "") {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "<HR>" + theDIVhtml;
  } else {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "" ;
  }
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

let currentMatrixMatchPopup = "";

function showMatchesPopup( matrixIndex ){
  console.log("Show the MATCHES popup for ", matrixIndex);

  if (document.getElementById("matchesDIV").style.display != "none" && matrixIndex == currentMatrixMatchPopup) {
    document.getElementById("matchesDIV").style.display = "none";
    return;
  }

  currentMatrixMatchPopup = matrixIndex;


  for (var tNum = 1; tNum <= 2; tNum++) {
    
    let theTester = currentMatrix.testerCrossReference[ currentDNAtestersTestsCrossMatrix [matrixIndex]["Tester"+tNum+"ID"] ];
    let theID = theTester.WTnum;
    let theTesterInList = currentMatrix.details.testerList[ theTester.i ];

    console.log({theID});
    console.log({theTester});
    console.log({theTesterInList});

    if (!thePeopleList[theID] && theTesterInList.testerType == "O" && !thePeopleList["O" + theID]) {
      // create a record for this person:
      thePeopleList["O" + theID] = {
          RealName : theTesterInList.testerName ,
          LastNameAtBirth : "" ,
          Gender : theTesterInList.testerGender ,
          Id : "O" + theID,
          IsLiving : theTesterInList.testerLiving ,      
       }
      theID = "O" + theID; 

    } else if (!thePeopleList[theID] && theTesterInList.testerType == "O" && thePeopleList["O" + theID]) {
      theID = "O" + theID; 
    } 


    if (thePeopleList[theID]) {
      console.log(thePeopleList[theID].RealName,thePeopleList[theID].LastNameAtBirth);


      if (thePeopleList[theID].PhotoData && thePeopleList[theID].PhotoData.url && thePeopleList[theID].PhotoData.url > "") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com" + thePeopleList[theID].PhotoData.url;

      } else if (thePeopleList[theID].Gender) {
        if (thePeopleList[theID].Gender[0] == "M") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/male.gif";
        } else if (thePeopleList[theID].Gender[0] == "F") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/female.gif";
        } 
      } else {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/no-gender.gif";        
      }

      document.getElementById("matchesDivIMG" + tNum).href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
      // document.getElementById("matchesDivWikiTreeID").innerText = thePeopleList[theID].Name;
      // document.getElementById("matchesDivCopyButton").setAttribute("data-copy-text",thePeopleList[theID].Name);

      document.getElementById("matchesDivNameAtag" + tNum).innerText = thePeopleList[theID].RealName + " "  + thePeopleList[theID].LastNameAtBirth;
      document.getElementById("matchesDivNameAtag" + tNum).href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;

      // let TreeAppsURLstarter = "https://www.wikitree.com/apps/"+WikiTree_UserName1+"#name="+thePeopleList[theID].Name+"&view=";

      // let treeAppsList = ["fanchart","descendants","superbig"];
      // for (var i = 0; i < treeAppsList.length; i++) {
      //   document.getElementById("matchesDivURL4" + treeAppsList[i] ).href = TreeAppsURLstarter + treeAppsList[i];
      // }

      let birthHTML = "<B>b. ";
      let birthDateAdded = false;
      if (thePeopleList[theID].BirthDate && thePeopleList[theID].BirthDate > "") {
        birthHTML += thePeopleList[theID].BirthDate;
        birthDateAdded = true;
      } else if (thePeopleList[theID].BirthDateDecade && thePeopleList[theID].BirthDateDecade > "") {
        birthHTML += thePeopleList[theID].BirthDateDecade;
        birthDateAdded = true;
      }
      birthHTML += "</B>";
      if (thePeopleList[theID].BirthLocation && thePeopleList[theID].BirthLocation > "") {
        if (birthDateAdded) {
          birthHTML += ", ";
        }
        birthHTML += thePeopleList[theID].BirthLocation;
      }
        
      birthHTML += "<br/>";
      console.log({theTester});
      if (theTesterInList.testerHaploMT  && theTesterInList.testerHaploMT  > "") {
        birthHTML += "<span style='color:red; font-weight:bold;'>" + theTesterInList.testerHaploMT  + "</span><BR/>";
      }
      if (theTesterInList.testerHaploY  && theTesterInList.testerHaploY  > "") {
        birthHTML += "<span style='color:blue; font-weight:bold;'>" + theTesterInList.testerHaploY  + "</span><BR/>";
      }
       


      birthHTML += "<br/>";
      document.getElementById("matchesDivVITALbirth" + tNum).innerHTML = birthHTML;
    }

    let DNAtestInfoHTML = listThisPairsMatches( matrixIndex) ;
    document.getElementById("matchesDivDNAtestInfoTD").innerHTML = DNAtestInfoHTML;

   let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
   let numOfMatches = 0;
   let areNoneText = "";
   if (thisPairsMatches) {
      numOfMatches = thisPairsMatches.auDNAnum +  thisPairsMatches.mtDNAnum +  thisPairsMatches.yDNAnum ;
   }
   if (numOfMatches == 0) {
    areNoneText = "There is no ";
   }
    document.getElementById("matchesDIVaddS").innerText = (numOfMatches > 1 ? "es" : "") ;
    document.getElementById("matchesDIVareNone").innerText = areNoneText;
  
    // document.getElementById("matchesDivVITALdeath").innerHTML = deathHTML;
    if (document.getElementById("matchesDIV").style.display == "none") {
      document.getElementById("matchesDIV").style.top = "500px";
    }
    document.getElementById("matchesDIV").style.display = "revert";
  }

}

function drawFullPedigree( testerNum , numGens, maxWidth) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = maxWidth;
  let svgHeight = 900;
  let theStyle = "ABC";
  let theDirection = "NWNE";
  let showDates = document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  currentSettings.FullPedigree.numGens = numGens;
  currentSettings.FullPedigree.showDates = showDates;

  for (var i = 0; i < document.getElementsByName("nameFormat").length; i++) {
    if (document.getElementsByName("nameFormat")[i].checked == true) {
      theStyle = document.getElementsByName("nameFormat")[i].value;
      break;
    }
  }

  currentSettings.FullPedigree.nameFormat = theStyle;

  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.FullPedigree.directionFormat = theDirection;

  if (theStyle == "ABC") {
    personWidth = 34;
    if (showDates == true) {
      personWidth = 50;
    }
  }

  let ahnenPositions = [];

  for (var i = 1; i < 2**(numGens+1); i++) {
    let theIDnum = testerAhnentafels[testerNum][i];
    let genNum = Math.floor(Math.log2(i));
    let placeNum = i - 2**genNum;

    let placeNumDX = 0; // 0 = LEFT ALIGNED Pedigree Chart which is what we want if using ↑↗ Orientation (UpNE)
    if (theDirection == "NWNE") {
      placeNumDX = Math.max(0, 2**(numGens - 1 - genNum) - 0.5 );
    } else if (theDirection == "NWUp") {
      placeNumDX = Math.max(0, 2**(numGens - genNum) - 1 );
    }

    let theX = 10 + svgWidth * (placeNum ) / (2**(genNum)) + svgWidth * (placeNumDX ) / (2**(numGens));
    let theY = 50 + 100 * (numGens) - 100 * genNum;
    ahnenPositions[i] = {x:theX + personWidth/2 , y:theY};

    if (thePeopleList[theIDnum]){
        let thePerson = thePeopleList[theIDnum];
        console.log( i, genNum, placeNum, thePerson.RealName + " " + thePerson.LastNameAtBirth, placeNumDX);
        fullPedigreeSVG += createPersonForSVG(thePerson, theX, theY, i , theStyle, showDates) ;
      }
  }

  for (var i = 1; i < 2**(numGens); i++) {
    let theIDnum_i = testerAhnentafels[testerNum][i];
    let theIDnum_2i = testerAhnentafels[testerNum][2*i];
    let theIDnum_2i1 = testerAhnentafels[testerNum][2*i+1];
    if (ahnenPositions[i] && ahnenPositions[2*i] && thePeopleList[theIDnum_i] && thePeopleList[theIDnum_2i]) {
      fullPedigreeLinesSVG += '<polyline points="'+ ahnenPositions[i].x + "," + ahnenPositions[i].y + " " + ahnenPositions[2*i].x + "," + ahnenPositions[2*i].y +'" fill="blue" stroke="blue"></polyline>';
    }
    if (ahnenPositions[i] && ahnenPositions[2*i + 1] && thePeopleList[theIDnum_i] && thePeopleList[theIDnum_2i1]) {
      fullPedigreeLinesSVG += '<polyline points="'+ ahnenPositions[i].x + "," + ahnenPositions[i].y + " " + ahnenPositions[2*i + 1].x + "," + ahnenPositions[2*i + 1].y +'" fill="red" stroke="red"></polyline>';
    }
  }

  document.getElementById("mainDisplaySVG").innerHTML = fullPedigreeLinesSVG + fullPedigreeSVG;
}



function drawSelectedPedigree( testerNum ) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "bottom";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  currentSettings.SelectedPedigree.directionFormat = "bottom";
  


  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = currentMatrix.details.testerList[testerNum].ancestorMatches;
  let thisTestersAncestorMatchesNum = currentMatrix.details.testerList[testerNum].ancestorMatchesNum;

  if (currentSettings.SwapOrders[4].bottom.length == 0) {
    currentSettings.SwapOrders[4].bottom = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25];
  }

  let theAncestorOrderArray = currentSettings.SwapOrders[4].bottom;
  let buildingArrayToUse = [];

  console.log("drawSelectedPedigree:", currentMatrix.details.testerList[testerNum].testerName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});
  console.log({theAncestorOrderArray});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  let ahnenPaths = [];
  let ahnenPathwards = [];
  let uniquePeoplePerLevel = [];

  uniqueConnectors = [];

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // STEP 1 : Collect ALL of the various paths from the ONE TESTER to ALL OF THEIR SHARED ANCESTORS (possibly MULTIPLE per ancestor) PATHS OF CONNECTION

  for (var thisOrderedAhnNum = 0; thisOrderedAhnNum < thisTestersAncestorMatches.length; thisOrderedAhnNum++) {
    let theOrderedAhnNumToMatch = theAncestorOrderArray[thisOrderedAhnNum];
    let i = theOrderedAhnNumToMatch;
    // for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
      // console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
      if (thisTestersAncestorMatches[i].length > 0) {


        for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
          // console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
          let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
          if (ahnNum4Ancestor) {
            // console.log("GOING to go from DNA Tester # ",testerNum,"to Ancestor #",i,currentMatrix.details.ancestorList[i].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
            console.log("GOING to go from DNA Tester # ",testerNum,"to Ancestor #",i,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);


            let currAhnNum = ahnNum4Ancestor;
            let currentPath = [ahnNum4Ancestor];
            let currentPathward = [ahnNum4Ancestor];
            let halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
            while (currAhnNum > 1) {
              currAhnNum = Math.floor(currAhnNum / 2);
              currentPath.unshift(currAhnNum);
              currentPathward.push(currAhnNum);

              let thisConnection = testerAhnentafels[testerNum][currAhnNum] + halfConnection;
              if (uniqueConnectors.indexOf(thisConnection) == -1){
                uniqueConnectors.push(thisConnection);
              }
              halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
            }

            // console.log("GOING to go like this: ", currentPath);
            ahnenPaths.push(currentPath);
            ahnenPathwards.push(currentPathward);

            if (buildingArrayToUse && buildingArrayToUse.indexOf(theOrderedAhnNumToMatch) == -1) {buildingArrayToUse.push(theOrderedAhnNumToMatch);}
          }
        }
      
    }
  }

  // in drawSelectedPedigree
  // BUILDING ARRAY only collects the USEFUL Ancestor numbers, and puts them in the key positions, then tacks on the others at the end
  for (var n = 0; n < 25; n++) {
    if (buildingArrayToUse && buildingArrayToUse.indexOf(n) == -1) {buildingArrayToUse.push(n);}
  }
  if (buildingArrayToUse) {
    currentSettings.SwapOrders[4].bottom = buildingArrayToUse;
    console.log({buildingArrayToUse});
  }


  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

  
  // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements
    let thePeoplePaths = [];

    for (var p = 0; p < theNumOfPaths; p++) {
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
    }

    console.log({thePeoplePaths});

    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {testerNum:testerNum});
}    

function drawSelectedDescendancy( ancNum ) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "bottom";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  currentSettings.SelectedPedigree.directionFormat = "bottom";
  


  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = currentMatrix.details.ancestorList[ancNum].testerMatches;
  let thisTestersAncestorMatchesNum = currentMatrix.details.ancestorList[ancNum].testerMatchesNum;

  console.log("drawSelectedPedigree:", currentMatrix.details.ancestorList[ancNum].ancestorName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  let ahnenPaths = [];
  let ahnenPathwards = [];
  let testerForAhnens = [];
  let uniquePeoplePerLevel = [];

  uniqueConnectors = [];

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // STEP 1 : Collect ALL of the various paths from ALL TESTERS to the SELECTED SHARED ANCESTORS (possibly MULTIPLE per tester) PATHS OF CONNECTION

  for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
    console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
    if (thisTestersAncestorMatches[i] && thisTestersAncestorMatches[i].length > 0) {

      for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
        console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
        let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
        let testerNum = i;
        if (ahnNum4Ancestor) {
          // console.log("GOING to go from DNA Tester # ",testerNum,"to Ancester #",i,currentMatrix.details.ancestorList[i].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
          console.log("GOING to go from DNA Tester # ",testerNum,"to Ancester #",i,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);


          let currAhnNum = ahnNum4Ancestor;
          let currentPath = [ahnNum4Ancestor];
          let currentPathward = [ahnNum4Ancestor];
          let halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
          while (currAhnNum > 1) {
            currAhnNum = Math.floor(currAhnNum / 2);
            currentPath.unshift(currAhnNum);
            currentPathward.push(currAhnNum);

            let thisConnection = testerAhnentafels[testerNum][currAhnNum] + halfConnection;
            if (uniqueConnectors.indexOf(thisConnection) == -1){
              uniqueConnectors.push(thisConnection);
            }
            halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
          }

          console.log("GOING to go like this: ", currentPath);
          ahnenPaths.push(currentPath);
          ahnenPathwards.push(currentPathward);
          testerForAhnens.push(testerNum);
        }
      }
    }
  }

  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

    // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements

    let thePeoplePaths = [];

    for (var p = 0; p < theNumOfPaths; p++) {
      let testerNum = testerForAhnens[p];
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
    }

    console.log({thePeoplePaths});
  
    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {ancNum:ancNum});
}    

function drawAllConnectionsWithTesterInnerLinks() {
    drawAllConnections(true);
}

function drawAllConnections( includeTesterInnerLinks = false) {  

  updateLinksToSharedAncestors();

  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "top";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  
  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = [] ; //currentMatrix.details.ancestorList[ancNum].testerMatches;
  let thisTestersAncestorMatchesNum = 0 ; //currentMatrix.details.ancestorList[ancNum].testerMatchesNum;
  let testerForAhnens = [];
  console.log({theDirection});

  let maxAtoUse = currentMatrix.details.ancestorList.length;
  let maxTtoUse = currentMatrix.details.testerList.length;
  let orderArayToUse = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
  let orderTrayToUse = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
  let buildingArayToUse = [];
  let buildingTrayToUse = [];

  let theMaxForVarToUse = Math.max(maxAtoUse, maxTtoUse);
  
  console.log({theMaxForVarToUse});
  uniqueConnectors = []; // RESET default - global variable

  // SETUP the orderArayToUse --> ORDER of the ANCESTORS - which are displayed and swappable in (testers at the) BOTTOM configuration
    if (currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom.length == 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom = orderArayToUse; // use default orderArayToUse if not defined yet
    } else {
      // use custom order if it is defined
      orderArayToUse = currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom;
    }

  // SETUP the orderTrayToUse --> ORDER of the TESTERS - which are displayed and swappable in (testers at the) TOP configuration
    if (currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection].length == 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection] = orderTrayToUse; // use default orderTrayToUse if not defined yet
    } else {
      // use custom order if it is defined
      orderTrayToUse = currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection];
    }
    
    console.log({orderArayToUse});
    console.log({orderTrayToUse});

  // SETUP the Primary and Secondary Sort criteria
  // Default : "bottom" - sort by ANCESTORS then TESTERS ... 
  let primarySortNumMax = maxAtoUse;  
  let secondarySortNumMax = maxTtoUse;  

  let ahnenPaths = [];
  let ahnenPathwards = [];

  let ancestorIsAlsoDescendantTooArray = [];
  for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
    let foundParent = false;
    for (var j = 0; j < currentMatrix.details.ancestorList.length; j++) {
      if (currentMatrix.details.ancestorList[i] && currentMatrix.details.ancestorList[j] && thePeopleList[ currentMatrix.details.ancestorList[i].ancestorWTNum ] &&  thePeopleList[ currentMatrix.details.ancestorList[i].ancestorWTNum ].Father == currentMatrix.details.ancestorList[j].ancestorWTNum ) {
        foundParent = true;
        break;
      } else if (currentMatrix.details.ancestorList[i] && currentMatrix.details.ancestorList[j] && thePeopleList[ currentMatrix.details.ancestorList[i].ancestorWTNum ] &&  thePeopleList[ currentMatrix.details.ancestorList[i].ancestorWTNum ].Mother == currentMatrix.details.ancestorList[j].ancestorWTNum ) {
        foundParent = true;
        break;
      }
    }
    ancestorIsAlsoDescendantTooArray[i] = foundParent;
  }

  console.log({ancestorIsAlsoDescendantTooArray});
  
  // if (theDirection == "bottom") {

    for (var thePrime = 0; thePrime < theMaxForVarToUse; thePrime++) {
    for (var theSecond = 0; theSecond < theMaxForVarToUse; theSecond++) {
      // DEFAULT  if (theDirection == "bottom")
      let aNum = orderArayToUse[thePrime];
      let tNum = orderTrayToUse[theSecond];

      if (theDirection == "top") {
        tNum = orderTrayToUse[thePrime];
        aNum = orderArayToUse[theSecond];
      }

      if (ancestorIsAlsoDescendantTooArray[aNum]) {
        continue; // SKIP this record, since we can get the same info from this ancestor's ancestor
      }

      // for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
        if (currentMatrix.details.ancestorList[aNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length > 0) { 
          // A TESTER MATCH for THIS ANCESTOR exists - AND - the LENGTH > 0
          // So .... we have to CYCLE THROUGH this Array (could be / usually is of length 1, a single path, but COULD be multipaths to the same ancestor)         
            for (var i = 0; i < currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length; i++) {
              let ahnNum4Ancestor = currentMatrix.details.ancestorList[aNum].testerMatches[tNum][i];

              if (ahnNum4Ancestor && ahnNum4Ancestor > 1) {
                // Found a VALID match with a valid AhnenNumber Path

                // Let's make sure we record these A and T numbers in the Aray and Tray arrays
                if (buildingArayToUse.indexOf(aNum) == -1) {buildingArayToUse.push(aNum);}
                if (buildingTrayToUse.indexOf(tNum) == -1) {buildingTrayToUse.push(tNum);}

                console.log("GOING to go from DNA Tester # ",tNum,"to Ancester #",aNum,currentMatrix.details.ancestorList[aNum].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
                
                let currAhnNum = ahnNum4Ancestor;  
                let currentPath = [ahnNum4Ancestor];
                let currentPathward = [ahnNum4Ancestor];

                let halfConnection = "-" + testerAhnentafels[tNum][currAhnNum];
                while (currAhnNum > 1) {
                  currAhnNum = Math.floor(currAhnNum / 2);
                  currentPath.unshift(currAhnNum);
                  currentPathward.push(currAhnNum);

                  let thisConnection = testerAhnentafels[tNum][currAhnNum] + halfConnection;
                  if (uniqueConnectors.indexOf(thisConnection) == -1){
                    uniqueConnectors.push(thisConnection);
                  }
                  halfConnection = "-" + testerAhnentafels[tNum][currAhnNum];
                }

                // console.log("GOING to go like this: ", currentPath);
                ahnenPaths.push(currentPath);
                ahnenPathwards.push(currentPathward);
                testerForAhnens.push(tNum);
                
                thisTestersAncestorMatchesNum++;
              } // end if (ahnNum4Ancestor ..)


            } // end for (var i)
          } // end if (currentMatrix.details)

           
          
        } // end for theSecond
      } // end for thePrime
    

    // in drawAllConnections
    // BUILDING ARRAY only collects the USEFUL Ancestor numbers, and puts them in the key positions, then tacks on the others at the end
    for (var n = 0; n < 25; n++) {
      if (buildingArayToUse && buildingArayToUse.indexOf(n) == -1) {buildingArayToUse.push(n);}
      if (buildingTrayToUse && buildingTrayToUse.indexOf(n) == -1) {buildingTrayToUse.push(n);}
    }
    if (buildingArayToUse && theDirection == "bottom") {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom = buildingArayToUse;
      console.log({buildingArayToUse});
    }
    if (buildingTrayToUse && theDirection == "top") {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].top = buildingTrayToUse;
      console.log({buildingTrayToUse});
    }


  // } else {
  //     for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
  //       for (var aNum = 0; aNum < currentMatrix.details.ancestorList.length; aNum++) {
  //       if (currentMatrix.details.ancestorList[aNum].testerMatches[tNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length > 0) {
  //         if (!thisTestersAncestorMatches[tNum]) {
  //           console.log("using tNum = ", tNum);
  //           thisTestersAncestorMatches[tNum] = currentMatrix.details.ancestorList[aNum].testerMatches[tNum];
  //           thisTestersAncestorMatchesNum = currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length;
  //         } else {
  //           console.log("using tNum = ", tNum);
  //           for (var i = 0; i < currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length; i++) {
  //             thisTestersAncestorMatches[tNum].push(currentMatrix.details.ancestorList[aNum].testerMatches[tNum][i]);
  //             thisTestersAncestorMatchesNum++;
  //           }
  //         }
  //         // let testerNum = i;
  //         // testerForAhnens.push(tNum);
  //       }
  //     }
  //   }

  // }

  console.log("FOUND ", thisTestersAncestorMatches.length, "matches");
  console.log("FOUND ", thisTestersAncestorMatchesNum, "matches");


  // console.log("drawSelectedPedigree:", currentMatrix.details.ancestorList[ancNum].ancestorName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  

  let uniquePeoplePerLevel = [];
  

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

    // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements

    let thePeoplePaths = [];

    let maxNumInPaths = 0;
    for (var p = 0; p < theNumOfPaths; p++) {
      let testerNum = testerForAhnens[p];
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
        maxNumInPaths = Math.max(maxNumInPaths, thePeoplePaths[p].length);
    }

    console.log({maxNumInPaths});

     if (includeTesterInnerLinks == true /*&& theDirection == "bottom"*/) {
      // PAD OUT the People Paths so that the DNA Testers are ALL at the bottom
      for (var p = 0; p < theNumOfPaths; p++) {
        // console.log("check path length:", p, thePeoplePaths[p].length, " vs ", maxNumInPaths);
        if (thePeoplePaths[p].length < maxNumInPaths) {
          let currLength = thePeoplePaths[p].length;
          let endOfLine = thePeoplePaths[p][currLength - 1];
          for (var q = currLength - 1; q < maxNumInPaths - 1; q++) {
            // console.log("set # ",q," to -1");
            thePeoplePaths[p][q] = -1;
          }
          thePeoplePaths[p][maxNumInPaths - 1] = endOfLine;
          // console.log("set # ",(maxNumInPaths - 1)," to ",endOfLine);
        }
      }
    }


    // thePeoplePaths.sort();
    thePeoplePaths = sortArrayBySecondInCommand( thePeoplePaths ) ;

    console.log({thePeoplePaths});
  
    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {includeTesterInnerLinks:includeTesterInnerLinks, theDirection:theDirection, maxNumInPaths:maxNumInPaths});

    if (includeTesterInnerLinks == false){
      document.getElementById("AllConnectionsH2").innerHTML = "All Connections from Shared Ancestors to DNA Testers";
    } else {
      document.getElementById("AllConnectionsH2").innerHTML = "The Genetic Genealogy DNA Matrix for<BR><B>" + currentMatrix.name + "</B>";
    }
    document.getElementById("demoDisplayImgTABLE").style.display = "none";
}    



function drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths, paramsObject ){
  console.log("drawSelectedFamilyTreeFromAhnenPaths",thePeoplePaths, paramsObject);
    let fullPedigreeSVG = "";
    let fullPedigreeLinesSVG = "";
    let fullPedigreeLabelsSVG= "";

    let svgWidth = 900; //maxWidth;
    let svgHeight = 900;
    let theStyle = "Full";  
    let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
    let personWidth = 100;


    let testerNum = paramsObject.testerNum;
    let ancNum = paramsObject.ancNum;
    let includeTesterInnerLinks = paramsObject.includeTesterInnerLinks;
    let theDirection = paramsObject.theDirection;
    let maxNumInPaths = paramsObject.maxNumInPaths;

    let theNumOfPaths = thePeoplePaths.length;    
    let peoplePerLevel = [];    

    if (!maxNumInPaths){
      console.log("LOOKY HERE: ", {maxNumInPaths});
      maxNumInPaths = 0;
      for (var i = 0; i < thePeoplePaths.length; i++) {
        maxNumInPaths = Math.max(maxNumInPaths, thePeoplePaths[i].length);
      }
    } else {
      console.log("Look @ ", {maxNumInPaths});
      for (var i = 0; i < thePeoplePaths.length; i++) {
          console.log("Looks at this path: " , {i} , thePeoplePaths[i].length , thePeoplePaths[i] );
        if (maxNumInPaths < thePeoplePaths[i].length) {
          console.log("Looks like we have an EXTRA LONG path: " , {i} , thePeoplePaths[i] );
        }
      }
    }
  // STEP 3 : Goal 1 :  Assign each of the people to their own level, so we can see all the people at the same level

  // STEP 3 : Goal 2 :  Ensure that each unique person is only on ONE level (they can be on the same level multiple times, for now)
  //  ...     If there is a conflict, then move all occurrences to the HIGHER level 
  //  ...     - and - for the one(s) that had to be moved, adjust all of that level's subsequent entries higher

    console.log("Step 3 start", peoplePerLevel);

    for (var p = 0; p < theNumOfPaths; p++) {
      for (var i = 0; i < thePeoplePaths[p].length; i++) {
        // console.log("for p:",p,"i:",i, "length:", peoplePerLevel.length);
        let thisPersonID = thePeoplePaths[p][i];
        // Goal 2 :  Ensure that each unique person is only on ONE level (they can be on the same level multiple times, for now)
        // CHECK for thisPersonID in OTHER paths, to see if they exist at a higher plane than the current one (p)
        let maxLevelForThisPersonID = i;
        for (var q = 0; q < theNumOfPaths; q++) {
          let whereThisPersonID = thePeoplePaths[q].indexOf(thisPersonID);
          maxLevelForThisPersonID = Math.min(maxNumInPaths - 1, Math.max(maxLevelForThisPersonID, whereThisPersonID));
        }
        if (maxLevelForThisPersonID >= maxNumInPaths) {
          console.log("WARNING - DANGER DANGER WILL ROBINSON!", maxLevelForThisPersonID, ">=", maxNumInPaths);
        }
        if (maxLevelForThisPersonID > i && thisPersonID > -1) {
          // console.log("WE need to shift ", thisPersonID, " from level ",i, " to level",maxLevelForThisPersonID);
          let numUpShifts = maxLevelForThisPersonID - i;
          if (numUpShifts > 1) {
            // console.log({numUpShifts}, "BEFORE:", thePeoplePaths[p]);
          }
          for ( let upI = thePeoplePaths[p].length - 1 ; upI >= i; upI--) {
            thePeoplePaths[p][1.0 * upI + 1.0 * numUpShifts] = thePeoplePaths[p][upI];
          }
          for ( let negI = 0 ; negI < numUpShifts; negI++) {
            thePeoplePaths[p][i + negI] = -1;
          }

          if (numUpShifts > 1) {
            // console.log({numUpShifts}, "AFTER:", thePeoplePaths[p]);
          }
        }


        //  Goal 1 :  Assign each of the people to their own level, so we can see all the people at the same level
        if (!peoplePerLevel[i]) {
          // console.log("** for p:",p,"i:",i);
          peoplePerLevel[i] = [thePeoplePaths[p][i]];
        } else {
          // console.log("*** for p:",p,"i:",i);
          peoplePerLevel[i].push(thePeoplePaths[p][i]);
        }
      }
    }

    
      // console.log("Step 3 end peoplePerLevel.length = ", peoplePerLevel.length,peoplePerLevel);
      for (var x =  peoplePerLevel.length - 1; x >= maxNumInPaths; x--) {
        console.log("Need to get rid of extra level ",x,peoplePerLevel[x] );
        peoplePerLevel.pop();
      }

    // NOW, after STEP 3, there will be an array peoplePerLevel, with each level holding theNumOfPaths entries, all representing thePeopleList IDs (so real people IDs, not ahnenTafel #s)
    //  ... this way, we can compare the SAME person across paths, and  consolidate, or re-arrange if necessary


  // STEP 4 : Go though EACH Level, and determine how many unique people (or -1s) there are per level, and store that in the perfectPeoplePerLevel array

    let perfectPeoplePerLevel = []

    let maxNumPeopleAcross = 0;

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

    for (var p = 0; p < peoplePerLevel.length; p++) {
      perfectPeoplePerLevel[p] = []; // the collection of people to be displayed at this level ... starts off blank
      for (var i = 0; i < peoplePerLevel[p].length; i++) {
        // add all of the -1 placeholders so that spacing can be maintained
        // and add the first unique occurence of a real personID (when indexOf == -1)
        if (peoplePerLevel[p][i] == -1 || perfectPeoplePerLevel[p].indexOf(peoplePerLevel[p][i]) == -1) {
          perfectPeoplePerLevel[p].push(peoplePerLevel[p][i]);
        } 
      }

      maxNumPeopleAcross = Math.max(maxNumPeopleAcross, perfectPeoplePerLevel[p].length);
    }

    if (!perfectPeoplePerLevel[maxNumInPaths]) {
      // no issue, we haven't gone beyond our lmits
    } else {
      // ensure that there is NO ONE beyond the city limits !
       perfectPeoplePerLevel[maxNumInPaths] = [-1] ;
    }

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

  // STEP 4B - IF we are on the FULL GG DNA Matrix, then need to add the links BETWEEN Testers as well
    let testerInTree = [];
    let testerOrder = [];
    if (includeTesterInnerLinks == true /*&& theDirection == "bottom"*/) {
      console.log("LOOK OUT - FULL GG DNA matrix here!");

      let whereToLookForTester = maxNumInPaths - 1;
      if (theDirection == "top") {
        whereToLookForTester = 0;
      }

      console.log({perfectPeoplePerLevel});
      // console.log("currentMatrix.testerCrossReference",currentMatrix.testerCrossReference);

      for (var i = 0; i < perfectPeoplePerLevel[whereToLookForTester].length; i++) {

        let p =  perfectPeoplePerLevel[whereToLookForTester][i] ;

        // console.log("Step 4B:",{i},{p})
        if (p == -1) {
          // skip over this placeholder value
        } else {
          testerOrder.push(p);
          testerInTree[ currentMatrix.testerCrossReference[p].i ] = true;
        }
      }

      // console.log({testerOrder});
      // console.log({testerInTree});

    }
  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

  // STEP 4b : Consolidate multiple -1s in Row 1 into single -1s

    let tempRow1 = [];
    let prevPeep = -1;
    for (var p = 0; p < perfectPeoplePerLevel[0].length; p++) {
      let thisPeep = perfectPeoplePerLevel[0][p];
      
        if (thisPeep == prevPeep || thisPeep == -1) {
          // do nothing;
        } else {
          tempRow1.push(thisPeep);
          prevPeep = thisPeep;
        }
      
    }
    perfectPeoplePerLevel[0] = tempRow1;

   
  // STEP 5 : Go nuts and display this sucker !!!

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

  svgWidth = Math.max(900, 200 * maxNumPeopleAcross + personWidth);
  svgHeight = 100 * perfectPeoplePerLevel.length + 50;

  document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
  document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight);
  // viewBox="-1096 -1096 2192 1246"
  personPositions = {};

  // for (row in  uniqueRowPlacer) {

  let maxY = 0;

  let newSwapOrder = [];
  for (var p = 0; p < perfectPeoplePerLevel.length; p++) {
    let numThisLevel = perfectPeoplePerLevel[p].length;
    let theLastX = -1;

    if (p==1 && newSwapOrder.length > 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection] = newSwapOrder;
    }

    for (var i = 0; i < perfectPeoplePerLevel[p].length; i++) {
      

      let theIDnum = perfectPeoplePerLevel[p][i];    
      let placeNum = i;


    let placeNumDX = 0; // 0 = LEFT ALIGNED Pedigree Chart which is what we want if using ↑↗ Orientation (UpNE)
    // if (theDirection == "NWNE") {
      placeNumDX = Math.max(0, (numThisLevel - 1 - i) - 0.5 );

      if (numThisLevel == 1) {
        placeNumDX = 0.5;
      } else if (numThisLevel == 2) {
        placeNumDX = 0.5;
      }
        placeNumDX = 0.5;
    // } else if (theDirection == "NWUp") {
    //   placeNumDX = Math.max(0, 2**(numGens - genNum) - 1 );
    // }

    let theX = svgWidth * (placeNum ) / (numThisLevel) + svgWidth * (placeNumDX ) / (numThisLevel) - personWidth/2;
    let theY = 50 + 100 * (p) ;
    maxY = Math.max(maxY, theY);
    personPositions[theIDnum] = {x:theX + personWidth/2 , y:theY};

    if (theIDnum == 6921504 || theIDnum == "6921504") {
      console.log("I THINK WE ARE DISPLAYING MAGS HERE !!!!", personPositions[theIDnum], thePeopleList[theIDnum], currentMatrix.matrixID);
    }


    if (thePeopleList[theIDnum] && theIDnum != 0 && theIDnum != -1){
        let thePerson = thePeopleList[theIDnum];
        let personType = getPersonType(theIDnum);
        if (theIDnum[0] == "T") {
          personType = "tester";
        }

        if (personType == "tester") {
          console.log("Tester:", thePerson.RealName , {i}, {p} , theX, theY);
          if (p > 0 && theDirection == "top") {
            console.log("Tester: ** NEED TO DO SOMETHING HERE **"); // Testers would normally be in the top, where p==0, 
            // UNLESS they were Testers and Ancesors of Testers at the same time
            let thisMisplacedTesterNum = theIDnum; // Parent of a Tester (who is also a tester)
            let thisMisplacedTester = thePeopleList[thisMisplacedTesterNum];

            if (thisMisplacedTester){
              console.log("Tester: ** DOING SOMETHING ... ", thisMisplacedTesterNum);
                for (var iTester = 0; iTester < testerOrder.length; iTester++) {
                   let thisTmpTesterNum = testerOrder[iTester]; // looking for a CHILD of the misplaced Tester
                   console.log("Tester: checking ", iTester, thisTmpTesterNum, thePeopleList[thisTmpTesterNum]);
                   if (thePeopleList[thisTmpTesterNum] && thePeopleList[thisTmpTesterNum].Father && thePeopleList[thisTmpTesterNum].Father == thisMisplacedTesterNum) {
                      // thisTmpTesterNum is of a child of thisMisplacedTester ... so ... we need to bump the child up higher, and move Daddy into its position
                      theY = personPositions[thisTmpTesterNum].y;
                      theX = personPositions[thisTmpTesterNum].x - personWidth/2;
                      personPositions[theIDnum].y = theY;
                      //personPositions[thisTmpTesterNum].y -= 100;
                      console.log("Tester: ** ....  HERE **");

                   }
                }
            }
          }
        }
        // console.log( p, i, {theIDnum}, theX, theY,  theStyle, showDates, personType, thePerson.RealName + " " + thePerson.LastNameAtBirth);
        fullPedigreeSVG += createPersonForSVG(thePerson, theX, theY, i , theStyle, showDates, personType) ;

        // currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection]
        // console.log(currentMatrix.testerCrossReference);
        if (p == 0) {
          console.log("Top Level : ", p ,  i ,  theIDnum, thePerson.RealName, currentMatrix.testerCrossReference[theIDnum]);
          if (currentMatrix.testerCrossReference[theIDnum]) {
            newSwapOrder.push(currentMatrix.testerCrossReference[theIDnum].i);
          }
        }

        if (p == 0 && theLastX > -1) {
          let theYforSwapBtn = theY + (includeTesterInnerLinks == true && theDirection == "top" ? 15 : 0);
           fullPedigreeSVG += "<foreignObject width=36 height=25 x=" + (personWidth/2 - 18 + (theLastX + theX)/2) + " y=" + theYforSwapBtn +">" + addSpecialButton( "swap", "swapTopPeeps",  i ) + "</foreignObject>";
        }

        theLastX = theX;
      }

    }

  }

  for (var i = 0; i < uniqueConnectors.length; i++) {
    let connectorParts = uniqueConnectors[i].split("-");

    if (personPositions[connectorParts[0]] && personPositions[connectorParts[1]]) {
      fullPedigreeLinesSVG += '<polyline points="'+ personPositions[connectorParts[0]].x + "," + personPositions[connectorParts[0]].y + " " + personPositions[connectorParts[1]].x + "," + personPositions[connectorParts[1]].y +'" fill="green" stroke="green"></polyline>';
    }

  }

  let postHMTLupdateTweaks = [];

  if (includeTesterInnerLinks == true  ) {
    // CHECK for Non-Connected Testers from the Tester List - and - if they exist - then add them to the end of the line.
    // ..... i.e. ... extra BLOBS 

    let blobX = 0;
    let blobY = maxY ;
    let blobTesters = [];

    if (theDirection == "top") {
      blobY = 50;
    }

    for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
        let theIDnum = currentMatrix.details.testerList[tNum].testerWTNum;
        if (currentMatrix.details.testerList[tNum].testerType == "O") {
          // theIDnum = "O" + theIDnum;
          theIDnum = "T" + currentMatrix.details.testerList[tNum].testerID;
        }

        if (!personPositions[theIDnum]) {
          console.log("NEED TO ADD a BLOB for ", currentMatrix.details.testerList[tNum].testerName, {theIDnum},currentMatrix.details.testerList[tNum],personPositions[theIDnum]);

          svgWidth += 200;
          document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
          let theTesterInList = currentMatrix.details.testerList[tNum];
          blobTesters.push(theTesterInList);

          if (!thePeopleList[theIDnum] && theTesterInList.testerType == "O") {
            // create a record for this person:
            thePeopleList[theIDnum] = {
                RealName : theTesterInList.testerName ,
                LastNameAtBirth : "" ,
                Gender : theTesterInList.testerGender ,
                Id : theIDnum,
                IsLiving : theTesterInList.testerLiving ,      
             };            

          }

        } else {
          // otherwise ... this tNum is a tester who already has a personPosition, so let's find the max (x,y) of existing ones
          blobX = Math.max(blobX, personPositions[theIDnum].x);
          // blobY = Math.max(blobY, personPositions[theIDnum].y);
        }
    }

    console.log({blobTesters});
    console.log({testerOrder});
    console.log("createPersonForSVG - begin Blob Creation");
    for (var b = 0; b < blobTesters.length; b++) {
      let theBlob = blobTesters[b];
      let theIDnum = theBlob.testerWTNum;
      theBlob['childOfTester'] = -1;
      if (theBlob.testerType == "O") {
        theIDnum = "O" + theIDnum;
        theIDnum = "T" + theBlob.testerID;
        // testerOrder.push(theBlob.testerID);
      } else {
      }
      // testerOrder.push(theIDnum); // instead of doing it automatically here ... move it later
      let theX = blobX + 100 + 200*b;
      personPositions[theIDnum] = {x:theX + personWidth/2, y:blobY};
      let thePerson = thePeopleList[theIDnum];
      let personType = "tester";
      console.log({theIDnum}, {thePerson});
      if (thePerson){

        let testerI = currentMatrix.testerCrossReference[theIDnum].i;
        let TesterDX = 1.0 * currentMatrix.details.testerList[testerI]["dx"] ;
        let TesterDY = 1.0 * currentMatrix.details.testerList[testerI]["dy"];
        // if (theIDnum == 6921504  ) {
        //   console.log("ADJUST BLOB ?", TesterDX, TesterDY, {thePerson});
        // }

        TesterDY = 0;
        if (thePerson.Father && thePerson.Father  > 0 && personPositions[ thePerson.Father ] &&  personPositions[ thePerson.Father ].x) {
          theX = personPositions[ thePerson.Father ].x - personWidth/2;
          personPositions[theIDnum].x = personPositions[ thePerson.Father ].x;
          personPositions[theIDnum].y = blobY  + 160;
          TesterDY = 160;
          theBlob['childOfTester'] = thePerson.Father;
          thePerson['isChildOfTester'] = true;
          let whereIndex = testerOrder.indexOf(thePerson.Father);
          if (whereIndex > -1) {
            testerOrder.splice(whereIndex, 0 , theIDnum);
          }

          // fullPedigreeSVG += createPersonForSVG(thePerson, theX, blobY + TesterDY , b , "SpaceBRs", false, "tester") ;

        } else {
          testerOrder.push(theIDnum);
          fullPedigreeSVG += createPersonForSVG(thePerson, theX, blobY   , b , "SpaceBRs", false, "tester") ;
        }


        // if (theIDnum == 6921504 && (TesterDX != 0 || TesterDY != 0)) {
        //   // personPositions[theIDnum] = {x:450, y:blobY + 240};
        //   personPositions[theIDnum].x =  blobY + TesterDX;
        //   personPositions[theIDnum].y =  blobY + TesterDY;
        //   fullPedigreeSVG += createPersonForSVG(thePerson, theX + TesterDX, blobY + TesterDY, b , "SpaceBRs", false, personType) ;
        // } else {

        // }
      } else {
        testerOrder.push(theIDnum);
      }

    }


    // =====================================
    // Arrange the existing testerOrder array into an ARRAY of Arrays
    // - each entry indicating a position in the line of Testers, [testerID]
    // - if there is a parent/child pair of testers on top of each other, that entry would have format [parentTesterID, childTesterID]
    // =====================================

    // IF we have the default view of Testers at the BOTTOM, then, we just have to look for the "isChildOfTester" entries immediately before their parents
    testerOrderArray = [];

    if (theDirection == "bottom") {
      for (var i = 0; i < testerOrder.length; i++) {
        if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {
          testerOrderArray.push( [ testerOrder[i+1], testerOrder[i] ]);
          i++;
        } else {
          testerOrderArray.push( [ testerOrder[i] ]);
        }
      }

      console.log({testerOrderArray});
    } else {
      for (var i = 0; i < testerOrder.length; i++) {
        if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {

          if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Father && thePeopleList[ testerOrder[i] ].Father > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Father]) {
            // the FATHER is a legit Tester - and the one who should be used for comparisons at this level.
            testerOrderArray.push( [ thePeopleList[ testerOrder[i] ].Father, testerOrder[i] ]);
            
          } else if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Mother && thePeopleList[ testerOrder[i] ].Mother > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Mother]) {
            // the MoTHER is a legit Tester - and the one who should be used for comparisons at this level.
            testerOrderArray.push( [ thePeopleList[ testerOrder[i] ].Mother, testerOrder[i] ]);
          } else {
            // couldn't find a parent .... NOTE: If we have a scenario where we have a grandparent / grandchild combo - that would fit here
            testerOrderArray.push( [ testerOrder[i] ]);
          }

         
        } else {
          
          testerOrderArray.push( [ testerOrder[i] ]);
        }
      }

      console.log({testerOrderArray});
    }
    


    // =====================================
    // Connect TESTERS who are SIDE BY EACH  (blue connectors)
    // =====================================

    let directionMultiplier = -1 ;
    if (theDirection == "bottom") {
      directionMultiplier = 1;
    }
    
    let lastMainTesterInOrder = 0;
    let currMainTesterInOrder = 0;
    let substituteIDsArray = [];
    let lastMainChildArray = [];

    // if (thePeopleList[testerOrder[0]]["isChildOfTester"] && thePeopleList[testerOrder[0]]["isChildOfTester"] == true) {
    //   lastMainTesterInOrder = -1;
    //   lastMainChildArray[0] = testerOrder[0];

    //   if (theDirection == "top") {
    //     if (thePeopleList[ testerOrder[0] ] && thePeopleList[ testerOrder[0] ].Father && thePeopleList[ testerOrder[0] ].Father > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[0] ].Father]) {
    //       // the FATHER is a legit Tester - and the one who should be used for comparisons at this level.
    //       lastMainTesterInOrder = 0;
    //       substituteIDsArray[0] = thePeopleList[ testerOrder[0] ].Father;
    //     } else if (thePeopleList[ testerOrder[0] ] && thePeopleList[ testerOrder[0] ].Mother && thePeopleList[ testerOrder[0] ].Mother > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[0] ].Mother]) {
    //       // the MoTHER is a legit Tester - and the one who should be used for comparisons at this level.
    //       lastMainTesterInOrder = 0;
    //       substituteIDsArray[0] = thePeopleList[ testerOrder[0] ].Mother;
    //     }

    //   }
    // }

    // console.log("SideBy:", {testerOrder}, {substituteIDsArray},{lastMainTesterInOrder});

    lastMainTesterInOrder= 0
    for (var i = 1; i < testerOrderArray.length; i++) {
      // testerOrder[i]
      currMainTesterInOrder = i;

      // if (lastMainTesterInOrder == -1) {
      //   if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {
      //     lastMainChildArray[i] = theChildID;
      //     lastMainTesterInOrder = -1;

      //     if (theDirection == "top") {
      //       lastMainChildArray[i] = testerOrder[i];
      //       if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Father && thePeopleList[ testerOrder[i] ].Father > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Father]) {
      //         // the FATHER is a legit Tester - and the one who should be used for comparisons at this level.
      //         lastMainTesterInOrder = i;
      //         substituteIDsArray[i] = thePeopleList[ testerOrder[i] ].Father;
      //       }else if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Mother && thePeopleList[ testerOrder[i] ].Mother > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Mother]) {
      //         // the MoTHER is a legit Tester - and the one who should be used for comparisons at this level.
      //         lastMainTesterInOrder = i;
      //         substituteIDsArray[i] = thePeopleList[ testerOrder[i] ].Mother;
      //       }

      //     }
      //   } else {
      //     lastMainTesterInOrder = i;
      //   }
      //   continue;
      // } else {
      //   if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {
      //     // lastMainTesterInOrder = -1;
      //     if (theDirection == "top") {
      //       if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Father && thePeopleList[ testerOrder[i] ].Father > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Father]) {
      //         // the FATHER is a legit Tester - and the one who should be used for comparisons at this level.
      //         currMainTesterInOrder = i;
      //         substituteIDsArray[i] = thePeopleList[ testerOrder[i] ].Father;
      //       } else if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Mother && thePeopleList[ testerOrder[i] ].Mother > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Mother]) {
      //         // the MoTHER is a legit Tester - and the one who should be used for comparisons at this level.
      //         currMainTesterInOrder = i;
      //         substituteIDsArray[i] = thePeopleList[ testerOrder[i] ].Mother;
      //       } else {
      //         continue;
      //       }

      //     } else {
      //       continue;
      //     }
      //   }
      // }

      let tester1ID = testerOrderArray[lastMainTesterInOrder][0];
      let tester2ID = testerOrderArray[currMainTesterInOrder][0];
      // if (theDirection == "top") {
      //   if (substituteIDsArray[lastMainTesterInOrder]) {
      //       tester1ID = substituteIDsArray[lastMainTesterInOrder];
      //   } 
      //   if (substituteIDsArray[currMainTesterInOrder]) {
      //       tester2ID = substituteIDsArray[currMainTesterInOrder];
      //   }
      // }

      let thisPairsMatchesInfo = getThisPairsMatchesInfo( tester1ID, tester2ID, "centre");
      let lineColour = "blue";
      if (thisPairsMatchesInfo.lineWidth == 1) {
        lineColour = "lightgray";
      }     

      fullPedigreeLinesSVG += '<polyline points="'+ personPositions[tester1ID].x + "," + personPositions[tester1ID].y + " " + personPositions[tester2ID].x + "," + personPositions[tester2ID].y + '" fill="' + lineColour + '" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';

      if (!isEyeOpen(tester2ID)  || !isEyeOpen(tester1ID)  ) {
        // do not add match info
      } else {
        if (thisPairsMatchesInfo.lineWidth > 1){
          fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
        }
      }


      // OK - BEFORE we leave this combo, let's check to see if lastMainTesterInOrder had a Child (the one before)
      if (testerOrderArray[lastMainTesterInOrder].length > 1) {

        let possibleChildOfLastTesterID = testerOrderArray[lastMainTesterInOrder][1];

        // if (theDirection == "top" && substituteIDsArray.indexOf(tester1ID) > -1) {
        //   possibleChildOfLastTesterID = testerOrder[substituteIDsArray.indexOf(tester1ID)];
        // } else if (theDirection == "bottom" && lastMainTesterInOrder > 0 ) {
        //     possibleChildOfLastTesterID = testerOrder[ lastMainTesterInOrder - 1];
        // }
        if (possibleChildOfLastTesterID && thePeopleList[possibleChildOfLastTesterID] && thePeopleList[possibleChildOfLastTesterID]["isChildOfTester"] && thePeopleList[possibleChildOfLastTesterID]["isChildOfTester"] == true) {
          console.log("SHOULD WE ADD an EXTRA Note to the SIDE BY EACH?", thePeopleList[possibleChildOfLastTesterID]);
            let thisChildPairsMatchesInfo = getThisPairsMatchesInfo( possibleChildOfLastTesterID, tester2ID, "centre", 0,  true, true, personPositions[tester1ID].y + 20) ;
            if (thisChildPairsMatchesInfo.lineWidth > 1) {
              if (!isEyeOpen(tester2ID)  || !isEyeOpen(possibleChildOfLastTesterID)  ) {
                // do not add match info
              } else {
                fullPedigreeLabelsSVG += thisChildPairsMatchesInfo.matchSVG;
              }
            }
            
        }

      } else if (testerOrderArray[currMainTesterInOrder].length > 1) {

        let possibleChildOfCurrTesterID = testerOrderArray[currMainTesterInOrder][1];

        // if (theDirection == "top" && substituteIDsArray.indexOf(tester1ID) > -1) {
        //   possibleChildOfCurrTesterID = testerOrder[substituteIDsArray.indexOf(tester1ID)];
        // } else if (theDirection == "bottom" && lastMainTesterInOrder > 0 ) {
        //     possibleChildOfCurrTesterID = testerOrder[ lastMainTesterInOrder - 1];
        // }
        if (possibleChildOfCurrTesterID && thePeopleList[possibleChildOfCurrTesterID] && thePeopleList[possibleChildOfCurrTesterID]["isChildOfTester"] && thePeopleList[possibleChildOfCurrTesterID]["isChildOfTester"] == true) {
          console.log("SHOULD WE ADD an EXTRA Note to the SIDE BY EACH?", thePeopleList[possibleChildOfCurrTesterID]);
            let thisChildPairsMatchesInfo = getThisPairsMatchesInfo( possibleChildOfCurrTesterID, tester1ID, "centre", 0,  true, true, personPositions[tester1ID].y + 20) ;
            if (thisChildPairsMatchesInfo.lineWidth > 1) {
              if (!isEyeOpen(tester1ID)  || !isEyeOpen(possibleChildOfCurrTesterID)  ) {
                // do not add match info
              } else {
                fullPedigreeLabelsSVG += thisChildPairsMatchesInfo.matchSVG;
              }
            }
            
        }

      }

      lastMainTesterInOrder = currMainTesterInOrder;
    }

    // ======================================================
    // GO from the LEFT MOST TESTER to the PENULTIMATE TESTER
    // ======================================================

    let currDepth = 80 * directionMultiplier;
    let testerColours =  ['red','magenta','green','orange','indigo','lime','chocolate','teal', 'darkred','darkmagenta','darkgreen','darkorange','darkorchid','darkkhaki','darksalmon','darkslategrey'];
    let spacerXbetweenTesterDropLines = 20; // default spacing

    let currTesterClrNum = 0;

    lastMainTesterInOrder = 0;
    if (thePeopleList[testerOrder[0]]["isChildOfTester"] && thePeopleList[testerOrder[0]]["isChildOfTester"] == true) {
      lastMainTesterInOrder = -1;
    }

    if (testerOrder.length > 5) {
      spacerXbetweenTesterDropLines = personWidth / testerOrder.length;
    }


    // GO from the LEFT MOST TESTER to the PENULTIMATE TESTER 
    // i == index of left most Tester being compared in each comparison (getThisPairsMatchesInfo)
    // testerOrderArray[i] == an array of testers piled vertically at location i along the x-number line (as it were)
    // NORMALLY, there is only a value at testerOrderArray[i][0] - BUT - if that tester at [0] is the parent of a child who is also a tester, 
    // then there will be another tester to check at testerOrderArray[i][1]
    // SINCE we compare to the right, we only go to the penultimate value in the testerOrderArray
    for (var i = 0; i < testerOrderArray.length - 1; i++) {
      console.log("TESTER ORDER ", {i}, testerOrderArray[i], "position:", personPositions[testerOrderArray[i][0]]);

      let thisI = i; // in most cases this is just a substitution 
      let thisIpersonID = testerOrderArray[i][0];
      let theChildID = -1; // IF there is a Child of the Tester who is also a Tester (and thus stacked vertically in the GG Matrix), else use default of -1 (ie no child)
      let theParentID = thisIpersonID;  // The primary person - who is in the horizonal line with all the other Testers

                    

      // IF we have the PARENT of a CHILD TESTER, then we need to ADD that CHILD's SVG button PRONTO !!!
       if (testerOrderArray[i].length > 1) {
        theChildID = testerOrderArray[i][1];
        // let possibleChildOfLastTesterID = testerOrderArray[lastMainTesterInOrder][1];

        // if (theDirection == "bottom" &&  testerOrder[i-1] && thePeopleList[testerOrder[i-1]] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] == true) {
        console.log ("Tester: We have a CHILD OF TESTER", thePeopleList[theChildID], "child of ", thePeopleList[thisIpersonID], personPositions[theChildID]);
        let theChildPerson = thePeopleList[theChildID];
        
        let TesterDY = currDepth + 20 * directionMultiplier * (2 + numOfMatchesBetweenParentChildTesterOrderArray(i));
        personPositions[theChildID].y  = personPositions[theParentID].y + TesterDY;        

        console.log("personPositions[theChildID]  ", {theChildID}, personPositions[theChildID]);

        if (theDirection == "top") {
          // We need to update the position of the SVG button for the child after the fact - the child button already exists
          postHMTLupdateTweaks.push ( {type:"person", elemID:  theChildID} );

          TesterDY = currDepth + 20 * directionMultiplier * (2 + numOfMatchesBetweenParentChildTesterOrderArray(i)) - 70;
          personPositions[theChildID].y  = personPositions[theParentID].y + TesterDY;
          // console.log ("Tester: RATHER say ... we have a CHILD OF TESTER", thePeopleList[testerOrder[i-1]], "child of ", thePeopleList[thisIpersonID]);
        } else {
          // BUT ... if direction == "bottom", then the child button does NOT exist yet, and we have to create it
          fullPedigreeSVG += createPersonForSVG(theChildPerson, personPositions[theChildID].x - personWidth/2, personPositions[theChildID].y , 1 , "SpaceBRs", false, "tester") ;
        }

        // DRAW the SOLID BLUE LINE CONNECTING PARENT / CHILD
        // ==================================================
        let thisParentChildPairMatchInfo = getThisPairsMatchesInfo( theChildID, thisIpersonID, -40 - personWidth/2, 0,  true, false, personPositions[thisIpersonID].y + TesterDY/2, true) ;
        if (thisParentChildPairMatchInfo.lineWidth > 1) {
            fullPedigreeLabelsSVG += thisParentChildPairMatchInfo.matchSVG;
            fullPedigreeLinesSVG += '<polyline id=blueLine'+theParentID + 'to' + theChildID + ' points="'+ (personPositions[thisIpersonID].x  - personWidth/2 + 1) + "," + personPositions[thisIpersonID].y + " " + (personPositions[theChildID].x  - personWidth/2 + 1) + "," + personPositions[theChildID].y + '" fill="' + "blue" + '" stroke="' + "blue" + '" stroke-width=' + thisParentChildPairMatchInfo.lineWidth + '></polyline>';
        }

      }
        
      let lastPairsType = "AA";
      let thisPairsType = "AA";

      if (!isEyeOpen(thisIpersonID) ) {
        if (theChildID != -1) {
          if(!isEyeOpen(theChildID)) {
            continue; // if neither parent nor child have their eyes open, then we don't need to draw any lines connecting matches ... NEXT ...
          }
        } else {
          continue; // if main tester has their eyes shut, and no kid tester ... again ... NEXT ...
        }
      }

      let usedChildColours = false;

      // GO through ALL Testers (singletons and parent/child combos) in testerOrderArray - starting 2 down from primary left comparator (since 1 over is already covered)
      // == ======= === ======= (========== === ======/===== ======) == ================ 
      for (var j = i + 2; j < testerOrderArray.length ; j++) {
        
        let startingDX = personWidth / (testerOrderArray.length - 2 - i);

        let thisCurrDepth = currDepth;     

        // if (i == 3 && currentMatrix.matrixID == 24) {
        //   thisCurrDepth = currDepth - 220;
        // }


        // AT position J - we have an array - could be a singleton testerOrderArray[j][0] 
        // - OR - could have a parent tester,  with child tester at testerOrderArray[j][1]
        for (var whichT = 0; whichT < testerOrderArray[j].length; whichT++) {
          thisCurrDepth = currDepth;   
          // testerOrderArray[j][i]
          startingDX += 2*whichT;

          let thisNextPersonJ = testerOrderArray[j][whichT];
          let lineColour = testerColours[currTesterClrNum % (testerColours.length)];
          let thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour);
          if (thisPairsMatchesInfo.lineWidth == 1 ) {
            lineColour = "lightgray";
            thisPairsMatchesInfo.lineWidth = 1;
          } 

          // if (testerOrder[i - 1] && thePeopleList[testerOrder[i - 1]] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] == true) {

          if (theChildID != -1) {
            let lineColourChild = testerColours[(currTesterClrNum+1) % (testerColours.length)];
            let thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20);
            thisPairsType = (thisPairsMatchesInfo.lineWidth > 1 ? "B" :"-") + (thisChildsPairsMatchesInfo.lineWidth > 1 ? "R" :"-");
            // console.log({lastPairsType},{thisPairsType});

            // calculation designed (originally at least) to ensure extra spacing between pairs if needed.
            if ((theDirection == "bottom" && thisPairsType[0] == "B" && lastPairsType[1] == "R") || (theDirection == "top" && lastPairsType[0] == "B" && thisPairsType[1] == "R") || thisPairsType == "BR") {
              currDepth += 20 * directionMultiplier;
              thisCurrDepth = currDepth;
              thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour);
              thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20);
            }
            

            if (isEyeOpen(thisIpersonID) && isEyeOpen(theChildID) && isEyeOpen(thisNextPersonJ) && thisPairsMatchesInfo.lineWidth > 1 && thisChildsPairsMatchesInfo.lineWidth > 1) {
              // usedChildColours = true;
              // ADDING the Connecting Line to the PARENT's connecting line & the DNA Match Info for the CHILD to the Tester in position J        
              if (theDirection == "top") {
                thisPairsMatchesInfo =        getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour, personPositions[thisIpersonID].y + thisCurrDepth + 20);
                thisChildsPairsMatchesInfo =  getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth  - 3);
              } else {
                thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20 + 3);
              }


              fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.matchSVG;
              if (whichT > 0) {
                // lineColourChild = "white";
              }
              // parent line
              // fullPedigreeLinesSVG += '<polyline points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[testerOrder[i - 1]].y ) + " " +
              // (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " "  + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>'; 
              // child line
             fullPedigreeLinesSVG += '<polyline id=connectingLine'+theChildID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[theChildID].y ) + " " +
              (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth + 3*directionMultiplier) + " "  +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i + 3 )+ "," + (personPositions[thisNextPersonJ].y + thisCurrDepth + 3*directionMultiplier) + " " +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i + 3 )+ "," + (personPositions[thisNextPersonJ].y ) +
               '" fill="none" stroke="' + lineColourChild + '" stroke-width=' + thisChildsPairsMatchesInfo.lineWidth + '></polyline>'; 

              if (whichT > 0) {
                postHMTLupdateTweaks.push ( {type:"line", ID1:  theChildID, ID2:thisNextPersonJ} );
              }

              currDepth += 5 * directionMultiplier;      
              lastPairsType = thisPairsType;      

            } else if (isEyeOpen(theChildID) && isEyeOpen(thisNextPersonJ) && thisChildsPairsMatchesInfo.lineWidth > 1) {
              // ADDING the Connecting Line & the DNA Match Info for the CHILD to the Tester in position J
              usedChildColours = true;
              if (whichT > 0) {
                // lineColourChild = "yellow";
              }
              fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.matchSVG;
              fullPedigreeLinesSVG += '<polyline id=connectingLine'+theChildID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) ) + "," + (personPositions[theChildID].y ) + " " +
              (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) ) + "," + (personPositions[theParentID].y + thisCurrDepth) + " "  +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[theParentID].y + thisCurrDepth) + " " +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisNextPersonJ].y ) +
               '" fill="none" stroke="' + lineColourChild + '" stroke-width=' + thisChildsPairsMatchesInfo.lineWidth + '></polyline>'; 
              currDepth += 20 * directionMultiplier;
              lastPairsType = thisPairsType;

              if (whichT > 0) {
                postHMTLupdateTweaks.push ( {type:"line", ID1:  theChildID, ID2:thisNextPersonJ} );
              }
            } else if (thisPairsMatchesInfo.lineWidth > 1) {  
              // currDepth += 5 * directionMultiplier;
            }
            
          }
          // console.log("Added connection between ",i,j,thisIpersonID, testerOrder[j], lineColour);

          // if (2 > 1) {
          lineColour = testerColours[currTesterClrNum % (testerColours.length)];
          if (isEyeOpen(thisIpersonID) && isEyeOpen(thisNextPersonJ) && thisPairsMatchesInfo.lineWidth > 1) {     
            
            if (whichT > 0) {
                // lineColour = "blue";
              }

            fullPedigreeLinesSVG += '<polyline id=connectingLine' + thisIpersonID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y ) + " " +
              (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " + 
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisNextPersonJ].y ) + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';
            fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
    
            currDepth += 20 * directionMultiplier;
            lastPairsType = thisPairsType;

            if (whichT > 0) {
                postHMTLupdateTweaks.push ( {type:"line", ID1:  thisIpersonID, ID2:thisNextPersonJ} );
              }
          }

          
        }
        
      }

      console.log("DONE loop ",{i},{thisI}, {thisIpersonID}, "isEyeOpen:", isEyeOpen(i) )  ;

      if (theChildID != -1) {
        console.log("Compare Y values for child: " , "parent Y:", personPositions[theParentID].y, {currDepth} ,{theChildID}, "childPosition:", personPositions[theChildID]);

      }

      /* if (theDirection == "top" ) {
          if (thisIpersonID != testerOrder[i]){
            let beginningOffset = 2;
            console.log("Bonus:",{i}, {thisIpersonID});
            thisIpersonID = testerOrder[i];

            for (var j = i + beginningOffset; j < testerOrder.length ; j++) {            
              let startingDX = personWidth / (testerOrder.length - 2 - i);

              let thisCurrDepth = currDepth;     

              let thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, testerOrder[j], personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth);
              let lineColour = testerColours[(currTesterClrNum + 2) % (testerColours.length)];
              if (thisPairsMatchesInfo.lineWidth == 1) {
                lineColour = "lightgray";
              } 

              if ( thisPairsMatchesInfo.lineWidth > 1) {     
                    
                fullPedigreeLinesSVG += '<polyline points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y ) + " " +
                  (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[testerOrder[i]].y + thisCurrDepth) + " " + 
                  (personPositions[testerOrder[j]].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[testerOrder[j]].y + thisCurrDepth) + " " +
                  (personPositions[testerOrder[j]].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[testerOrder[j]].y ) + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';
                fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
        
                currDepth += 20 * directionMultiplier;
              }
            }
            currTesterClrNum++;
          }
        }
       */

      lastMainTesterInOrder = i;
      currTesterClrNum++;
      if (usedChildColours == true) {
        currTesterClrNum++;
      }
    }


    if (theDirection == "top") {
      console.log({svgHeight}, {currDepth}, svgHeight - currDepth);
      // svgHeight = svgHeight - currDepth;
      let theViewBox = '0 ' + currDepth + ' '  + svgWidth + ' '  + (svgHeight + Math.abs(currDepth));
      // document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
      // document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight);
      document.getElementById("mainDisplaySVG").setAttribute("viewBox" , theViewBox);
      document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight + Math.abs(currDepth));
    } else {
      document.getElementById("mainDisplaySVG").removeAttribute("viewBox");
      document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight + currDepth);
    }
  }

  document.getElementById("mainDisplaySVG").innerHTML = fullPedigreeLinesSVG + fullPedigreeSVG + fullPedigreeLabelsSVG;

  console.log({postHMTLupdateTweaks});
  let theBigSVG = document.getElementById("mainDisplaySVG");
  console.log("post BIG SVG y" , theBigSVG.viewBox.baseVal.y);
  for (var pp = 0; pp < postHMTLupdateTweaks.length; pp++) {
    let thisTweak = postHMTLupdateTweaks[pp];
    if (thisTweak.type == "person"){
      let testerBtn = document.getElementById("gPerson" + thisTweak.elemID);
      let thisPos = personPositions[thisTweak.elemID];
      if (thisPos.y < theBigSVG.viewBox.baseVal.y) {
        thisPos.y = theBigSVG.viewBox.baseVal.y  + 15;
      }
      if (testerBtn && thisPos) {
        testerBtn.setAttribute("transform", "translate(" + (thisPos.x - personWidth/2) + "," + thisPos.y + ")");
      }
    } else if (thisTweak.type == "line"){ 
      let l = document.getElementById("connectingLine" + thisTweak.ID1 + "to" + thisTweak.ID2);
      let oldPts = l.getAttribute("points");
      let lastComma =  oldPts.lastIndexOf(",");
      let newYcoord = personPositions[thisTweak.ID2].y;
      console.log("replace ", oldPts, "w", newYcoord);
      l.setAttribute("points", oldPts.substring(0,lastComma) + "," + newYcoord);

    }
  }

  return;

}

function getThisPairsMatchesInfo( p1, p2, align, valign = 0, showQMarkForNonMatches = true, useRed = false, overRideY = null, doRotate = false) {
    let returnObj = {isMatch:false , lineWidth:1, theMatches:{}, matchText:"", matchSVG:""};

    let tester1ID = currentMatrix.testerCrossReference[ p1 ].ID;
    let tester2ID = currentMatrix.testerCrossReference[ p2 ].ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      let tmp = tester2ID;
      tester2ID = tester1ID;
      tester1ID = tmp;  
    }
    let matrixIndex = tester1ID + "x" + tester2ID;
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
    if (thisPairsMatches) {
        let theMatchText = "";

        if ( thisPairsMatches.auDNAnum > 0 || thisPairsMatches.mtDNAnum > 0 || thisPairsMatches.yDNAnum > 0) {
          returnObj.isMatch = true;
          returnObj.lineWidth = 3;

          if ( thisPairsMatches.auDNAnum > 0 ) {
            theMatchText += getFirstAmount(thisPairsMatches.auTests);
          }
          if ( thisPairsMatches.mtDNAnum > 0 ) {
            if (theMatchText > "") {theMatchText += " / ";}
            theMatchText += getFirstAmount(thisPairsMatches.mtTests);
          }
          if ( thisPairsMatches.yDNAnum > 0 ) {
            if (theMatchText > "") {theMatchText += " / ";}
            theMatchText += getFirstAmount(thisPairsMatches.yTests);
          }
        }

        if (theMatchText == "" && showQMarkForNonMatches == false) {
          // do nothing - no match SVG to send back
        } else {
          let textColour = "blue";
          if (useRed === true) {
            textColour = "red";
          } else if (useRed === false) {
            textColour = "blue";
          } else if (useRed > "") {
            textColour = useRed;
          }

          if (theMatchText == "") {
            theMatchText = "?";
            textColour = "lightgray";
          }
          returnObj.matchText = theMatchText;

          let theX = 0;
          let theY = 0;
          let personWidth = 100;
          let textAlign = "left";

          if (align == "centre") {
            theX = (personPositions[p1].x + personPositions[p2].x) /2 - personWidth/2;
            theY = personPositions[p1].y;
            textAlign = "center";
            if (overRideY != null) {
              theY = overRideY;
            }
          } else {
            theX = personPositions[p1].x + align + 2;
            theY = personPositions[p1].y + valign;
            if (overRideY != null) {
              theY = overRideY;
            }
          }

          let objectWidth = personWidth;
          let rotateText = "";
          if (doRotate == true) {
            rotateText = "transform:rotate(-90deg);";
            theX -= 40;
            objectWidth += 30;
          }

          let theMatchSVG = `<g class="person ancestor" transform="translate(` + theX + "," + theY + `)"><foreignObject id="matchObjFor`+ matrixIndex +`" width="` + objectWidth + `" height="20" x="0" y="-18" style="overflow: visible; "><div>
              <div onclick='showMatchesPopup("` + matrixIndex + `");'  class="box staticPosition" style=" text-align:` + textAlign + `;` + rotateText + ` border:0; cursor:pointer; padding: 0px; border:none; " title="Click to show/hide Match Pop-up">
              <text id="matchInfoTextFor`+ matrixIndex +`" class="name fontArial" style="font-size: 14px; color:` + textColour + `; background-color:#fbf4ea; ">` + theMatchText + `</text>
              </div>
              </div></foreignObject></g>`;

              // bgcolour with 50% fade = faebd780

          returnObj.matchSVG = theMatchSVG;
        

        }
        returnObj.theMatches = thisPairsMatches;
    }
    // console.log({returnObj});
    return returnObj;
}


function numOfTestersWithMatchesBetweenParentChild(i0,i1, testerOrder) {
  let numMatches = 0;
  for (var j = i1 + 1; j < testerOrder.length ; j++) {
    if (j == i0 || j == i1) {
      continue;
    }

    let tester0ID = currentMatrix.testerCrossReference[ testerOrder[i0] ].ID;
    let tester1ID = currentMatrix.testerCrossReference[ testerOrder[i1] ].ID;
    let tester2ID = currentMatrix.testerCrossReference[ testerOrder[j] ].ID;
    let tester2IDtheOG = tester2ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      let tmp = tester2ID;
      tester2ID = tester1ID;
      tester1ID = tmp;  
    }
    let matrixIndex = tester1ID + "x" + tester2ID;
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];

    if (1.0 * tester0ID > 1.0 * tester2IDtheOG) {
      let tmp = tester2IDtheOG;
      tester2IDtheOG = tester0ID;
      tester0ID = tmp;  
    }
    matrixIndex = tester0ID + "x" + tester2IDtheOG;
    let thisChildsPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];

    let isBothMatch = false;
    if (thisPairsMatches.auDNAnum + thisPairsMatches.mtDNAnum + thisPairsMatches.yDNAnum > 0 ) {
      if (isEyeOpen(testerOrder[i1]) || isEyeOpen(testerOrder[j])){
        numMatches++;
        isBothMatch = true;
      }
    }
    if (thisChildsPairsMatches.auDNAnum + thisChildsPairsMatches.mtDNAnum + thisChildsPairsMatches.yDNAnum > 0) {
      // console.log({i},{j},{matrixIndex},{thisPairsMatches},{thisChildsPairsMatches});
      if (isEyeOpen(testerOrder[i0]) || isEyeOpen(testerOrder[j])){
        numMatches++;
      } else {
        isBothMatch = false;
      }
    } else {
      isBothMatch = false;
    }

    if (isBothMatch) {
      numMatches += 0.5;
    }


  }
  return numMatches;
}



function numOfMatchesBetweenParentChildTesterOrderArray(pairIndex ) {
  let numMatches = 0;
  if (testerOrderArray[pairIndex].length < 2) {
    return 0;
  }

  let tester0ID = currentMatrix.testerCrossReference[ testerOrderArray[pairIndex][0] ].ID;
  let tester1ID = currentMatrix.testerCrossReference[ testerOrderArray[pairIndex][1] ].ID;

  let tester0 =  testerOrderArray[pairIndex][0] ;
  let tester1 =  testerOrderArray[pairIndex][1] ;

  console.log({tester0ID},{tester1ID});

  for (var j = pairIndex + 2; j < testerOrderArray.length ; j++) {    
    let tester2 =  testerOrderArray[j][0] ;
    // console.log({j}, {tester0ID}, {tester1ID});
    let tester2ID = currentMatrix.testerCrossReference[ tester2 ].ID;
    

    let matrixIndex = tester1ID + "x" + tester2ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      matrixIndex = tester2ID + "x" + tester1ID;
    }
    let thisChildsPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];


    let matrixIndex2 = tester0ID + "x" + tester2ID;
    if (1.0 * tester0ID > 1.0 * tester2ID) {
      matrixIndex2 = tester2ID + "x" + tester0ID;
    }

    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex2];

    let isBothMatch = false;
    if (thisPairsMatches.auDNAnum + thisPairsMatches.mtDNAnum + thisPairsMatches.yDNAnum > 0 ) {
      if (isEyeOpen(tester0) && isEyeOpen(tester2)){
        numMatches++;
        isBothMatch = true;
      }
    }
    if (thisChildsPairsMatches.auDNAnum + thisChildsPairsMatches.mtDNAnum + thisChildsPairsMatches.yDNAnum > 0) {
      // console.log({i},{j},{matrixIndex},{thisPairsMatches},{thisChildsPairsMatches});
      if (isEyeOpen(tester1) && isEyeOpen(tester2)){
        numMatches++;
      } else {
        isBothMatch = false;
      }
    } else {
      isBothMatch = false;
    }

    if (isBothMatch) {
      numMatches += 1.5;
    }


  }
  console.log("NumMatches Between ", testerOrderArray[pairIndex] , {numMatches});
  return numMatches;
}

function listThisPairsMatches( matrixIndex) {
    let listHTML = "";
    
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
    if (thisPairsMatches) {
        let theMatchText = "";

        if ( thisPairsMatches.auDNAnum > 0 || thisPairsMatches.mtDNAnum > 0 || thisPairsMatches.yDNAnum > 0) {
    
          if ( thisPairsMatches.auDNAnum > 0 ) {
            listHTML += "<B>Autosomal DNA match" + (thisPairsMatches.auDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.auTests) {
              let testDetails = thisPairsMatches.auTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
            
          }
          if ( thisPairsMatches.mtDNAnum > 0 ) {
            listHTML += "<B>Mitochondrial DNA match" + (thisPairsMatches.mtDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.mtTests) {
              let testDetails = thisPairsMatches.mtTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
          }
          if ( thisPairsMatches.yDNAnum > 0 ) {
            console.log({thisPairsMatches});
            listHTML += "<B>Y DNA match" + (thisPairsMatches.yDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.yTests) {
              let testDetails = thisPairsMatches.yTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
          }
        }
 

        }

        
    return listHTML;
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


function reDrawFullPedigree (dGenerations2Show) {
  let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900;
  // updateButtonBarIconsAndCounters("toggleMode3") ;

  if (!numGensInBBarSPAN) {
    return;
  }

  let currNumGens = 1.0 * numGensInBBarSPAN.innerText;
  if (dGenerations2Show == -1 && currNumGens > 3) {
    currNumGens -=  1;
  } else if (dGenerations2Show == 1) {
    currNumGens +=  1;
  }
  numGensInBBarSPAN.innerText =    currNumGens ;

  if (currNumGens > 3) {
    maxWidth = 900 * 2** (currNumGens - 3);

    if (document.getElementById("nameFormatCheckboxABC").checked == true) {
      maxWidth /= 2;
    }
  }

  let testerVal = document.getElementById("FullPedigreeSELECT").value;
  console.log("Here inside reDrawFullPedigree", {testerVal});

  if (testerVal == "") {
    document.getElementById("FullPedigreeNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";
    document.getElementById("demoDisplayMessageSPAN").innerText = "";
    document.getElementById("mainDisplaySVG").innerHTML = "";
    document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
    document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedDNAtester = testerVal;
    let theTester = currentMatrix.details.testerList[testerVal];
    console.log("Later inside reDrawFullPedigree", {theTester});
    document.getElementById("FullPedigreeNameH2").innerText = "Full Pedigree of " + theTester.testerName;
    document.getElementById("demoDisplayImgTABLE").style.display = "none";

    if (theTester.pedigreeReady == "never") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not have a Pedigree entered in WikiTree to display.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
      document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
      return;
    } else if (theTester.pedigreeReady == "notYet") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerHTML = "The app is still loading the pedigree for this DNA Tester <BR>... please try again in a minute or so.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
      document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
      return;
    } else {
      document.getElementById("demoDisplayMessageSPAN").innerHTML = "";
      document.getElementById("demoDisplayMessageSPAN").innerText = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" , (currNumGens + 1) * 100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }


  if (testerVal > "") {
    console.log("Going to drawFullPedigree",{testerVal});
    drawFullPedigree(testerVal, currNumGens, maxWidth);
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 

function reDrawSelectPedigree (dGenerations2Show) {
  // updateButtonBarIconsAndCounters("toggleMode4") ;
  updateLinksToSharedAncestors();
  // let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900;

 
  let testerVal = document.getElementById("SelectPedigreeSELECT").value;

  document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
  document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
  document.getElementById("demoDisplayMessageSPAN").innerText = "";
  document.getElementById("mainDisplaySVG").innerHTML = "";
  document.getElementById("demoDisplayImgTABLE").style.display = "none";
  document.getElementById("demoDisplayIMG").style.display = "none";

  if (testerVal =="") {
    document.getElementById("SelectPedigreeNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";

    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedDNAtester = testerVal;
    let theTester = currentMatrix.details.testerList[testerVal];
    document.getElementById("SelectPedigreeNameH2").innerText = "Select Pedigree of " + theTester.testerName + " to Shared Ancestor" + (theTester.ancestorMatchesNum == 1 ? "" : "s");

    // document.getElementById("demoDisplayImgTABLE").style.display = "none";

    if (theTester.pedigreeReady == "never") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not have a Pedigree entered in WikiTree to display.";
      return;
      // document.getElementById("mainDisplaySVG").innerHTML = "";
    } else if (theTester.ancestorMatchesNum == 0) {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not match any Shared Ancestor.";
      // document.getElementById("mainDisplaySVG").innerHTML = "";
      return;
    } else {
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" ,  100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }

  console.log({testerVal});
  if (testerVal) {
    drawSelectedPedigree(testerVal);
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 

function reDrawSelectDescendants (dGenerations2Show) {
  updateLinksToSharedAncestors();
  // updateButtonBarIconsAndCounters("toggleMode8") ;
  // let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900; 

  let ancVal = document.getElementById("SelectDescendancySELECT").value;

  document.getElementById("demoDisplayMessageSPAN").innerText = "";
  document.getElementById("mainDisplaySVG").innerHTML = "";
  document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
  document.getElementById("mainDisplaySVG").setAttribute("height" , 2);

  if (ancVal =="") {
    document.getElementById("SelectDescendancyNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";

  
  
    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedAncestor = ancVal;

    let theAncestor = currentMatrix.details.ancestorList[ancVal];
    document.getElementById("SelectDescendancyNameH2").innerText = "Select Descendancy from " + theAncestor.ancestorName + " to DNA Tester" + (theAncestor.testerMatchesNum == 1 ? "" : "s");

    // document.getElementById("demoDisplayImgTABLE").style.display = "none";
      document.getElementById("demoDisplayIMG").style.display = "none";

    if (theAncestor.testerMatchesNum == 0) {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This Shared Ancestor does not connect to any DNA Testers currently entered in this Genetic Genealogy DNA Matrix.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
    // } else if (theTester.pedigreeReady == "notYet") {
    //   document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    //   document.getElementById("demoDisplayIMG").style.display = "none";
    //   document.getElementById("demoDisplayMessageSPAN").innerHTML = "The app is still loading the pedigree for this DNA Tester <BR>... please try again in a minute or so.";
    //   document.getElementById("mainDisplaySVG").innerHTML = "";
    } else {
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" ,   100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }

  console.log({ancVal});
  if (ancVal) {
    drawSelectedDescendancy( ancVal );
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 


function loadExistingMatrix(i) {
  console.log("loadExistingMatrix", {i});
  matrixStatus.loaded  = true;
  matrixStatus.haveEditRights = true;
  matrixStatus.numTesters  = 0;
  matrixStatus.numAncestors = 0;
  matrixStatus.numDNAmatches = 0;
  matrixStatus.numAdmins = 0;
  matrixStatus.numOwners = 0;
  matrixStatus.numContributors = 0;
  matrixStatus.numViewers = 0;
  matrixStatus.numWithAccess = 0;



  currentMatrix.name = TheMatrixesList.matrixList[i].matrixName; //"William Douglass patrilineal line GG DNA Matrix";
  currentMatrix.shortName = TheMatrixesList.matrixList[i].matrixShortName; //"Wm Douglass YDNA";
  currentMatrix.matrixID = TheMatrixesList.matrixList[i].matrixID; //"Wm Douglass YDNA";


  currentMatrix.isPublic = TheMatrixesList.matrixList[i].matrixIsPublic;; //"Greg's mtDNA lineage";
  currentMatrix.isPublicDesc = (currentMatrix.isPublic == 1 ? "Public":"Private"); //"Greg's mtDNA lineage";
  currentMatrix.autoJoin = TheMatrixesList.matrixList[i].matrixAutoJoin;; //"Greg's mtDNA lineage";
  currentMatrix.autoJoinDesc = (currentMatrix.autoJoin == 1 ? "Auto-Join":"By Request"); //"Greg's mtDNA lineage";
  currentMatrix.description = TheMatrixesList.matrixList[i].matrixDescription; //"Greg's mtDNA lineage";
  
  let theSettingsArray = TheMatrixesList.matrixList[i].matrixSettings.split("|");
  currentMatrix.settings = {};
  for (var i = 0; i < theSettingsArray.length; i++) {
    let whereColon = theSettingsArray[i].indexOf(":");
    if (whereColon > 1) {
      let key = theSettingsArray[i].substring(0, whereColon );
      let val = theSettingsArray[i].substring(whereColon + 1);
      currentMatrix.settings[key] = val;
    }
  }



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

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID );
  // toggleMode("toggleMode0");
}

async function getMatrixDetailsAndUpdate( ID, returnHomeAfterDetails = true ) {
  TheMatrixesDetails = await retrieveFromSQL("getMatrixDetails",["ID=" + ID]);
  console.log({TheMatrixesDetails})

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

  currentSettings = { FullPedigree : { nameFormat:"ABC" , showDates:false, numGens:3, directionFormat:"NWNE"},  SelectedPedigree:{directionFormat:"bottom"},SwapOrders :  {4 : {bottom:[]} , 7:{top:[], bottom:[]}, 10:{top:[], bottom:[]} }};

  updateTestsCrossMatrix ();
  makeWTmemberAccessList();
  retrieveTestersAncestorsFromWikiTree();

  for (var i = 0; i < TheMatrixesDetails.testerMatchList.length; i++) {
    let thisMatch = TheMatrixesDetails.testerMatchList[i];
    connectTesterMatchOnLoadingMatrix(thisMatch.tmTesterID,thisMatch.tmAhnenNum, thisMatch.tmAncestorWTID );
  }

  // SHOW the EDIT menu again
  document.getElementById("bigTopMenuCat1").style.display = "inline-block"

  if (returnHomeAfterDetails == true) {
    toggleMode("toggleMode0");
    updateButtonBarIconsAndCounters("toggleMode0");
  }
} 

function retrieveTestersAncestorsFromWikiTree() {
  console.log("DOING retrieveTestersAncestorsFromWikiTree");
  currentMatrix.testerCrossReference = {};
  currentMatrix.ancestorCrossReference = {};

  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
    let thisTester = currentMatrix.details.testerList[i];
    currentMatrix.testerCrossReference[ thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
    if (thisTester.testerWTID  > "" && thisTester.testerWTID != "none") {
      currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
      currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
      
    } else if (thisTester.testerWTID  > "" && thisTester.testerWTID == "none") {      
      currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
      currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
      currentMatrix.testerCrossReference[ "T" + thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
    }


    thisTester["pedigreeReady"] = "notYet";
    if (thisTester && thisTester.testerWTID && thisTester.testerWTID > "" ) {
      if (thisTester.testerWTID == "none") {
        thisTester["pedigreeReady"] = "never";
        addNonWikiTreeTesterToPeopleList(thisTester);
      } else {
        loadInfoFromWikiTree('getPeople',thisTester.testerWTID,  'ancestors');
      // once loaded, will automatically call updateTestersAncestors with results
      }

    }
  }

  for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
    let thisAncestor = currentMatrix.details.ancestorList[i];
    currentMatrix.ancestorCrossReference[ thisAncestor.ancestorID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
    if (thisAncestor.ancestorWTID  > "" && thisAncestor.ancestorWTID != "none") {
      currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
      currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTNum ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
    }

 
  }

  // console.log("T14:" , currentMatrix.testerCrossReference["T14"]);
}


function addNonWikiTreeTesterToPeopleList(thisTester) {
  console.log("Ready to addNonWikiTreeTesterToPeopleList", thisTester);
  let theTesterRecord = {Father:0, Mother:0};

  theTesterRecord.Gender = thisTester.testerGender;
  theTesterRecord.IsLiving = thisTester.testerIsLiving;
  theTesterRecord.RealName = thisTester.testerName.replace(thisTester.testerLNAB,"");
  theTesterRecord.LastNameAtBirth = thisTester.testerLNAB;
  theTesterRecord.Id = "T" + thisTester.testerID;
  theTesterRecord.Name = thisTester.testerName;


  thePeopleList[theTesterRecord.Id] = theTesterRecord;
    // testerBio : "BirthDate:1950s|BirthDateDecade:|BirthLocation:Ontario, Canada|"


}

  // thePeopleList = {}; // key for each object in this list will be the WikiTree ID # for person (WTNum) - or - "O" + OtherID from "others" table in DB
  // testerAhnentafels = []; // array of Ahnentafel arrays for each Tester ... using same index as currentMatrix.details.testerList 
  // edgeAncestors = []; // list of ancestors that don't have an entry in thePeopleList (YET) ... if > 10 generations is required, then these are the peeps to retrieve next

function updateTestersAncestors( keys, theDataFromWikiTree) {
  console.log( "updateTestersAncestors", {keys}, {theDataFromWikiTree} );
  let theWTnum = theDataFromWikiTree[0].resultByKey[keys].Id;
  console.log(keys + " = ID # ", theWTnum);
  let thisTesterIndex = currentMatrix.testerCrossReference[keys].i ; // position in currentMatrix.details.testerList (i.e.,  the "i" in the for (i ) loop)
  let thisTester = currentMatrix.details.testerList[ thisTesterIndex ];

  let negativeNumTranslator = {};

  for ( num in theDataFromWikiTree[0].people) {
    // console.log(num, theDataFromWikiTree[0].people[num].RealName + " " + theDataFromWikiTree[0].people[num].LastNameAtBirth);
    let indexNum = num;
    if (num < 0) {
      console.log("Found ",num, "in ancestors of",keys);
      currentNegativeNumberCounter++;
      indexNum = "N" + currentNegativeNumberCounter;
      negativeNumTranslator[num] = indexNum;
      theDataFromWikiTree[0].people[num].RealName = "Private";
      theDataFromWikiTree[0].people[num].LastNameAtBirth = "Person";
      theDataFromWikiTree[0].people[num]["OrigID"] = num;
      theDataFromWikiTree[0].people[num].Id = indexNum;
    }

    thePeopleList[indexNum] = theDataFromWikiTree[0].people[num];
  }

  testerAhnentafels[thisTesterIndex] = [theWTnum, theWTnum];

  if (thePeopleList[theWTnum].Father < 0) {
    thePeopleList[theWTnum].Father = negativeNumTranslator[thePeopleList[theWTnum].Father];
  }
  if (thePeopleList[theWTnum].Mother < 0) {
    thePeopleList[theWTnum].Mother = negativeNumTranslator[thePeopleList[theWTnum].Mother];
  }

  if (thePeopleList[theWTnum].Father && thePeopleList[theWTnum].Father != 0) {
    addToTesterAhnentafelArray(thisTesterIndex, theWTnum , 2 , thePeopleList[theWTnum].Father , negativeNumTranslator );
  }
  if (thePeopleList[theWTnum].Mother && thePeopleList[theWTnum].Mother != 0) {
    addToTesterAhnentafelArray(thisTesterIndex, theWTnum , 3 , thePeopleList[theWTnum].Mother  , negativeNumTranslator);
  }

  thisTester["pedigreeReady"] = "yes";
};

function addToTesterAhnentafelArray(thisTesterIndex, theWTnum , ahnNum , personID , negativeNumTranslator) {
  // STEP 0: Convert negative ID #s to placeholder numbers "N" + counter, so they can exist in the tree
  if (personID < 0) {
    personID = negativeNumTranslator[personID];
  }

  if (thePeopleList[personID].Father < 0) {
    thePeopleList[personID].Father = negativeNumTranslator[thePeopleList[personID].Father];
  }
  if (thePeopleList[personID].Mother < 0) {
    thePeopleList[personID].Mother = negativeNumTranslator[thePeopleList[personID].Mother];
  }


  // STEP 1:  Set the Ahnentafel number for this Tester to the Person ID from thePeopleList
  testerAhnentafels[thisTesterIndex][ahnNum] = personID;

  // STEP 2:  Recursively call this function with the Father and Mother, if they exist
  //          If they don't exist in thePeopleList, then add them to the list of EdgeAncestors for further follow-up
  if (thePeopleList[personID] && thePeopleList[personID].Father && thePeopleList[personID].Father != 0) {
      if (thePeopleList[ thePeopleList[personID].Father ]) {
        addToTesterAhnentafelArray(thisTesterIndex, personID , 2*ahnNum , thePeopleList[personID].Father  , negativeNumTranslator);
      } else {
        if (edgeAncestors.indexOf(thePeopleList[personID].Father) == -1){
          edgeAncestors.push(thePeopleList[personID].Father);
        }
      }
  }
  if (thePeopleList[personID] && thePeopleList[personID].Mother && thePeopleList[personID].Mother != 0) {
      if (thePeopleList[ thePeopleList[personID].Mother ]) {
        addToTesterAhnentafelArray(thisTesterIndex, personID , 2*ahnNum + 1 , thePeopleList[personID].Mother , negativeNumTranslator );
      } else {
        if (edgeAncestors.indexOf(thePeopleList[personID].Mother) == -1){
          edgeAncestors.push(thePeopleList[personID].Mother);
        }
      }
  }

}

function updateLinksToSharedAncestors(testerNum = -1, ancNum = -1) {
  let TstartNum = testerNum;
  let TendNum = testerNum + 1;
  let AstartNum = ancNum;
  let AendNum = ancNum + 1;

  if (testerNum == -1 && ancNum == -1 && currentMatrix.calculatedTesterAncestorMatches == true) {
    // return;
  } else if (testerNum == -1 && ancNum == -1 ) {
    currentMatrix.calculatedTesterAncestorMatches = true;
  }

  if (testerNum == -1) {
      TstartNum = 0;
      TendNum = currentMatrix.details.testerList.length ;
  }

  if (ancNum == -1) {
      AstartNum = 0;
      AendNum = currentMatrix.details.ancestorList.length ;
  }


  // RESET COUNTERS
  for (var t = TstartNum; t < TendNum; t++) {
    for (var a = AstartNum; a < AendNum; a++) {
      currentMatrix.details.testerList[t]['ancestorMatches'] = [];
      currentMatrix.details.testerList[t]['ancestorMatchesNum'] = 0;
      currentMatrix.details.ancestorList[a]['testerMatches'] = [];
      currentMatrix.details.ancestorList[a]['testerMatchesNum'] = 0;
    }
  }

  // BIG DOUBLE LOOP TO TEST ALL TESTERS AND ANCESTORS MATCHES
  for (var t = TstartNum; t < TendNum; t++) {
    if (!testerAhnentafels[t]) {
      // console.log("NO AHNENTAFEL for Tester # ",t);
      continue;
    }
    for (var a = AstartNum; a < AendNum; a++) {
      
      currentMatrix.details.ancestorList[a]['testerMatches'][t] = [];
      currentMatrix.details.testerList[t]['ancestorMatches'][a] = [];
      

      if (currentMatrix.details.ancestorList[a].ancestorType == "O") {
        // console.log("Not a WikiTree Ancestor - ancestor # ", a);
      } else {
        let ancWTNum = currentMatrix.details.ancestorList[a].ancestorWTNum;
        // console.log("Finding Links between Tester # ", t, " and Ancestor # ", a, ancWTNum);
        let thisIndex = -1;
        let lastIndex = 2;
        let addToCount = 0;
        while (testerAhnentafels[t].indexOf(1.0 * ancWTNum, lastIndex) > -1) {
          thisIndex = testerAhnentafels[t].indexOf(1.0 * ancWTNum, lastIndex);
          // console.log("FOUND LINK AT AHNENTAFEL # ", thisIndex);
          let matchObject = {tester:t, ancestor:a, ahnNum:thisIndex};
          currentMatrix.details.ancestorList[a]['testerMatches'][t].push(thisIndex);
          currentMatrix.details.testerList[t]['ancestorMatches'][a].push(thisIndex);
          
          lastIndex = thisIndex + 1;
          addToCount = 1;
        }
        currentMatrix.details.ancestorList[a]['testerMatchesNum'] += addToCount;
        currentMatrix.details.testerList[t]['ancestorMatchesNum'] += addToCount;


      }
    }
  }
}





function makeWTmemberAccessList() {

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
    checkAddToPeopleList( currentMatrix.details.accessList[i].adminWTID);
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

      currentDNAtestersTestsCrossMatrix[thisCellID][ thisTestBin ][ thisTestTag ]  = thisMatchObject ;
      currentDNAtestersTestsCrossMatrix[thisCellID][ thisTestNum ]++;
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
                "<input type=radio id=newMatrixPrivacyRadio2 name=privacySettingDefaultLiving value='FN'  onclick='updatePrivacySetting(1, false);' >Living people: First Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio3 name=privacySettingDefaultLiving value='LN'  onclick='updatePrivacySetting(2, false);' >Living people: Last Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio4 name=privacySettingDefaultLiving value='ABC'  onclick='updatePrivacySetting(3, false);' >Living people: Initials only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio5 name=privacySettingDefaultLiving value='Living'  onclick='updatePrivacySetting(4, false);' >Living people: 'Living'  "  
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
                "<input type=radio id=newMatrixPrivacyRadio2 name=privacySettingDefaultLiving value='FN'  onclick='updatePrivacySetting(1, false);' "+ (currentMatrix.settings.living == "FN" ? "checked":"") +">Living people: First Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio3 name=privacySettingDefaultLiving value='LN'  onclick='updatePrivacySetting(2, false);' "+ (currentMatrix.settings.living == "LN" ? "checked":"") +">Living people: Last Names only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio4 name=privacySettingDefaultLiving value='ABC'  onclick='updatePrivacySetting(3, false);' "+ (currentMatrix.settings.living == "ABC" ? "checked":"") +">Living people: Initials only  " + 
                "<br/><input type=radio id=newMatrixPrivacyRadio5 name=privacySettingDefaultLiving value='Living'  onclick='updatePrivacySetting(4, false);' "+ (currentMatrix.settings.living == "Living" ? "checked":"") +">Living people: 'Living'  "  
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

function addTester() {
  // matrixStatus.numTesters++;
  // updateButtonBarIconsAndCounters("toggleMode1") ;
}

// function editTester() {
//    let contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose an existing DNA Tester to EDIT</H2></TH></TR>" + 
//         "<TR><TH colspan=2 align=center><SELECT><option value=''>Click here to choose DNA Tester to Edit ...... <option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo </SELECT></TH></TR>" + 
//         "<TR><TH colspan=2 align=center><button onclick='editDNAtesterNow();'>Edit DNA Tester</button></TH></TR>" + 
//         "</TABLE>";

//     document.getElementById("theBlobTable").innerHTML = contentHTML;
//     document.getElementById("ggDNAmatrixExplainerH1").innerText = "Edit DNA Tester";
// }

function subTester() {
  if (matrixStatus.numTesters > 0) {
    // matrixStatus.numTesters--;
    // updateButtonBarIconsAndCounters("toggleMode2") ;
  }
}

function removeDNAtester(testerNum = -1) {
  let testerName = ""; 
  if (testerNum > -1) {
    testerName = currentMatrix.details.testerList[testerNum].testerName;
  } else {
    if (document.getElementById("removeDNAtesterSELECT").value > "") {
      testerNum = document.getElementById("removeDNAtesterSELECT").value;
      testerName = currentMatrix.details.testerList[testerNum].testerName;
    }
  
    if (testerName == "") {
      showWarningMessage("You need to choose a <B>DNA Tester to REMOVE</B> from the drop-down list.");
      return;
    } else {
      showWarningMessage("");
    }
  }

   let contentHTML = "<H2>Are you SURE you want to Remove this DNA Tester ?</H2>" +       

        "<H4><B>ARE YOU SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove "+ testerName + " from this Genetic Genealogy DNA Matrix</LI><LI>Also <B>remove all DNA Matches</B> associated with "+ testerName + " from the Matrix</LI></UL></P>"   +
        "<P align=center><button onclick='removeDNAtesterNow(" + testerNum + ");'>YES - Please Remove this DNA Tester - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function removeDNAtesterNow(testerNum) {
  showWarningMessage("");
   let testerName = ""; 
    
      testerName = currentMatrix.details.testerList[testerNum].testerName;
    


   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Remove this DNA Tester ?</H2>" +   
      "<H4><B>ARE YOU REALLY SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>" +
        "<BR/><BR/><BR/><P align=center><button onclick='removeDNAtesterRightNow("+testerNum + ");'>YES - I'm DEFINITELY Sure - Please Remove this DNA Tester - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function removeDNAtesterRightNow(testerNum) {
  // matrixStatus.numTesters--;
  // returnHome() ;
  showWarningMessage("DNA Tester removed from this GG DNA Matrix.", 'darkgreen', 'white');
  let testerIDtoRemove = currentMatrix.details.testerList[testerNum].testerID;
  

  await retrieveFromSQL("removeTester", ["ID=" + testerIDtoRemove ]);
  getMatrixDetailsAndUpdate( currentMatrix.matrixID );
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


function removeAncestor(testerValue = -1) {
  
  if (testerValue == -1){
    testerValue = document.getElementById("removeAncestorSELECT").value;
  }

  if (testerValue == "") {
    showWarningMessage("You need to choose a <B>Shared Ancestor to REMOVE</B> from the drop-down list.");
    return;
  } else {
    showWarningMessage("");
  }

  let testerName = ""; 
    if (testerValue > "") {
      testerName = currentMatrix.details.ancestorList[testerValue].ancestorName;
    }


   let contentHTML = "<H2>Are you SURE you want to Remove this Shared Ancestor ?</H2>" +         
      "<H4><B>ARE YOU SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove "+ testerName + " from the list of Shared Ancestors in this Genetic Genealogy DNA Matrix</LI><LI>You will no longer be able to generate reports of descendants from "+ testerName + " in this app</LI><LI>If "+ testerName + " is a direct ancestor of any of the current DNA Testers, they will still appear in Full Pedigree charts</LI></UL></P>"   +
        "<P align=center><button onclick='removeAncestorNow("+ testerValue + ");'>YES - Please Remove this Shared Ancestor - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function removeAncestorNow(ancNum) {
  let ancName = currentMatrix.details.ancestorList[ancNum].ancestorName;

  showWarningMessage("");
   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Remove this Shared Ancestor ?</H2>" +         
    "<H4><B>ARE YOU REALLY SURE you want to remove "+ ancName.toUpperCase() +" ?</B></H4>"   +
        "<BR/><BR/><BR/><P align=center><button onclick='removeAncestorRightNow(" + ancNum + ");'>YES - I'm DEFINITELY Sure - Please Remove this Shared Ancestor - "+ ancName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function removeAncestorRightNow(ancNum) {
  matrixStatus.numTesters--;
  returnHome() ;
  showWarningMessage("Shared Ancestor removed from this GG DNA Matrix.", 'darkgreen', 'white');
  let ancestorIDtoRemove = currentMatrix.details.ancestorList[ancNum].ancestorID;

  await retrieveFromSQL("removeSharedAncestor", ["ID=" + ancestorIDtoRemove ]);
  getMatrixDetailsAndUpdate( currentMatrix.matrixID );
}


function addAncestor() {
  // matrixStatus.numAncestors++;
  // updateButtonBarIconsAndCounters("toggleMode5") ;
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

function editAncestor( ancNum) {
  console.log("editAncestor", {ancNum});
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  let theBirthDate = extractFromBioString(ancRec.ancestorBio, "BirthDate");
  let theBirthDateDecade = extractFromBioString(ancRec.ancestorBio, "BirthDateDecade");
  let theBirthLocation = extractFromBioString(ancRec.ancestorBio, "BirthLocation");

  let thisBirthDate = theBirthDate > "" ? theBirthDate : theBirthDateDecade;

  let theDeathDate = extractFromBioString(ancRec.ancestorBio, "DeathDate");
  let theDeathDateDecade = extractFromBioString(ancRec.ancestorBio, "DeathDateDecade");
  let theDeathLocation = extractFromBioString(ancRec.ancestorBio, "DeathLocation");

  let thisDeathDate = theDeathDate > "" ? theDeathDate : theDeathDateDecade;

   // let contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose an existing Shared Ancestor to EDIT</H2></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><SELECT><option value=''>Click here to choose Shared Ancestor to Edit ...... <option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo </SELECT></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><button onclick='removeDNAAncestorNow();'>Edit Shared Ancestor</button></TH></TR>" + 
        // "</TABLE>";
  contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AddSharedAncestorTableTopH2>Edit information for Shared Ancestor</H2></TH></TR>" ;

  if (ancRec.ancestorType == "W") {
      contentHTML +=  "<TR class=WikiTreeMemberRow><TH>WikiTree ID:</TH><TD>"+ "<A target=_blank href=\"https://www.wikitree.com/wiki/"+ ancRec.ancestorWTID + "\">" + ancRec.ancestorWTID + "</TD></TR>" ;
  } else {
    contentHTML +=  "<TR class=WikiTreeMemberRow><TH>WikiTree ID:</TH><TD> n/a </TD></TR>";
  }


    contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Full Name:</TH><TD><input id=EditAncFullName type=text size=50 value=\"" + ancRec.ancestorName +"\"></TD></TR>" +
          "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Last Name at Birth:</TH><TD><input id=EditAncLNAB type=text size=50 value=\"" + ancRec.ancestorLNAB +"\"></TD></TR>" ;

            contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Birth Date:</TH><TD> <input id=EditAncBirthDate type=text size=50 value=\""  + thisBirthDate + "\"></TD></TR>" +
              "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Birth Location:</TH><TD> <input id=EditAncBirthLocation type=text size=50 value=\""  + theBirthLocation + "\"></TD></TR>" ;

    if (ancRec.ancestorIsLiving == "0"){
        
      contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Death Date:</TH><TD> <input id=EditAncDeathDate type=text size=50 value=\""  + thisDeathDate + "\"></TD></TR>" +
        "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Death Location:</TH><TD> <input id=EditAncDeathLocation type=text size=50 value=\""  + theDeathLocation + "\"></TD></TR>" ;
    }


         // "<TR id=TesterTypeRadioBtnTR><TH colspan=2 align=center><labelled l><input onclick='toggleNewTesterRows(true);' type=radio name=TesterType id=IsWikiTreeMember value=W checked>WIKITREE PROFILE</label><label> <input onclick='toggleNewTesterRows(false);' type=radio name=TesterType id=IsNonMember value=O>Not on WIKITREE</label></TH></TR>" + 
        // "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        


  contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Gender:</TH><TD><input type=radio name=OtherGender id=OtherGenderMale value=Male " + (ancRec.ancestorGender == "Male" ? "checked":"") + " >Male <input type=radio name=OtherGender id=OtherGenderFemale value=Female " + (ancRec.ancestorGender == "Female" ? "checked":"") + ">Female</TD></TR>" +
        "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Living:</TH><TD><input type=radio name=OtherLiving id=IsOtherLiving value=W " + (ancRec.ancestorIsLiving == "1" ? "checked":"") + ">YES - still living <input type=radio name=OtherLiving id=IsOtherDead value=O " + (ancRec.ancestorIsLiving == "0" ? "checked":"") + ">NO - ancestor is now deceased</TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR id=addAncestorTR><TH colspan=2 align=center><button onclick='updateSharedAncestor("+ancNum+");'>Update Shared Ancestor</button></TH></TR>" + 
        "<TR  style='display:revert;' id=AddSharedAncestorUpdateInfoTR><TH  id=AddSharedAncestorUpdateInfoTH colspan=2 align=center></TH></TR>" ;

  contentHTML +=       
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListAncestors();'>View All Shared Ancestors</button></TH></TR>" +
        "</TABLE>";

    document.getElementById("theBlobTable").innerHTML = contentHTML;
    document.getElementById("ggDNAmatrixExplainerH1").innerText = "Update Shared Ancestor";
}

async function updateSharedAncestor(ancNum) {
  console.log("updateAncestor", {ancNum});
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  let theBio = ancRec.ancestorBio;

  let fieldsToUpdate = ["BirthDate","BirthLocation","DeathDate","DeathLocation"];

  for (var i = 0; i < fieldsToUpdate.length; i++) {
    let thisField = fieldsToUpdate[i];
    if (document.getElementById("EditAnc" + thisField) && document.getElementById("EditAnc" + thisField).value) {
      theBio = updateBioString(theBio, thisField, document.getElementById("EditAnc" + thisField).value);
    }
  }
  console.log({theBio});

  let newName = document.getElementById("EditAncFullName").value;
  let newLNAB = document.getElementById("EditAncLNAB").value;

  let newGender = "Male";
  if (document.getElementById("OtherGenderFemale").checked== true) {
    newGender = "Female";
  };

  let newIsLiving = 0;
  if (document.getElementById("IsOtherLiving").checked== true) {
    newIsLiving = 1;
  };

  let updated = await retrieveFromSQL("updateAncestor", ["ID=" + currentMatrix.matrixID, "AncID=" + ancRec.ancestorID , "name=" + newName, "LNAB=" + newLNAB ,
    "gender=" + newGender, "living=" + newIsLiving, "bio=" + theBio]);

  console.log({updated});

  if (updated == true) {
    toggleMode("toggleMode0");
  }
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

function subAncestor() {
  if (matrixStatus.numAncestors > 0) {
    // matrixStatus.numAncestors--;
    // updateButtonBarIconsAndCounters("toggleMode6") ;
  }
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
    1 : matrixStatus.loaded && matrixStatus.haveEditRights , // + Tester
    2 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numTesters > 1 , // - Tester
    3 : matrixStatus.loaded && matrixStatus.numTesters > 0 , // Tester Full Pedigree
    4 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0 , // Tester Shared Ancestors
    
    // ANCESTOR icons
    5 : matrixStatus.loaded && matrixStatus.haveEditRights , // + Ancestor
    6 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numAncestors > 1 , // - Ancestor
    7 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0, // All Paths
    8 : matrixStatus.loaded && matrixStatus.numTesters > 0  && matrixStatus.numAncestors > 0, // One Ancestor to All Descendants
    
    // DNA icons
    9 : matrixStatus.loaded && matrixStatus.haveEditRights && matrixStatus.numTesters > 1, // Edit DNA Matches
    10 : matrixStatus.loaded && matrixStatus.numTesters > 1  && matrixStatus.numAncestors > 0 && matrixStatus.numDNAmatches > 0, // View All DNA Matches
    
    
  };

  if (matrixStatus.loaded == 0) {
    if (document.getElementById("LeftmostDashboard")) document.getElementById("LeftmostDashboard").innerHTML = "<I>no matrix loaded</I>";
    // HIDE the EDIT menu
    document.getElementById("bigTopMenuCat1").style.display = "none";
  } else {
    if (document.getElementById("LeftmostDashboard")) document.getElementById("LeftmostDashboard").innerHTML = "<B>" + "<A onclick=toggleMode('toggleMode0');>" + currentMatrix.shortName  + "</A>" + "</B>";
  }

  if (matrixStatus.numTesters == 0) {
    if (document.getElementById("TesterDashboard")) document.getElementById("TesterDashboard").innerHTML = "<I>0 testers</I>";
  } else {
    if (document.getElementById("TesterDashboard")) document.getElementById("TesterDashboard").innerHTML ="<A onclick=showListTesters()>" + matrixStatus.numTesters + " tester" + (matrixStatus.numTesters == 1?"":"s") + "</A>";
  }
  
  if (matrixStatus.numAncestors == 0) {
    if(document.getElementById("AncestorDashboard")) document.getElementById("AncestorDashboard").innerHTML = "<I>0 ancestors</I>";
  } else {
    if(document.getElementById("AncestorDashboard")) document.getElementById("AncestorDashboard").innerHTML = "<A onclick=showListAncestors()>" + matrixStatus.numAncestors + " ancestor" + (matrixStatus.numAncestors == 1?"":"s") + "</A>";
  }
  
  if (matrixStatus.numDNAmatches == 0) {
    if (document.getElementById("DNADashboard")) document.getElementById("DNADashboard").innerHTML = "<I>0 DNA matches</I>";
  } else {
    if (document.getElementById("DNADashboard")) document.getElementById("DNADashboard").innerHTML = "<A onclick=showListMatches()>" + matrixStatus.numDNAmatches + " DNA match" + (matrixStatus.numDNAmatches == 1?"":"es") + "</A>";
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

function toggleNewTesterRows(isWikiTree = true) {
  $(".WikiTreeMemberRow").map(function() { this.style.display = isWikiTree == false ? "none" : "revert" ; });
  $(".NOTonWTreeRow").map(function() { this.style.display = isWikiTree == true ? "none" : "revert" ; });
  showWarningMessage("");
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
          addTesterButton = " &nbsp; " + addSpecialButton( "info", "showPersonPopup",  DNAtestsArrayObject.auDNATesters[obj].Id );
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
          addTesterButton = " &nbsp; " + addSpecialButton( "info", "showPersonPopup",  DNAtestsArrayObject.auDNATesters[obj].Id );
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

function addTesterFromPersonPopupList( WTID ) {
  console.log("GOing to  addTesterFromPersonPopupList", {WTID});
  let thePerson = thePeopleList[WTID];
  console.log({thePerson});
  toggleMode("toggleMode1");
  toggleNewTesterRows(false);

  console.log({thePerson});
  document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
  // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
  document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
  document.getElementById("addTesterLNAB").innerHTML = thePerson.LastNameAtBirth;
  if (thePerson.Gender == "Male") {
    document.getElementById("OtherGenderFemaleLabel").style.display = "none";
    document.getElementById("OtherGenderMale").checked = true;;
  } else if (thePerson.Gender == "Female") {
    document.getElementById("OtherGenderMaleLabel").style.display = "none";
    document.getElementById("OtherGenderFemale").checked = true;;
  }

  if (thePerson.IsLiving == 1) {
    document.getElementById("IsOtherDeadLabel").style.display = "none";
    document.getElementById("IsOtherLiving").checked = true;;
  } else if (thePerson.IsLiving == 0) {
    document.getElementById("IsOtherLivingLabel").style.display = "none";
    document.getElementById("IsOtherDead").checked = true;;
  }

  if (thePerson.BirthDate) {  
    // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDate;
    document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDate;
  } else {
    // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDateDecade;
    document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDateDecade;
  }

  // document.getElementById("addTesterBirthLocation").innerHTML = thePerson.BirthLocation;
  document.getElementById("NotWTreeBirthLocation").value = thePerson.BirthLocation;

  $(".NOTonPopUpWTreer").map(function() { this.style.display =  "none" ; });
}


async function loadUpWikiTreeSharedAncestor(WTID) {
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

  if (DNAtestsArrayObject.auDNAnum == 0) {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.auDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.auDNATesters[obj] ); 
    
      DNAtestsArrayObject.auDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.auDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterAU_" + DNAtestsArrayObject.auDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.auDNATesters[obj].Name + 
      (DNAtestsArrayObject.auDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.auDNATesters[obj].haplom > "" ? ", <I>(mt haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplom + ")</I>": "") + 
      (DNAtestsArrayObject.auDNATesters[obj].haplo > "" ? ", <I>(Y haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplo + ")</I>": "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterAU_", DNAtestsArrayObject.auDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.auDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.mtDNAnum == 0) {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.mtDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.mtDNATesters[obj] ); 
    
      DNAtestsArrayObject.mtDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.mtDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterMT_" + DNAtestsArrayObject.mtDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.mtDNATesters[obj].Name + 
      (DNAtestsArrayObject.mtDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.mtDNATesters[obj].haplom > "" ? ", mt haplo: <B>" + DNAtestsArrayObject.mtDNATesters[obj].haplom + "</B>" : "") + 
      (DNAtestsArrayObject.mtDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + "</A>" : "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterMT_", DNAtestsArrayObject.mtDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.mtDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.yDNAnum == 0) {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.yDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.yDNATesters[obj] ); 
    
      DNAtestsArrayObject.yDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.yDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterY_" + DNAtestsArrayObject.yDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.yDNATesters[obj].Name + 
      (DNAtestsArrayObject.yDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.yDNATesters[obj].haplo > "" ? ", Y haplo: <B>" + DNAtestsArrayObject.yDNATesters[obj].haplo + "</B>" : "") + 
      (DNAtestsArrayObject.yDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + "</A>" : "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterY_", DNAtestsArrayObject.yDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.yDNATestsList += "</UL>" ;
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  // document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  // document.getElementById("addDNAtesterTR").style.display = "none" ; 
  // document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddSharedAncestorUpdateInfoTR").style.display = "revert" ; 
  // document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>Shared Ancestor:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";

  let birthInfo = personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation ;
  if (personObj.BirthDate && personObj.BirthDate > "") {
      birthInfo = personObj.BirthDate.replace(/-00/g,"") + "<BR/>" + personObj.BirthLocation ;
  }
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + birthInfo + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  if (isLiving == "false"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Died:</B></TD><TD>" + personObj.DeathDate + "<BR/>" + personObj.DeathLocation + "</TD></TR>";
  }
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>Related DNA Test Takers</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Female"){
    theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  }
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  // theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  //   theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
  //   theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
  //   if (personObj.Gender == "Male"){
  //     theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
  //   }
  // theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  // theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  // if (personObj.Gender == "Male"){
  //   theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  // }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddSharedAncestorUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddSharedAncestorTableTopH2").innerHTML = "Shared Ancestor added!";
//   TesterTypeRadioBtnTR
// AddTestsUpdateInfoTR
// addDNAtesterTR
// saveDNAtesterTR

    // 1 ancestorID Primary  bigint          AUTO_INCREMENT  
    // 2 ancestorWTID  varchar(100)            
    // 3 ancestorWTNum int           
    // 4 ancestorName  varchar(100)            
    // 5 ancestorType  char(1)           
    // 6 ancestorMatrixID  int           
    // 7 ancestorBio varchar(1000) 


let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|" + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "bio=" + theBio ]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );
}

async function loadUpWikiTreeDNAtester(WTID) {
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      

  let testerTests = "";

  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      if (testerTests > "") {testerTests += "|";}
      testerTests += responseTests[0].dnaTests[i].dna_id;

      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";

      if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
        GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      }

      if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
        HaploMT = responseTests[0].dnaTests[i].haplom;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
        HaploY = responseTests[0].dnaTests[i].haplo;
      }
    }
  }

  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";

    // FIELDS TO ADD TO DB
    //   type
    //   bio
    //   LNAB
    //   gender
    //   living
    //   GEDmatch
    //   mtKit
    //   yKit
    //   haploY
    //   haploMT

  let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );
}

async function loadUpWikiTreeDNAtesterFromPopup(WTID) {
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      

  let testerTests = "";

  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      if (testerTests > "") {testerTests += "|";}
      testerTests += responseTests[0].dnaTests[i].dna_id;

      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";

      if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
        GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      }

      if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
        HaploMT = responseTests[0].dnaTests[i].haplom;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
        HaploY = responseTests[0].dnaTests[i].haplo;
      }
    }
  }

  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";

    // FIELDS TO ADD TO DB
    //   type
    //   bio
    //   LNAB
    //   gender
    //   living
    //   GEDmatch
    //   mtKit
    //   yKit
    //   haploY
    //   haploMT

  let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );
}

async function loadNonWikiTreeDNAtester() {
  // let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  // console.log({responsePerson});
  // let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  // let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  // console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
  let HaploMT = "";
  let HaploY = "";
  

  let testerTests = "" ;

    for (var i = 1; i < allDNAtestTypes.length; i++) {
      if (allDNAtestTypes[i] && allDNAtestTypes[i].type > ""){
        let theDNAtype = allDNAtestTypes[i].type.replace("DNA","");
        if (document.getElementById("OtherTYPE" + theDNAtype + i).checked == true) {
          if (testerTests == "") {testerTests += "|";}
          testerTests +=document.getElementById("OtherTYPE" + theDNAtype + i).value + "|";

          DNAtestsArrayObject[allDNAtestTypes[i].type].push(allDNAtestTypes[i]);
          DNAtestsArrayObject[allDNAtestTypes[i].type + "TestsList"] += "<LI>" + allDNAtestTypes[i].name + "</LI>"              
        }            
      }
    }
       


  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  // console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  let personObj = {};

  personObj.FullName = document.getElementById("NotWTreeFullName").value;
  personObj.LastNameAtBirth = document.getElementById("NotWTreeLastName").value;
  personObj.BirthDate = document.getElementById("NotWTreeBirthDate").value;
  personObj.BirthLocation = document.getElementById("NotWTreeBirthLocation").value;
  personObj.Gender = document.getElementById("OtherGenderMale").checked == true ? "Male" : "Female";
  personObj.IsLiving = document.getElementById("IsOtherLiving").checked;

  GEDmatchID = document.getElementById("NotWTreeGEDmatchID").value;
  mitoYDNA_mtDNAkit = document.getElementById("NotWTreemitoYDNA_mtDNAkit").value;
  mitoYDNA_yDNAkit = document.getElementById("NotWTreemitoYDNA_yDNAkit").value;
  HaploMT = document.getElementById("NotWTreemitoHaploMT").value;
  HaploY = document.getElementById("NotWTreemitoHaploY").value;
  
  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD>" + personObj.FullName  +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + "<I>n/a</I>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org Y DNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
    }
  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";
//   TesterTypeRadioBtnTR
// AddTestsUpdateInfoTR
// addDNAtesterTR
// saveDNAtesterTR

//   NotWTreemitoHaploMT

// NotWTreemitoHaploY

   let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=none", "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

}

async function loadNonWikiTreeAncestor() {
  // let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  // console.log({responsePerson});
  // let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  // let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  // console.log({responseTests});

  
  // console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addAncestorTR").style.display = "none" ; 
  // document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddSharedAncestorUpdateInfoTR").style.display = "revert" ; 
  // document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  let personObj = {};

  personObj.FullName = document.getElementById("NotWTreeFullName").value;
  personObj.LastNameAtBirth = document.getElementById("NotWTreeLastName").value;
  personObj.BirthDate = document.getElementById("NotWTreeBirthDate").value;
  personObj.BirthLocation = document.getElementById("NotWTreeBirthLocation").value;
  personObj.DeathDate = document.getElementById("NotWTreeDeathDate").value;
  personObj.DeathLocation = document.getElementById("NotWTreeDeathLocation").value;
  personObj.Gender = document.getElementById("OtherGenderMale").checked == true ? "Male" : "Female";
  personObj.IsLiving = document.getElementById("IsOtherLiving").checked;

  
  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD>" + personObj.FullName  +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + "<I>n/a</I>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDate + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Died:</B></TD><TD>" + personObj.DeathDate + "<BR/>" + personObj.DeathLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  
  theInnerHTML += "</TABLE>";

  document.getElementById("AddSharedAncestorUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddSharedAncestorTableTopH2").innerHTML = "Ancestor added!";
//   TesterTypeRadioBtnTR
// AddTestsUpdateInfoTR
// addDNAtesterTR
// saveDNAtesterTR

//   NotWTreemitoHaploMT

// NotWTreemitoHaploY

   let bioFields = ["BirthDate","BirthLocation","DeathDate","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|"  + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + "DeathDate:" + personObj.DeathDate + "|"  + "|"  + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=none" , "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName ,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "bio=" + theBio ]);

  // await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=none", "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName,
  //   "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
  //   "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

}

function addSharedAncestor() {
  let isWikiTreer = !($(".WikiTreeMemberRow")[0].style.display == "none");
  console.log("ADDING A WIKITREE PROFILE: ", {isWikiTreer});
  if (isWikiTreer && document.getElementById("IsWTreeID").value.trim() == "") {
    console.log("NEED A VALUE HERE !!!!");
    showWarningMessage("<B>You need to enter a valid WikiTree ID.</B><BR><I>e.g. Clarke-11007</I>");
  } else if (isWikiTreer) {
    let theWTID = document.getElementById("IsWTreeID").value.trim();
    console.log("Will have to load up the profile of " + theWTID);
    loadUpWikiTreeSharedAncestor(theWTID);
    showWarningMessage("");

  } else if (isWikiTreer == false && (document.getElementById("NotWTreeFullName").value.trim() == "" || document.getElementById("NotWTreeLastName").value.trim() == "" || document.getElementById("NotWTreeBirthDate").value.trim() == "" || document.getElementById("NotWTreeBirthLocation").value.trim() == "")) {
    showWarningMessage("<B>You need to enter information in all four fields below.</B><BR><I>(even if it is simply 'Unknown' or 'Private')</I>");
  } else if (isWikiTreer == false && (document.getElementById("OtherGenderMale").checked  == false && document.getElementById("OtherGenderFemale").checked == false)) {
    showWarningMessage("<B>You need to choose a Gender.</B><BR><I>(Click the appropriate radio button below)</I>");
  } else if (isWikiTreer == false) {
    console.log("Will have to load up the profile of " + document.getElementById("NotWTreeFullName").value.trim());
    loadNonWikiTreeAncestor();

    showWarningMessage("");
  }

}

function addDNAtesterNow() {
  let isWikiTreer = !($(".WikiTreeMemberRow")[0].style.display == "none");
  console.log("ADDING A WIKITREER: ", {isWikiTreer});
  if (!isWikiTreer && document.getElementById("addTesterLNAB").innerHTML.indexOf("<input") == -1) {
    console.log("READY TO LOAD a WIKITREER from a PERSON POPUP CLICK !!!!");
    let theWTID = document.getElementById("PopupWikiTreeTesterName").innerText;
    loadUpWikiTreeDNAtesterFromPopup(theWTID);
    showWarningMessage("");

  } else if (isWikiTreer && document.getElementById("IsWTreeID").value.trim() == "") {
    console.log("NEED A VALUE HERE !!!!");
    showWarningMessage("<B>You need to enter a valid WikiTree ID.</B><BR><I>e.g. Clarke-11007</I>");
  } else if (isWikiTreer) {
    let theWTID = document.getElementById("IsWTreeID").value.trim();
    console.log("Will have to load up the profile of " + theWTID);
    loadUpWikiTreeDNAtester(theWTID);
    showWarningMessage("");

  } else if (isWikiTreer == false && (document.getElementById("NotWTreeFullName").value.trim() == "" || document.getElementById("NotWTreeLastName").value.trim() == "" || document.getElementById("NotWTreeBirthDate").value.trim() == "" || document.getElementById("NotWTreeBirthLocation").value.trim() == "")) {
    showWarningMessage("<B>You need to enter information in all four fields below.</B><BR><I>(even if it is simply 'Unknown' or 'Private')</I>");
  } else if (isWikiTreer == false && (document.getElementById("OtherGenderMale").checked  == false && document.getElementById("OtherGenderFemale").checked == false)) {
    showWarningMessage("<B>You need to choose a Gender.</B><BR><I>(Click the appropriate radio button below)</I>");
  } else if (isWikiTreer == false) {
    console.log("Will have to load up the profile of " + document.getElementById("NotWTreeFullName").value.trim());
    loadNonWikiTreeDNAtester();

    showWarningMessage("");
  }

}

function showWarningMessage( newMsg, bkgdColor = "yellow", fontColor = "black" ) {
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



function updateDNAmatches(updateType = 0) {

  console.log("GOING to updateDNAmatches NOW !!!");

  let numTimesThroughLoop = currentMatrix.details.testerList.length;
  if (updateType > 0) {
    numTimesThroughLoop = allDNAtestTypes.length;
  }

  let rowNum = 0;
  for (var i = 0; i < numTimesThroughLoop; i++) {
    let thisRow = document.getElementById("DNAmatchRowID_" + i) ;
    let thisRowID = "";
    let thisRowAmount = "";
    let thisRowInfo = "";
    let thisRowNotes = "";
    if (thisRow) {
      thisRowID = thisRow.value;
      thisRowAmount = document.getElementById("DNAmatchAmount_" + i).value;
      thisRowInfo = document.getElementById("DNAmatchAddlInfo_" + i).value;
      thisRowNotes = document.getElementById("DNAmatchNotes_" + i).value;
      console.log("Found something at row ", i, {thisRowID}, {thisRowAmount},thisRowInfo,thisRowNotes);

      let RowIDarray = thisRowID.split("_");
      let thisMatchCellID = RowIDarray[0];
      let thisMatchBin = RowIDarray[1].replace("DNA","Tests");
      let thisMatchTestTag = RowIDarray[2];

      currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin][thisMatchTestTag] = {"Amount":thisRowAmount,"Info":thisRowInfo,"Notes":thisRowNotes};

      updateDNAmatchInDatabase(RowIDarray, thisRowAmount,thisRowInfo,thisRowNotes);

      let foundRecordInCurrentDetails = false;
      for (var j = 0; j < currentMatrix.details.DNAmatchList.length; j++) {
        let thisMatch = currentMatrix.details.DNAmatchList[j];
        if (thisMatchCellID == thisMatch.dmTester1ID + "x" + thisMatch.dmTester2ID  && thisMatchTestTag == thisMatch.dmTestTag) {
          console.log("Found a match to update : ", thisMatch);
          thisMatch.dmAmount = thisRowAmount;
          thisMatch.dmInfo = thisRowInfo;
          thisMatch.dmNotes = thisRowNotes;
          foundRecordInCurrentDetails = true;
        }
      }

      if (thisRowAmount > "" && foundRecordInCurrentDetails == false) {
          // need to update
        console.log("Need to update the currentMatrix details DNAmatchList");
      }

    }
    
  }
  console.log({currentDNAtestersTestsCrossMatrix});
}

async function updateDNAmatchInDatabase(RowIDarray, thisRowAmount,thisRowInfo,thisRowNotes) {
  let testerIDsArray = RowIDarray[0].split("x");
  let thisTestObject = {};

  for (var i = 0; i < appDNAtestTypes.length; i++) {
    if (appDNAtestTypes[i].idTag == RowIDarray[2]) {
      thisTestObject = appDNAtestTypes[i];
      break;
    }
  }


  let updateObj = {
    Tester1ID:testerIDsArray[0],
    Tester2ID:testerIDsArray[1],
    TestID : Math.floor(thisTestObject.id2),
    Type : RowIDarray[1],
    TestTag : RowIDarray[2],
    MatrixID : currentMatrix.matrixID,
    CellID : RowIDarray[0],
    AppTestID : thisTestObject.id2,
    Amount : thisRowAmount,
    Info : thisRowInfo,
    Notes : thisRowNotes,
  }

  console.log({updateObj});

  let updateParameters = ["ID=" + currentMatrix.matrixID, 
    "Tester1ID=" + updateObj.Tester1ID ,
    "Tester2ID=" + updateObj.Tester2ID ,
    "TestID=" + updateObj.TestID ,
    "Type=" + updateObj.Type ,
    "TestTag=" + updateObj.TestTag ,
    "MatrixID=" + updateObj.MatrixID ,
    "CellID=" + updateObj.CellID ,
    "AppTestID=" + updateObj.AppTestID ,
    "Amount=" + updateObj.Amount ,
    "Info=" + updateObj.Info ,
    "Notes=" + updateObj.Notes 
  ]

  await retrieveFromSQL("updateDNAmatch",updateParameters);
}


async function loadMatrixes4Admin() {
      TheMatrixesList = await retrieveFromSQL("matrixListFor",["WTID=" + wikitree.session.user_name]);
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
                theHTML += "<button class='bkgdDarkGreen' onclick='loadExistingMatrix(" + i + ");'>Load: " + TheMatrixesList.matrixList[i].matrixShortName + "</button><br><br>";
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

function showAddEditMatchesBetweenPairSelected(num) {
  updateDNAmatches(1);
  let pairCode = document.getElementById("tester"+num+"SELECT").value;
  let testerIDs = pairCode.split("x");
  if (testerIDs[0] * 1.0 > testerIDs[1] * 1.0) {
    pairCode = testerIDs[1] + "x" + testerIDs[0];
  }
  showAddEditMatchesBetweenPair(pairCode);
}

function showAddEditMatchesBetweenPair(pairCode) {
  console.log("showAddEditMatchesBetweenPair", {pairCode});
  updateTestsCrossMatrix (); 
  let theInnerHTML = "<TR><TD colspan=4><H2>Add / Edit DNA match info between Testers</H2></TD></TR>";
  let testerIDs = pairCode.split("x");
  let yDNAisOK = true;

  let dropDownHTML1 = "<SELECT onchange='showAddEditMatchesBetweenPairSelected(1);' id=tester1SELECT>"
  let dropDownHTML2 = "<SELECT onchange='showAddEditMatchesBetweenPairSelected(2);' id=tester2SELECT>"
  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
      // let isThisTesterFemale = (currentMatrix.details.testerList[i].testerGender[0] == "F");
      let is1Checked = (currentMatrix.details.testerList[i].testerID == testerIDs[0]);
      let is2Checked = (currentMatrix.details.testerList[i].testerID == testerIDs[1]);
      if (is1Checked && currentMatrix.details.testerList[i].testerGender[0] == "F") {
        yDNAisOK = false;
      } else if (is2Checked && currentMatrix.details.testerList[i].testerGender[0] == "F") {
        yDNAisOK = false;
      }
      dropDownHTML1 += "<OPTION value="+currentMatrix.details.testerList[i].testerID + "x" + testerIDs[1] + " " + (is1Checked?" selected":"") +">" + currentMatrix.details.testerList[i].testerName + "</OPTION>";
      dropDownHTML2 += "<OPTION value="+currentMatrix.details.testerList[i].testerID + "x" + testerIDs[0] + " " + (is2Checked?" selected":"") +">" + currentMatrix.details.testerList[i].testerName + "</OPTION>";
  }
  dropDownHTML1 += "</SELECT>";
  dropDownHTML2 += "</SELECT>";

  theInnerHTML += "<TR><TD colspan=4><TABLE align=center><TR>"+"<TD align=center>" + dropDownHTML1 + "</TD>"+ "<TD align=center> &nbsp;and&nbsp; </TD>" + "<TD align=center>" +  dropDownHTML2 + "</TD>" + "</TR>" + "</TABLE>";

  let theInnerTableHTML = "<TABLE></TD></TR>";

  let theTester = 0;
  let thisTestIsYDNA = false;

  let theInnerRowsByTestType = {"auDNA" : "", "mtDNA":"", "yDNA":""};
  theInnerRowsByTestType["auDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Autosomal DNA</TH></TR>";
  theInnerRowsByTestType["mtDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Mitochondrial DNA</TH></TR>";
  theInnerRowsByTestType["yDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Y DNA</TH></TR>";

      for (var i = 0; i < appDNAtestTypes.length; i++) {
        if (!appDNAtestTypes[i] || !appDNAtestTypes[i].type) {
          continue;
        }
        let thisType =  appDNAtestTypes[i].type;
        let thisIDtag =  appDNAtestTypes[i].idTag;
        let thisTypeMini = thisType.replace("DNA","");

        theInnerRowsByTestType[thisType] += "<TR style='border-bottom:dotted blue;'><TD valign=top>" + appDNAtestTypes[i].name + "</TD>";

        // let thisMatchCellID = properCellID( currentMatrix.details.testerList[theTester].testerID + "x" + currentMatrix.details.testerList[i].testerID) ;

          let rowID = pairCode + "_" + thisType +"_" + thisIDtag ; //thisTestObject.idTag;
          let thisMatchCellID = pairCode;
          let thisTestObject = {TestBin:thisTypeMini + "Tests", idTag:thisIDtag};
          let thisRowAmount = "";
          let thisRowInfo = "";
          let thisRowNotes = "";

          if ( currentDNAtestersTestsCrossMatrix[thisMatchCellID] &&  thisTestObject.TestBin > "" && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ] && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ) {
            let thisMatchObject = currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ;
            thisRowAmount = thisMatchObject.Amount;
            thisRowInfo = thisMatchObject.Info;
            thisRowNotes = thisMatchObject.Notes;
          }
           
          theInnerRowsByTestType[thisType] += 
          "<input id=DNAmatchRowID_" + i + " type=hidden value=" + rowID + ">" + 
          "<TD><input class='lessPadding' id=DNAmatchAmount_" + i + " type=text size=10 value='" + thisRowAmount + "'></TD>"+
          "<TD><input class='lessPadding' id=DNAmatchAddlInfo_" + i + " type=text size=20 value='" + thisRowInfo + "'></TD>"+
          "<TD><textarea class='lessPadding' id=DNAmatchNotes_" + i + " rows=1 cols=80>"+thisRowNotes+"</textarea></TD></TR>";


          
        }

  theInnerTableHTML += theInnerRowsByTestType["auDNA"] + theInnerRowsByTestType["mtDNA"] + (yDNAisOK == true ? theInnerRowsByTestType["yDNA"] : "");



  // for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
  //     let isThisTesterFemale = (currentMatrix.details.testerList[i].testerGender[0] == "F");
  //     if (i == theTester) {
  //       // skip this one
  //     } else if (thisTestIsYDNA && isThisTesterFemale){
  //       // skip this one - Females cannot take YDNA tests - does not compute ... DANGER DANGER - WARNING WILL ROBINSON
  //     } else {
  //         let thisMatchCellID = properCellID( currentMatrix.details.testerList[theTester].testerID + "x" + currentMatrix.details.testerList[i].testerID) ;

  //         let rowID = thisMatchCellID ;//+ "_" + /*thisTestObject.type*/ + "au_" + thisTestObject.idTag;
  //         let thisRowAmount = "";
  //         let thisRowInfo = "";
  //         let thisRowNotes = "";

  //         // if ( currentDNAtestersTestsCrossMatrix[thisMatchCellID] &&  thisTestObject.TestBin > "" && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ] && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ) {
  //         //   let thisMatchObject = currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ;
  //         //   thisRowAmount = thisMatchObject.Amount;
  //         //   thisRowInfo = thisMatchObject.Info;
  //         //   thisRowNotes = thisMatchObject.Notes;
  //         // }
           
  //         theInnerTableHTML += "<TR><TD>" + i + "</TD>"+
  //         "<input id=DNAmatchRowID_" + i + " type=hidden value=" + rowID + ">" + 
  //         "<TD><input class='lessPadding' id=DNAmatchAmount_" + i + " type=text size=10 value='" + thisRowAmount + "'></TD>"+
  //         "<TD><input class='lessPadding' id=DNAmatchAddlInfo_" + i + " type=text size=20 value='" + thisRowInfo + "'></TD>"+
  //         "<TD><textarea class='lessPadding' id=DNAmatchNotes_" + i + " rows=1 cols=80>"+thisRowNotes+"</textarea></TD></TR>";
  //     }
  //   }
  theInnerHTML += theInnerTableHTML + "</TABLE>";

  theInnerHTML += "<TR><TD colspan=4 align=center><button onclick='updateDNAmatches(1);showListMatches(true);'>View all DNA Matches</button></TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}


function showListOfMatches( listObj ) {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Full DNA Matches Matrix";
  console.log({listObj});
  updateTestsCrossMatrix (); 

  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================

  addInfoBtn = `<button class="small" style="margin-right:4px; border-radius:30px;background-color:green;color:white;font-weight:bold; padding:1px 5px 1px 5px; ">+</button>`;
  addEditBtn =   "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />";
  // addInfoBtn = `<button class="small" onclick="showPersonPopup(` + ID + `);" style="margin-right:4px; border-radius:30px;background-color:lime;color:white;font-weight:bold; padding:1px 7px 1px 7px; ">+</button>`;
  // addEditBtn =  "<A onclick=editThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
        

  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>"+
    "<H2>" + listObj.num  + " " + listObj.singleThingName + (listObj.num == 1 ? "" : "es") + "</H2>" +
     "<P align=left><label><input onclick='showExtraMatchInfo();' type=checkbox id=showExtraMatchInfoCheckBox value=1 />show extra info</label>&nbsp;&nbsp;<label><input onclick='showExtraIcons();' type=checkbox id=showExtraIconsCheckBox value=1 "+ (listObj.extraIcons == true? "checked" : "") +" />show "+ addInfoBtn + addEditBtn+"</label></P>" ;
    

  theInnerHTML += "<TABLE border=1>";


  // SETUP the LIST of THINGS with the COLUMN HEADERS for the Testers  (column headings)
  // ========================
  theInnerHTML += "<TR><TD>Matches:</TD>";
  
  for (var j = 0; j < currentMatrix.details.testerList.length; j++) {
    theInnerHTML += "<TH colspan=2 style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";
  }
  theInnerHTML += "</TR>";

 
  // SETUP the LIST of THINGS with the individual ROWS of content - one for each Tester again
  // ========================
  for (var j = 0; j < currentMatrix.details.testerList.length; j++) {

      theInnerHTML += "<TR>" + "<TH style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";

      for (var k = 0; k < currentMatrix.details.testerList.length; k++) {
          if (j==k) {
            theInnerHTML += "<TD colspan=2 style='background-color:lightgray';>&nbsp;</TD>";
          } else {
            let theSummary = summarizeDNAmatchesBetween(j,k);
              let minTesterID = Math.min(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
              let maxTesterID = Math.max(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
            if (theSummary.length > 0) {
              theSummary += "</TD><TD align=right valign=top style='border-left:none;'>" + addSpecialButton( "info", "showMatchesPopup",  minTesterID + "x" + maxTesterID )  + (listObj.extraIcons == true? addSpecialButton( "edit", "showAddEditMatchesBetweenPair",  minTesterID + "x" + maxTesterID ) : "") ;
              theInnerHTML +=  "<TD style='padding:5px; border-right:none;'>" + theSummary + "</TD>";
            } else {
              theInnerHTML += "<TD colspan=2 align=center>&nbsp;"+ (listObj.extraIcons == true? addSpecialButton( "add", "showAddEditMatchesBetweenPair",  minTesterID + "x" + maxTesterID ) : "") +"</TD>";
            }
          }
      }

      theInnerHTML += "</TR>";

  }

  theInnerHTML += "</TABLE>";



  if (listObj.addFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.addFn + " class=small>Add " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.subFn > "") {
    theInnerHTML += "<P align=center><button  class='small bkgdDarkRed' onclick=" + listObj.subFn + " class=small>Remove " + listObj.singleThingName + "</button></P>";
  }

  theInnerHTML += "</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function summarizeDNAmatchesBetween(j, k) {
  let theSummary = "";
  let cellID = properCellID( currentMatrix.details.testerList[j].testerID + "x" + currentMatrix.details.testerList[k].testerID );

  for (var z = 0; z < currentMatrix.details.DNAmatchList.length; z++) {
    let thisMatch = currentMatrix.details.DNAmatchList[z];
    if (thisMatch.dmCellID == cellID) {
      theSummary += thisMatch.dmType + ": " + thisMatch.dmAmount + "<SPAN class=DNAmatchExtraInfo style='display:none;'>, "  + thisMatch.dmInfo + "<BR/><I>" + thisMatch.dmNotes + "</I></SPAN>" + "<BR/>";
    }

  }
  return theSummary;
  // return currentMatrix.details.testerList[j].testerName + " vs " + currentMatrix.details.testerList[k].testerName;
}

function showExtraMatchInfo() {
  let doShow = false;
  let showCheckBox =  document.getElementById("showExtraMatchInfoCheckBox");
  if (showCheckBox && showCheckBox.checked == true) {
    doShow = true;
  }

  $(".DNAmatchExtraInfo").map(function() { this.style.display = (doShow == false ? "none" : "revert") ; });

}

function trashThingFromList( type, popupID) {
  console.log("trashThingFromList", {type}, {popupID});

  if (type == "tester") {
    let testerNum = currentMatrix.testerCrossReference[popupID].i;
    removeDNAtester(testerNum);
  } else if (type == "ancestor") {
    let ancestorNum = currentMatrix.ancestorCrossReference[popupID].i;
    removeAncestor(ancestorNum);
  } else if (type == "admin") {
    let adminNum =  popupID;
    removeAdminUser(adminNum);
  }
}

function showListOfThings( listObj ) {
  console.log({listObj});

  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================
  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>"+
    "<H2>" + listObj.num  + " " + listObj.singleThingName + (listObj.num == 1 ? "" : "s") + "</H2>" +
    (listObj.extFields.length > 0 ? "<P align=left><label><input onclick='showHideExtendedListFields();' type=checkbox id=showExtendedFieldsCheckBox value=1 />show extra fields</label></P>" : "");

  theInnerHTML += "<TABLE border=1>";


  // SETUP the LIST of THINGS with the FIELD NAMES (column headings)
  // ========================
  theInnerHTML += "<TR>";
  let startOfUniqueFieldName = listObj.regFields[0].length - 2;
  let starterOfFieldNames = listObj.regFields[0].substring(0,startOfUniqueFieldName);
  for (var j = 0; j < listObj.regFields.length; j++) {
    let colSpan = "";
    if (listObj.regFields[j] == starterOfFieldNames + "Name") {
      colSpan = " colspan=2 ";
    }
    theInnerHTML += "<TH " + colSpan + " style='padding:5px;' >" + listObj.regFields[j].replace("|BD","").replace("|B","").substring(startOfUniqueFieldName)  + "</TH>";
  }

  if (starterOfFieldNames == "tester"){
    // ADD 3 columns for Tests Taken
    theInnerHTML += "<TH colspan=3 style='padding:5px;'>" + "Tests Taken<BR/>" + " auDNA &nbsp;&nbsp; mtDNA &nbsp;&nbsp; Y DNA"  + "</TH>";
  }

  for (var j = 0; j < listObj.extFields.length; j++) {
    theInnerHTML += "<TH style='padding:5px; display:none;'  class=extField>" + listObj.extFields[j].substring(startOfUniqueFieldName)  + "</TH>";
  }

  theInnerHTML += "</TR>";

  // SETUP the LIST of THINGS with the individual row content
  // ========================
  for (var i = 0; i < currentMatrix.details[listObj.dbTable].length; i++) {
    theInnerHTML += "<TR>";

    for (var j = 0; j < listObj.regFields.length; j++) {
      let cellContents = currentMatrix.details[listObj.dbTable][i] [ listObj.regFields[j] ] ;

      // TREAT the |B Birth fields in a special way
      if (listObj.regFields[j].indexOf("|B") > -1) {
        let workingField = listObj.regFields[j].substring(0, listObj.regFields[j].indexOf("|B") );
        console.log({workingField});
        let theBio = currentMatrix.details[listObj.dbTable][i] [ workingField ].split("|") ;
        console.log({theBio});

        cellContents = "";
        for (var k = 0; k < theBio.length; k++) {
          let thisBioInfo = theBio[k];
          if (thisBioInfo.indexOf('BirthDate:') > -1 && thisBioInfo.length > 10) {
            cellContents += thisBioInfo.substring(10);
          } else if (thisBioInfo.indexOf('BirthDateDecade:') > -1 && thisBioInfo.length > 16) {
            cellContents += thisBioInfo.substring(16);
          }  
          if (thisBioInfo.indexOf('BirthLocation:') > -1 && thisBioInfo.length > 14) {
            if (cellContents > "") {cellContents +=", ";}
            cellContents += thisBioInfo.substring(14);
          } 
        }

        if (cellContents > "") {
          cellContents = "b. " + cellContents;
        }

        if (listObj.regFields[j].indexOf("|BD") > -1) {
          let cellContents2 = "";
          for (var k = 0; k < theBio.length; k++) {
            let thisBioInfo = theBio[k];
            if (thisBioInfo.indexOf('DeathDate:') > -1 && thisBioInfo.length > 10) {
              cellContents2 += thisBioInfo.substring(10);
            } else if (thisBioInfo.indexOf('DeathDateDecade:') > -1 && thisBioInfo.length > 16) {
              cellContents2 += thisBioInfo.substring(16);
            }  
            if (thisBioInfo.indexOf('DeathLocation:') > -1 && thisBioInfo.length > 14) {
              if (cellContents2 > "") {cellContents2 +=", ";}
              cellContents2 += thisBioInfo.substring(14);
            } 
          }

          if (cellContents2 > "") {
            cellContents += "<BR/>d. " + cellContents2;
          }

        }


      } else if (j==1 && listObj.regFields[j] == starterOfFieldNames + "Name" && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] > "" && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] != "none") {
        cellContents = "<A target=_blank href=\"https://wikitree.com/wiki/" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] + "\">" + cellContents + "</A>" ;
      }

      let theTDstyle = "padding:5px;";
      let addInfoBtn = "" ;
      let addEditBtn = "" ;
      let trashBtn = "";

      if (listObj.regFields[j] == starterOfFieldNames + "Name" ) {
        let thePopupID = currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTNum" ];
        if (currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] == "none") {
          thePopupID = currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "ID" ];
        }
        theTDstyle += " border-right:none;";
        addInfoBtn = "</TD><TD style='border-left:none;'>" + 
      `<button class="small" onclick="showPersonPopup(` + thePopupID + `);" style="margin-right:4px; border-radius:30px;background-color:blue;color:white; text-transform:lowercase; font-style:italic; font-weight:bold; padding:1px 7px 1px 7px; ">i</button>`
        ;
        addEditBtn =  "<A onclick=editThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
        trashBtn =  "<A onclick=trashThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/bin.png height=18px />" +"</A>";

      }

      theInnerHTML += "<TD style='"+theTDstyle+"' >" + cellContents + addInfoBtn + addEditBtn + trashBtn + "</TD>";
    }

    if (starterOfFieldNames == "tester") {
        // ADD the 3 columns with checkmarks for TESTERS, based on the types of tests they've taken
        let auYES = false;
        let mtYES = false;
        let yYES = false;
        let thisTestersTesterTests = "|" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "Tests" ]  + "|";
    
        mtYES = (thisTestersTesterTests.indexOf("|4|") > -1) || (thisTestersTesterTests.indexOf("|7|") > -1) || (thisTestersTesterTests.indexOf("|10|") > -1);
        yYES = (thisTestersTesterTests.indexOf("|3|") > -1) || (thisTestersTesterTests.indexOf("|8|") > -1) || (thisTestersTesterTests.indexOf("|11|") > -1);
        auYES = (thisTestersTesterTests.indexOf("|1|") > -1) || (thisTestersTesterTests.indexOf("|2|") > -1) || (thisTestersTesterTests.indexOf("|6|") > -1) || (thisTestersTesterTests.indexOf("|9|") > -1) || (thisTestersTesterTests.indexOf("|12|") > -1) || (thisTestersTesterTests.indexOf("|13|") > -1);
    
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (auYES ? "&check;" : "&nbsp;") + "</TD>";
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (mtYES ? "&check;" : "&nbsp;") + "</TD>";
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (yYES ? "&check;" : "&nbsp;") + "</TD>";
    }

    for (var j = 0; j < listObj.extFields.length; j++) {
      let cellContents = currentMatrix.details[listObj.dbTable][i] [ listObj.extFields[j] ];

      if (listObj.extFields[j] == starterOfFieldNames + "GEDmatch"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "GEDmatch" ] > "") {
        cellContents = "<A target=_blank href=\"https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "GEDmatch" ] + "\">" + cellContents + "</A>" ;
      } else if (listObj.extFields[j] == starterOfFieldNames + "MitoYmtKit"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYmtKit" ] > "") {
        cellContents = "<A target=_blank href=\"https://www.mitoydna.org/public/mtKit?MtyID=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYmtKit" ] + "\">" + cellContents + "</A>" ;
      } else if (listObj.extFields[j] == starterOfFieldNames + "MitoYyKit"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYyKit" ] > "") {
        cellContents = "<A target=_blank href=\"https://www.mitoydna.org/public/yKit?MtyID=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYyKit" ] + "\">" + cellContents + "</A>" ;
      }
       
      // (DNAtestsArrayObject.mtDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + "</A>": "") + 
      // (DNAtestsArrayObject.mtDNATesters[obj].haplom > "" ? ", mt haplo: <B>" + DNAtestsArrayObject.mtDNATesters[obj].haplom + "</B>" : "") + 
      // (DNAtestsArrayObject.mtDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + "</A>" : "") + 
     

      theInnerHTML += "<TD  style='padding:5px; display:none;'  class=extField>" + cellContents + "</TD>";
    }
    theInnerHTML += "</TR>";
  }
  theInnerHTML += "</TABLE>";

  if (listObj.addFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.addFn + " class=small>Add " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.changeFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.changeFn + " class=small>Change " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.subFn > "") {
    theInnerHTML += "<P align=center><button  class='small bkgdDarkRed' onclick=" + listObj.subFn + " class=small>Remove " + listObj.singleThingName + "</button></P>";
  }

  theInnerHTML += "</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function editThingFromList(thingType, thingID) {
  console.log("About to EDIT a ",thingType,"with ID:",thingID);
  if (thingType == "tester") {
    editTester(thingID);
  } else if (thingType == "ancestor") {
    editAncestor(thingID);
  } else if (thingType == "admin") {
    editAdmin(thingID);
  }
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
    

  // theInnerHTML += "<TABLE border=1>";


  // // SETUP the LIST of THINGS with the COLUMN HEADERS for the Testers  (column headings)
  // // ========================
  // theInnerHTML += "<TR><TD>Matches:</TD>";
  
  // for (var j = 0; j < currentMatrix.details.testerList.length; j++) {
  //   theInnerHTML += "<TH colspan=2 style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";
  // }
  // theInnerHTML += "</TR>";

 
  // // SETUP the LIST of THINGS with the individual ROWS of content - one for each Tester again
  // // ========================
  // for (var j = 0; j < currentMatrix.details.testerList.length; j++) {

  //     theInnerHTML += "<TR>" + "<TH style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";

  //     for (var k = 0; k < currentMatrix.details.testerList.length; k++) {
  //         if (j==k) {
  //           theInnerHTML += "<TD colspan=2>&nbsp;</TD>";
  //         } else {
  //           let theSummary = summarizeDNAmatchesBetween(j,k);
  //           if (theSummary.length > 0) {
  //             let minTesterID = Math.min(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
  //             let maxTesterID = Math.max(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
  //             theSummary += "</TD><TD align=right valign=top style='border-left:none;'>" + addSpecialButton( "info", "showMatchesPopup",  minTesterID + "x" + maxTesterID )  ;
  //             theInnerHTML +=  "<TD style='padding:5px; border-right:none;'>" + theSummary + "</TD>";
  //           } else {
  //             theInnerHTML += "<TD colspan=2>&nbsp;</TD>";
  //           }
  //         }
  //     }

  //     theInnerHTML += "</TR>";

  // }

  // theInnerHTML += "</TABLE>";



  // if (listObj.addFn > "") {
  //   theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.addFn + " class=small>Add " + listObj.singleThingName + "</button></P>";
  // }
  // if (listObj.subFn > "") {
  //   theInnerHTML += "<P align=center><button  class='small bkgdDarkRed' onclick=" + listObj.subFn + " class=small>Remove " + listObj.singleThingName + "</button></P>";
  // }

  // theInnerHTML += "</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

async function updateTester( testerNum ) {
  console.log("Ready to UPDATE TESTER ", testerNum);
  // $name = $_GET['name'];
  // $LNAB = $_GET['LNAB'];
  // $bio = $_GET['bio'];
  // $living = $_GET['living'];
  
  // $GEDmatch = $_GET['GEDmatch'];
  // $mtKit = $_GET['mtKit'];
  // $yKit = $_GET['yKit'];
  // $haploY = $_GET['haploY'];
  // $haploMT = $_GET['haploMT'];
  // $testerTests = $_GET['testerTests'];
  // $mID - matrix ID 
  // $tID = testerID 

  let fullName = document.getElementById("NotWTreeFullName").value;
  let LNAB = document.getElementById("NotWTreeLastName").value;

  let theBio = "BirthDate:" + document.getElementById("NotWTreeBirthDate").value + "|" + "BirthLocation:" + document.getElementById("NotWTreeBirthLocation").value;

  let testerTests = "" ;

    for (var i = 1; i < allDNAtestTypes.length; i++) {
      if (allDNAtestTypes[i] && allDNAtestTypes[i].type > ""){

        let theDNAtype = allDNAtestTypes[i].type.replace("DNA","");
        if (document.getElementById("OtherTYPE" + theDNAtype + i).checked == true) {
          if (testerTests == "") {
            testerTests += "|";
          }
          
          testerTests +=document.getElementById("OtherTYPE" + theDNAtype + i).value + "|";
        }            
       
      }
    }
       
  await retrieveFromSQL("updateTester", ["mID=" + currentMatrix.matrixID, "tID=" + testerNum, "name=" + fullName ,
    "LNAB=" + LNAB,  "living=" + (document.getElementById("IsOtherLiving").checked == true), "GEDmatch=" + document.getElementById("NotWTreeGEDmatchID").value , "mtKit=" + document.getElementById("NotWTreemitoYDNA_mtDNAkit").value , "yKit=" + document.getElementById("NotWTreemitoYDNA_yDNAkit").value,
    "haploY=" + document.getElementById("NotWTreemitoHaploY").value, "haploMT=" + document.getElementById("NotWTreemitoHaploMT").value, "bio=" + theBio, "testerTests=" + testerTests]);


}

function editTester( testerNum ) {

    console.log("GOing to  EDIT TESTER", {testerNum});
    let doneToggle = toggleMode("toggleMode1");
    toggleNewTesterRows(false);

    document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Update DNA Tester";
    document.getElementById("AddDNATesterTableTopH2").innerText = "Update Information for DNA Tester";
    document.getElementById("addDNAtesterButton").innerText = "Update DNA Tester";
    document.getElementById("addDNAtesterButton").setAttribute("onclick",  "updateTester(" + testerNum + ");");
    document.getElementById("AddTestsUpdateInfoTR").style.display = "revert";

    let theTester = currentMatrix.details.testerList[currentMatrix.testerCrossReference[testerNum].i];
    let theTesterTests = theTester.testerTests.split("|");
    let testerIndex = currentMatrix.testerCrossReference[testerNum].i;

    if (theTester.testerWTID == "none") {
      // NOT on WikiTree

        document.getElementById("NotWTreeFullName").value = theTester.testerName;
        document.getElementById("NotWTreeLastName").value =   theTester.testerLNAB;

        let theBio = theTester.testerBio.split("|");
        let theBioObject = {};
        for (var i = 0; i < theBio.length; i++) {
          let thisInfo = theBio[i].split(":");
          theBioObject[thisInfo[0]] = thisInfo[1];
        }

        if (theBioObject["BirthDate"]) {
            document.getElementById("NotWTreeBirthDate").value =   theBioObject["BirthDate"];
        } else if (theBioObject["BirthDateDecade"]) {
            document.getElementById("NotWTreeBirthDate").value =   theBioObject["BirthDateDecade"];
        }
        if (theBioObject["BirthLocation"]) {document.getElementById("NotWTreeBirthLocation").value =   theBioObject["BirthLocation"];}

        if (theTester.testerGender[0] == "M") {
          document.getElementById("OtherGenderFemaleLabel").style.display = "none";
          document.getElementById("OtherGenderMale").checked = true;;
        } else if (theTester.testerGender[0] == "F") {
          document.getElementById("OtherGenderMaleLabel").style.display = "none";
          document.getElementById("OtherGenderFemale").checked = true;;
        }
        
        if (theTester.testerIsLiving == 1) {
          document.getElementById("IsOtherDeadLabel").style.display = "none";
          document.getElementById("IsOtherLiving").checked = true;;
        } else if (theTester.testerIsLiving == 0) {
          document.getElementById("IsOtherLivingLabel").style.display = "none";
          document.getElementById("IsOtherDead").checked = true;;
        }

        document.getElementById("AddTestsUpdateInfoTR").innerHTML = "<TD colspan=2>"+
          "<HR><DIV align=center><B>ADD / UPDATE LINKS to ANCESTORS on WIKITREE to CONNECT to Other testers and Shared Ancestors</B><BR><BR>" + 
          "Click on buttons below to attach the closest Ancestor on WikiTree in each branch, where possible.<BR/>" +
            `<TABLE align=center border=1>
            <TR>          
              <TD align=center id=GGFFMMcell16> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 16 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell17> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 17 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell18> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 18 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell19> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 19 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell20> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 20 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell21> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 21 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell22> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 22 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell23> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 23 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell24> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 24 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell25> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 25 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell26> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 26 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell27> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 27 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell28> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 28 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell29> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 29 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell30> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 30 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell31> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 31 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
            </TR>
            <TR>
          
              <TD colspan=2 align=center id=GGFFMMcell8> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 8 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell9> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 9 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell10> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 10 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell11> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 11 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell12> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 12 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell13> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 13 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell14> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 14 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell15> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 15 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
            </TR>
            <TR>
          
              <TD colspan=4 align=center id=GGFFMMcell4> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 4 + `);" class='small smallMarginPadding bkgdDarkBlue'>Grandfather</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell5> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 5 + `);" class='small smallMarginPadding bkgdDarkRed'>Grandmother</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell6> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 6 + `);" class='small smallMarginPadding bkgdDarkBlue'>Grandfather</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell7> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 7 + `);" class='small smallMarginPadding bkgdDarkRed'>Grandmother</button></TD>
            </TR>
            <TR>
          
              <TD colspan=8 align=center id=GGFFMMcell2> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 2 + `);" class='small smallMarginPadding bkgdDarkBlue'>Father</button></TD>
              <TD colspan=8 align=center id=GGFFMMcell3> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 3 + `);" class='small smallMarginPadding bkgdDarkRed'>Mother</button></TD>
          </TR>

          <TR>
          <TD colspan=16 align=center>Non-WikiTree DNA Tester<BR><BR><B>` + theTester.testerName + `</B></TD>
          </TR>
          </TABLE><BR><DIV id=enterWikITreeIDforAncestorDIV></DIV>`;
          // "<BR><IMG width=95% src='../pix/ggDNAmatrix/FanChartBlank5gensWithAhnNums.png' /></TD>";

          if (testerAhnentafels[testerIndex] && testerAhnentafels[testerIndex].length > 2) {
            for (var i = 2; i < 32; i++) {
              if (testerAhnentafels[testerIndex][i] > ""){
                let ancPeep = thePeopleList[ testerAhnentafels[testerIndex][i] ];
                let ancName = ancPeep.RealName + " " + ancPeep.LastNameAtBirth;
                document.getElementById("GGFFMMcell" + i).innerHTML = ancName;
              }
            }
          }


    } else {
      let thePerson = thePeopleList[testerNum];

      console.log({thePerson});
      console.log({theTesterTests});

      console.log({thePerson});
      document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
      // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
      document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
      document.getElementById("NotWTreeLastName").value =   thePerson.LastNameAtBirth;
      if (thePerson.BirthDate) {
          document.getElementById("NotWTreeBirthDate").value =   thePerson.BirthDate;
      } else if (thePerson.BirthDateDecade) {
          document.getElementById("NotWTreeBirthDate").value =   thePerson.BirthDateDecade;
      }
      if (thePerson.BirthLocation) {document.getElementById("NotWTreeBirthLocation").value =   thePerson.BirthLocation;}

      if (thePerson.Gender == "Male") {
        document.getElementById("OtherGenderFemaleLabel").style.display = "none";
        document.getElementById("OtherGenderMale").checked = true;;
      } else if (thePerson.Gender == "Female") {
        document.getElementById("OtherGenderMaleLabel").style.display = "none";
        document.getElementById("OtherGenderFemale").checked = true;;
      }
      
      if (thePerson.IsLiving == 1) {
        document.getElementById("IsOtherDeadLabel").style.display = "none";
        document.getElementById("IsOtherLiving").checked = true;;
      } else if (thePerson.IsLiving == 0) {
        document.getElementById("IsOtherLivingLabel").style.display = "none";
        document.getElementById("IsOtherDead").checked = true;;
      }

    }

    let dnaTypes = ["au","mt","y"];
    for (var i = 0; i < theTesterTests.length; i++) {
      for (var t = 0; t < dnaTypes.length; t++) {
        let checkBox =document.getElementById("OtherTYPE" + dnaTypes[t] + theTesterTests[i]);
        if (checkBox) {
          checkBox.checked = true;
        }
      }
    }
      
    document.getElementById("NotWTreeGEDmatchID").value = theTester.testerGEDmatch;
    document.getElementById("NotWTreemitoYDNA_mtDNAkit").value = theTester.testerMitoYmtKit;
    document.getElementById("NotWTreemitoYDNA_yDNAkit").value = theTester.testerMitoYyKit;
    document.getElementById("NotWTreemitoHaploMT").value = theTester.testerHaploMT;
    document.getElementById("NotWTreemitoHaploY").value = theTester.testerHaploY;
    
    if (theTester.testerGender[0] == "F") {
        document.getElementById("NotWTreemitoYDNA_yDNAkitTR").style.display = "none";
        document.getElementById("NotWTreemitoYDNA_HaploY_TR").style.display = "none";
    }
        

    return;


    let thePerson = thePeopleList[WTID];
    console.log({thePerson});

    console.log({thePerson});
    document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
    // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
    document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
    document.getElementById("addTesterLNAB").innerHTML = thePerson.LastNameAtBirth;
    if (thePerson.Gender == "Male") {
      document.getElementById("OtherGenderFemaleLabel").style.display = "none";
      document.getElementById("OtherGenderMale").checked = true;;
    } else if (thePerson.Gender == "Female") {
      document.getElementById("OtherGenderMaleLabel").style.display = "none";
      document.getElementById("OtherGenderFemale").checked = true;;
    }

    if (thePerson.IsLiving == 1) {
      document.getElementById("IsOtherDeadLabel").style.display = "none";
      document.getElementById("IsOtherLiving").checked = true;;
    } else if (thePerson.IsLiving == 0) {
      document.getElementById("IsOtherLivingLabel").style.display = "none";
      document.getElementById("IsOtherDead").checked = true;;
    }

    if (thePerson.BirthDate) {  
      // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDate;
      document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDate;
    } else {
      // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDateDecade;
      document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDateDecade;
    }

    // document.getElementById("addTesterBirthLocation").innerHTML = thePerson.BirthLocation;
    document.getElementById("NotWTreeBirthLocation").value = thePerson.BirthLocation;

    $(".NOTonPopUpWTreer").map(function() { this.style.display =  "none" ; });
}

function findNonWTancestorWithAhnNum(testerNum, ahnNum) {
  console.log("Need to now findNonWTancestorWithAhnNum for ", testerNum, "ahnN #", ahnNum);

  // light up the cell in question
  for (var i = 2; i < 32; i++) {
    document.getElementById("GGFFMMcell" + i).style.backgroundColor = "white";
  }
  document.getElementById("GGFFMMcell" + ahnNum).style.backgroundColor = "yellow";

  let thisAhnNum = ahnNum;
  let theTester = currentMatrix.details.testerList[currentMatrix.testerCrossReference[testerNum].i];
  let lookingFor = "";
  let descendancyDetails = "";
  let DIVhtml = "<B>ENTER the WIKITREE ID </B><I>(e.g. Clarke=11007)</I> <B> for the<BR>" + grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName + "</B><BR/><BR/>";
  DIVhtml += "<input type=text id=newAncestorWikiTreeID4NonWikiTreer><BR/>specifically, ";

  while (thisAhnNum > 1) {
    console.log( grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName) ;
    if (lookingFor > "") {
      descendancyDetails += "&darr;<BR/>";
    }
    descendancyDetails += grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName + "<BR/>";
    lookingFor = (thisAhnNum % 2 == 0 ? "father":"mother") + (lookingFor>""?"'s ":"") + lookingFor;

    thisAhnNum = Math.floor(thisAhnNum/2);
    if (thisAhnNum > 1) {document.getElementById("GGFFMMcell" + thisAhnNum).style.backgroundColor = "lightyellow";}


  }
  console.log(theTester.testerName);
  console.log("We are looking for: ", theTester.testerName + "'s " + lookingFor);

  DIVhtml +="we are looking for: <B>" + theTester.testerName + "</B>'" + (theTester.testerName.substr(-1) == "s" ?"":"s")+ " " + lookingFor;
  DIVhtml += "<BR/><BR/><BR/>" + descendancyDetails + "<BR/><BR/>";
  DIVhtml += "<button onclick=connectAncestorToNonWikiTreer("+testerNum + "," +ahnNum+");>Connect WikiTree Ancestor to " + theTester.testerName + "</button>" + "<BR/><BR/>";

  document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid orange 5px; border-radius:30px;";
  document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = DIVhtml;
}


async function connectAncestorToNonWikiTreer(testerNum,ahnNum) {
  let testerIndex = currentMatrix.testerCrossReference[testerNum].i;

  document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid lime 5px; border-radius:30px;";
  // document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = DIVhtml;
  // light up the cell in question
  for (var i = 2; i < 32; i++) {
    document.getElementById("GGFFMMcell" + i).style.backgroundColor = "white";
  }

  let theWTID = document.getElementById("newAncestorWikiTreeID4NonWikiTreer").value;
  console.log({theWTID});

  let theAncestors = await loadInfoFromWikiTree( 'getPeople', theWTID,  'ancestors4NonWT');
  console.log({theAncestors});
  let theAncestorWTNum = theAncestors[0].resultByKey[theWTID].Id;
  console.log({theAncestorWTNum});

  if (theAncestorWTNum == null) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!

    document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = "ERROR: Could not find WikiTree profile :  " + theWTID + "<BR><BR>Please try again.";

    return;
  }

  for ( peep in theAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theAncestorWTNum])

  if (!testerAhnentafels[testerIndex]) {
    testerAhnentafels[testerIndex] = ["T" + testerNum, "T" + testerNum];
  }
  addToTesterAhnentafelArray(testerIndex,theAncestorWTNum,ahnNum,theAncestorWTNum,[]);

  console.log({testerIndex});
  console.log("currentMatrix.details.testerList[testerIndex]",currentMatrix.details.testerList[testerIndex]);

  currentMatrix.details.testerList[testerIndex]["pedigreeReady"] = "ready";

  document.getElementById("GGFFMMcell" + ahnNum).innerHTML = "<A target=_blank href=https://www.wikitree.com/wiki/" + thePeopleList[theAncestorWTNum]["Name"] + ">" + thePeopleList[theAncestorWTNum]["RealName"] + " " + theWTID + "</A>";

  let thisAhnNum = Math.floor(ahnNum/2);
  let prevAhnNum = ahnNum;
  let prevWTNum = theAncestorWTNum;

  
  while (thisAhnNum > 1) {
      if (document.getElementById("GGFFMMcell" + thisAhnNum)) {
        document.getElementById("GGFFMMcell" + thisAhnNum).innerHTML = "Private";
      }

      currentNegativeNumberCounter++;
      let indexNum = "N" + currentNegativeNumberCounter;
      let privateAnc = {"Id":indexNum};
      privateAnc["RealName"] = "Private";
      privateAnc["LastNameAtBirth"] = "Person";
      privateAnc["Mother"] = 0;
      privateAnc["Father"] = 0;

      if (prevAhnNum % 2 == 0) {
          privateAnc["Father"] = prevWTNum;
      } else {
          privateAnc["Mother"] = prevWTNum;
      }

      console.log({privateAnc},{thisAhnNum});

      thePeopleList[indexNum] = privateAnc;

      testerAhnentafels[testerIndex][thisAhnNum] = indexNum;

      prevAhnNum = thisAhnNum;
      prevWTNum = indexNum;          

      thisAhnNum = Math.floor(thisAhnNum/2);
  }

  let thisTester = thePeopleList["T" + testerNum];
  if (prevAhnNum % 2 == 0) {
      thisTester["Father"] = prevWTNum;
  } else {
      thisTester["Mother"] = prevWTNum;
  }

    document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid black 5px; border-radius:5px; background-color:darkgreen; color:white;";
    document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = "Successfully added " + theWTID ;

  await retrieveFromSQL("addTesterMatch", ["mID=" + currentMatrix.matrixID, "tID=" + testerNum,  "WTNum=" + theAncestorWTNum, "WTID=" + theWTID ,"ahnNum=" + ahnNum, "notes=added" ]);

  for (var i = ahnNum + 1; i < 32; i++) {
    if (testerAhnentafels[testerIndex][i] && testerAhnentafels[testerIndex][i] > 0){
        document.getElementById("GGFFMMcell" + i).innerHTML =  thePeopleList[ testerAhnentafels[testerIndex][i] ]["Name"] ;
      }
  }
}

async function connectTesterMatchOnLoadingMatrix(testerNum,ahnNum, theWTID ) {
  // BASED ON LOGIC from function connectAncestorToNonWikiTreer(testerNum,ahnNum)
  console.log("connectTesterMatchOnLoadingMatrix(",testerNum,ahnNum, theWTID,")");

  let testerIndex = currentMatrix.testerCrossReference[testerNum].i;
  console.log({theWTID});

  let theAncestors = await loadInfoFromWikiTree( 'getPeople', theWTID,  'ancestors4NonWT');
  console.log({theAncestors});
  let theAncestorWTNum = theAncestors[0].resultByKey[theWTID].Id;
  console.log({theAncestorWTNum});

  if (theAncestorWTNum == null) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!
    console.log("WARNING : connectTesterMatchOnLoadingMatrix(testerNum,ahnNum, theWTID )   - DID NOT WORK !!!",theAncestors[0].resultByKey[theWTID]);
    return;
  }

  for ( peep in theAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theAncestorWTNum])

  if (!testerAhnentafels[testerIndex]) {
    testerAhnentafels[testerIndex] = ["T" + testerNum, "T" + testerNum];
  }

  addToTesterAhnentafelArray(testerIndex,theAncestorWTNum,ahnNum,theAncestorWTNum,[]);

  console.log({testerIndex});
  console.log("currentMatrix.details.testerList[testerIndex]",currentMatrix.details.testerList[testerIndex]);

  currentMatrix.details.testerList[testerIndex]["pedigreeReady"] = "ready";

  
  let thisAhnNum = Math.floor(ahnNum/2);
  let prevAhnNum = ahnNum;
  let prevWTNum = theAncestorWTNum;

  
  while (thisAhnNum > 1) {
      if (document.getElementById("GGFFMMcell" + thisAhnNum)) {
        document.getElementById("GGFFMMcell" + thisAhnNum).innerHTML = "Private";
      }

      currentNegativeNumberCounter++;
      let indexNum = "N" + currentNegativeNumberCounter;
      let privateAnc = {"Id":indexNum};
      privateAnc["RealName"] = "Private";
      privateAnc["LastNameAtBirth"] = "Person";
      privateAnc["Mother"] = 0;
      privateAnc["Father"] = 0;

      if (prevAhnNum % 2 == 0) {
          privateAnc["Father"] = prevWTNum;
      } else {
          privateAnc["Mother"] = prevWTNum;
      }

      console.log({privateAnc},{thisAhnNum});

      thePeopleList[indexNum] = privateAnc;

      testerAhnentafels[testerIndex][thisAhnNum] = indexNum;

      prevAhnNum = thisAhnNum;
      prevWTNum = indexNum;          

      thisAhnNum = Math.floor(thisAhnNum/2);
  }

  let thisTester = thePeopleList["T" + testerNum];
  if (prevAhnNum % 2 == 0) {
      thisTester["Father"] = prevWTNum;
  } else {
      thisTester["Mother"] = prevWTNum;
  }
}


function showListTesters() {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "DNA Testers";
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = matrixStatus.numTesters;
  listObj.singleThingName = "DNA Tester";
  listObj.regFields = ["testerID","testerName","testerBio|B"];
  listObj.extFields = ["testerGender","testerGEDmatch","testerMitoYmtKit","testerMitoYyKit","testerHaploMT","testerHaploY"];
  listObj.addFn = "toggleMode('toggleMode1');";
  listObj.subFn = "toggleMode('toggleMode2');";
  listObj.dbTable = "testerList";

  showListOfThings( listObj ) ;
}
  
function showListAncestors() {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Shared Ancestors";
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = matrixStatus.numAncestors;
  listObj.singleThingName = "Shared Ancestor";
  listObj.regFields = ["ancestorID","ancestorName","ancestorBio|BD", "ancestorGender"];
  listObj.extFields = [];
  listObj.addFn = "toggleMode('toggleMode5');";
  listObj.subFn = "toggleMode('toggleMode6');";
  listObj.dbTable = "ancestorList";

  showListOfThings( listObj ) ;
}

function showListUsers(role) {
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = currentMatrix.details["num" + role + "s"];
  listObj.singleThingName = role[0].toUpperCase() + role.substring(1);

  if (role == "access") {
    listObj.num = currentMatrix.details.numadmins + currentMatrix.details.numowners + currentMatrix.details.numcontributors + currentMatrix.details.numviewers;
    listObj.singleThingName = "WikiTree Members with Access";
  }

  listObj.regFields = ["adminID","adminName","adminRole", "adminSettings",  "adminLastLogin"];
  listObj.extFields = [];
  listObj.addFn = "addAdmin('"+ role +"');";
  if (role == "owner") {
    listObj.addFn = "";
    listObj.changeFn = "changeOwner();";
  }
  listObj.subFn = "";
  listObj.dbTable =  role + "List";

  showListOfThings( listObj ) ;
}
  
function showListMatches(showExtraIcons = true) {
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:"",extraIcons:showExtraIcons};

  listObj.num = matrixStatus.numDNAmatches;
  listObj.singleThingName = "DNA Match";
  listObj.regFields = ["dmID","dmTester1ID|T","dmTester1ID|T", "dmType", "dmAmount"];
  listObj.extFields = ["dmNotes"];
  listObj.addFn = "toggleMode('toggleMode9');";
  listObj.subFn = "";
  listObj.dbTable = "DNAmatches";

  showListOfMatches( listObj ) ;
}
  
function sayHiThere (msg) {
  console.log(msg);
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


function addSpecialButton(btnType = "info", btnFn = "sayHiThere", btnParameters = "") {
  
  let onClickCode = "onclick='" + btnFn +"(" + btnParameters + ");' ";
    onClickCode = `onclick=` + btnFn +`('` + btnParameters + `'); `;
  if (btnType == "info") {
      return  `<button class="small" ` + onClickCode + ` style="border-radius:30px;background-color:blue;color:white; text-transform:lowercase; font-style:italic; font-weight:bold; padding:1px 7px 1px 7px; margin-right:2px; ">i</button>` 
  } else if (btnType == "add") {
       return `<button class="small" ` + onClickCode + ` style="border-radius:30px;background-color:darkgreen;color:white; font-weight:bold; padding:2px 6px 1px 6px; ">+</button>`

  } else if (btnType == "swap") {
       return `<button class="small"  ` + onClickCode + ` style="border-radius:30px;background-color:orange;color:blue; font-weight:bold; font-size:larger; padding:0px 6px 2px 6px; ">&harr;</button>`
  } else if (btnType == "edit") {
       return `<A ` + onClickCode + `><IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px /></A>`;
  }
}


function toggleMode( thisMode ) {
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
                "</B> <BR><BR><button  class='small bkgdDarkGreen' onclick=updateMatrixSettings(); class=small>Edit Settings</button>"  + 
              "</LI>" + 
            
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
        "<TR id=TesterTypeRadioBtnTR><TH colspan=2 align=center><label><input onclick='toggleNewTesterRows(true);' type=radio name=TesterType id=IsWikiTreeMember value=W checked>WIKITREE MEMBER</label><label id=addTesterTopLabel2> <input onclick='toggleNewTesterRows(false);' type=radio name=TesterType id=IsNonMember value=O>Not on WIKITREE</label></TH></TR>" + 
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
            contentHTML += "<input type=checkbox name=OtherTYPEau id=OtherTYPEau" + i + " value=" + i + " >" + allDNAtestTypes[i].name + " <BR/>";
          }
        }
      contentHTML += "<BR><BR></TD></TR>";

      contentHTML +="<TR  style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer' valign=top><TH valign=top align=center>Mitochondrial DNA</TH><TD>";
      for (var i = 1; i < allDNAtestTypes.length; i++) {
          if (allDNAtestTypes[i] && allDNAtestTypes[i].type == "mtDNA"){
            if (allDNAtestTypes[i].name.indexOf("Other") > -1) {
                contentHTML += "<BR>&nbsp;";
            }
            contentHTML += "<input type=checkbox name=OtherTYPEmt id=OtherTYPEmt" + i + " value=" + i + " > " + allDNAtestTypes[i].name + " <BR/>";
          }
        }
      contentHTML += "<BR><BR></TD></TR>";

      contentHTML +="<TR   id=NotWTreemitoYDNAtestsTR style='display:none;' class='NOTonWTreeRow NOTonPopUpWTreer' valign=top><TH valign=top align=center>Y DNA</TH><TD>";
      for (var i = 1; i < allDNAtestTypes.length; i++) {
          if (allDNAtestTypes[i] && allDNAtestTypes[i].type == "yDNA"){
            if (allDNAtestTypes[i].name.indexOf("Other") > -1) {
                contentHTML += "<BR>&nbsp;";
            }
            contentHTML += "<input type=checkbox name=OtherTYPEy id=OtherTYPEy" + i + " value=" + i + " > " + allDNAtestTypes[i].name + " <BR/>";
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
        "<TR  style='background-color: #f8a51d80; padding:5px;'><TD colspan=2 align=center> " +
          // "<label><input type=radio name=nameFormat id=nameFormatCheckboxABC onchange='reDrawFullPedigree(0);' value='ABC' " + (currentSettings.FullPedigree.nameFormat == "ABC" ? "checked" : "" ) + ">ABC "  + "</label>" +
          // "<label><input type=radio name=nameFormat id=nameFormatCheckboxFirst onchange='reDrawFullPedigree(0);' value='First'" + (currentSettings.FullPedigree.nameFormat == "First" ? "checked" : "" ) + ">First "  + "</label>" +
          // "<label><input type=radio name=nameFormat id=nameFormatCheckboxLast onchange='reDrawFullPedigree(0);' value='Last'" + (currentSettings.FullPedigree.nameFormat == "Last" ? "checked" : "" ) + ">Last "  + "</label>" +
          // "<label><input type=radio name=nameFormat id=nameFormatCheckboxFull onchange='reDrawFullPedigree(0);' value='Full'" + (currentSettings.FullPedigree.nameFormat == "Full" ? "checked" : "" ) + ">Full "  + "</label>" +
          // "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          // "<label><input type=checkbox name=showDatesCheckbox id=showDatesCheckbox onchange='reDrawFullPedigree(0);' " + (currentSettings.FullPedigree.showDates == true ? "checked" : "" ) + " >Dates "  + "</label>" +
          // "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          // "<a title='Decrease # of generations displayed' onclick='reDrawFullPedigree(-1);'><svg width='18' height='14'><polyline points='0,0 18,0 9,14 0,0' fill='blue' stroke='blue'></polyline><polyline points='5,7 13,7' fill='none' stroke='white' stroke-width='2'></polyline></svg></a> [ <span id='numGensInBBar'>" + currentSettings.FullPedigree.numGens + "</span> generations ] <a title='Increase # of generations displayed' onclick='reDrawFullPedigree(1);'><svg width='18' height='14'><polyline points='0,14 18,14 9,0 0,14' fill='red' stroke='red'></polyline><polyline points='5,8 13,8' fill='none' stroke='white' stroke-width='2'></polyline> <polyline points='9,3 9,13' fill='none' stroke='white' stroke-width='2'></polyline> </svg></a> " +
          // "&nbsp;&nbsp;&nbsp;&nbsp;" + 
          // "<label><input type=radio name=directionFormat id=nameFormatCheckboxNWNE onchange='reDrawFullPedigree(0);' value='NWNE' " + (currentSettings.FullPedigree.directionFormat == "NWNE" ? "checked" : "" ) + ">&nwarr;&nearr; &nbsp;&nbsp; " + "</label>" +
          // "<label><input type=radio name=directionFormat id=nameFormatCheckboxUpNE onchange='reDrawFullPedigree(0);' value='UpNE' " + (currentSettings.FullPedigree.directionFormat == "UpNE" ? "checked" : "" ) + ">&uarr;&nearr; &nbsp;&nbsp; " + "</label>" +
          // "<label><input type=radio name=directionFormat id=nameFormatCheckboxNWUp onchange='reDrawFullPedigree(0);' value='NWUp' " + (currentSettings.FullPedigree.directionFormat == "NWUp" ? "checked" : "" ) + ">&nwarr;&uarr;"  + "</label>" +
          "</TD></TR>" + "</table>"+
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

        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR><TH colspan=2 align=center><button class='small' onclick='editAncestor();'>Edit Existing Shared Ancestor</button></TH></TR>" + 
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
      // "<TR  style='background-color: #f8a51d80; padding:5px;'><TD colspan=2 align=center> " +
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='drawAllConnections(false);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; " + "</label>" +
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='drawAllConnections(false);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; " + "</label>" +
          // "</TD></TR>" + 
         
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
      "<TR  style='background-color: #f8a51d80; padding:5px;'><TD colspan=2 align=center> " +
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxTop onchange='drawAllConnections(true);' value='top' " + (currentSettings.SelectedPedigree.directionFormat == "top" ? "checked" : "" ) + ">&top; </label>" +
          // "<label><input type=radio name=directionFormat id=directionFormatCheckboxBottom onchange='drawAllConnections(true);' value='bottom'" + (currentSettings.SelectedPedigree.directionFormat == "bottom" ? "checked" : "" ) + ">&perp; </label> " +
          "</TD></TR>" + 
         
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
  document.getElementById("TourDetails").innerHTML = "<H1>" + modeH1s[thisModeNum] + "</H1>" + loggedInAs + beginBlobTable +  modeDetails[thisModeNum] + endBlobTable + explainImg + endTour;
  document.getElementById("AppInfo").innerHTML = "";
}

function adjustAppBarOptions() {
  //console.log("adjustAppBarOptions - nothing to see here");
}


//<img id="GGdnaMatrixImg" height="60px" src="https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/GGdnaMatrixLogo.png" >
//WikiTreeLogoDIV
//WikiTreeLogoIMG : <img src="https://apps.wikitree.com/apps/clarke11007/pix/WikiTreeNewLogoFlag.png" border="0" alt="WikiTree: Where genealogists collaborate" title="WikiTree: Where genealogists collaborate" height="60px">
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

  currentUserWikiTreeProfile = await loadSingleProfileFromWikiTree(WikiTree_UserName1);

  console.log({currentUserWikiTreeProfile});
  // $("#popupDIV").draggable();
  dragElement('mydiv');
  dragElement('matchesDIV');
  updateButtonBarIconsAndCounters("toggleMode0");

}


function getInitialParameters(preMessage = '') { 
  console.log("function getInitialParameters(preMessage = '')");
  // alert("get Initial Fan Chart Parameters");
  // var parametersArray = ['Fan Chart', 'display of all direct ancestors, in a circular fan-shaped format.', 'Central Person', true];
  var parametersArray = ['X-Chromosome Friends Finder', 'list of X-Chromosome ancestors and descendant test-takers.', 'Initial Person', false , 1, "<B>How far back do you wish to go?:</B> " + stepperHTML( ["numGensStepper", "center", "stepper", "generations", 2, 5 , 12, true] )];

  arrayOfggDNAmatrix = [];
  arrayOfggDNAmatrixAhnenNums = [];
  listXDIVsArray = ['XAncsListDIV'];
  listOfTerminalXAncestors = [];
  percentOfTerminalXAncChrome = [];
  percentOfTerminalXAncChromeMale = [];
  percentOfTerminalXAncChromeFemale = [];

  document.getElementById( "SVGchart").style.display = 'none';
  document.getElementById( "ggDNAmatrixExplainer").style.display = 'block';

  getInitialInfo( parametersArray , preMessage);
  document.getElementById( "AppInfo").style.display = 'none';
  
}

 
 


function updatePrivacySetting(num , doNow = true, whichNum=0) {
  let privSettingsByNum = [0,'FN','LN','ABC',"Living", "showDates", "showPlaces"];
  let whichStrings = ["","a","b"];
  let whichString = whichStrings[whichNum];
  console.log("PRIVACY SETTING NEEDS TO BE UPDATED ! " , num, doNow, whichNum, "|",  document.getElementById("privacyCheckbox6").checked  );

  if (num < 5) {
    privacySetting = privSettingsByNum[num];
  } else if (num == 5) {
    privacyShowLivingDates = !privacyShowLivingDates;
     document.getElementById("privacyCheckbox6" + whichString).checked = privacyShowLivingDates;
     if (whichNum > 0){document.getElementById("privacyCheckbox6").checked = privacyShowLivingDates;}
     console.log({privacyShowLivingDates})
  } else if (num == 6) {
     privacyShowLivingPlaces = !privacyShowLivingPlaces;
     document.getElementById("privacyCheckbox7"+ whichString).checked = privacyShowLivingPlaces;
     if (whichNum > 0){document.getElementById("privacyCheckbox7").checked = privacyShowLivingPlaces;}
     console.log({privacyShowLivingPlaces})
  }
  console.log({privacySetting})
  if (doNow) {
    document.getElementById('XTreeDIV').innerHTML = "";
    if (appMode == 'GED') {
      // findggDNAmatrix(false);
    } else {
      positionBlocks();
    }

      //console.log("ZEE PeopleCollection for GEDcom:", PeopleCollection);

    // showSummaryOfggDNAmatrix();
  }
}

function calculateXChrsFromMom( momsArray) {
  let piecesArray = [];

  for (let chr=1 ; chr >= 0; chr--) {
    for (let s = 0; s < momsArray[chr].length; s++) {
      let segment = momsArray[chr][s];
      piecesArray.push( [ segment[0]/2 , segment[1] ]);
    }
  }

  return piecesArray;
    // allXAncestorsBarsArray[whereTerm] = [[[XtreeBarWidth , Xcolour[ i % Xcolour.length ] ]], [[XtreeBarWidth , Xcolour[ i % Xcolour.length ] ]]];
}
        

// ====== ======= === ======== == ===== === ==== ======= ====
//
// GEDCOM INITIAL BIG FUNCTION TO START THE BALL ROLLING !!!!
//
// ====== ======= === ======== == ===== === ==== ======= ====
 

function loadAhnenArraysForAllggDNAmatrixFromGEDcom (xFriendIndex, currIndex , currNum, primaryNum ) { condLog("function loadAhnenArraysForAllggDNAmatrixFromGEDcom (xFriendIndex, currIndex , currNum, primaryNum )");
  let genderReport = "Gender n/a";
  if (PeopleCollection[currNum] && PeopleCollection[currNum].Gender) {
    genderReport = PeopleCollection[currNum].Gender;

  }
  //console.log("loadAhnenArraysForAllggDNAmatrixFromGEDcom ( " , xFriendIndex, currIndex , currNum, primaryNum , " )", genderReport);
  if (xFriendIndex >= arrayOfggDNAmatrix.length) {
    //console.log("DONE DONE with loadAhnenArraysForAllggDNAmatrixFromGEDcom");
    return;
  }
  if (xFriendIndex == 0 && currIndex == 1 && currNum == primaryNum) {
    arrayOfggDNAmatrixAhnenNums = [];
  }
  if ( currNum == primaryNum) {
    arrayOfggDNAmatrixAhnenNums[xFriendIndex] = [xFriendIndex , primaryNum];
    //console.log("CREATE the AhnenArray for XFriend # " + xFriendIndex + ",  person ID " , arrayOfggDNAmatrix[xFriendIndex][0] , currNum);
  } else {
    arrayOfggDNAmatrixAhnenNums[xFriendIndex][currIndex] = currNum;
  }


    let theWikiUserID = currNum;
    // var thisggDNAmatrixAhnenArray = [ PeopleCollection[theWikiUserID].Name, theWikiUserID];
    // //console.log("--> thisggDNAmatrixAhnenArray = " , thisggDNAmatrixAhnenArray);
    var endOfRoad = true;
    if (PeopleCollection[theWikiUserID] && PeopleCollection[theWikiUserID].Father > 0 && PeopleCollection[currNum].Gender == "Female") {
      loadAhnenArraysForAllggDNAmatrixFromGEDcom(xFriendIndex, 2*currIndex, PeopleCollection[theWikiUserID].Father, primaryNum);
      endOfRoad = false;
    }
    if (PeopleCollection[theWikiUserID] && PeopleCollection[theWikiUserID].Mother > 0) {
      loadAhnenArraysForAllggDNAmatrixFromGEDcom(xFriendIndex, 2*currIndex + 1, PeopleCollection[theWikiUserID].Mother, primaryNum);
      endOfRoad = false;
    }

    if (endOfRoad == true) {
      let nextXFriendIndex = xFriendIndex - 0 + 1;
      // if (nextXFriendIndex < arrayOfggDNAmatrix.length ) {
      //   let thisPrimaryNum = arrayOfggDNAmatrix[nextXFriendIndex][0];
      // //  loadAhnenArraysForAllggDNAmatrixFromGEDcom(nextXFriendIndex, 1, thisPrimaryNum, thisPrimaryNum);
      // } else {
        //console.log("1026 DONE the loadAhnenArraysForAllggDNAmatrixFromGEDcom", "arrayOfggDNAmatrixAhnenNums[" + xFriendIndex + "]", arrayOfggDNAmatrixAhnenNums[xFriendIndex] );
        let stringOfArray = "";
        for (var x = 0; x < arrayOfggDNAmatrixAhnenNums[xFriendIndex].length; x++) {
          if (arrayOfggDNAmatrixAhnenNums[xFriendIndex][x] && arrayOfggDNAmatrixAhnenNums[xFriendIndex][x] > 0) {
            stringOfArray += "[" + x + "] = " + arrayOfggDNAmatrixAhnenNums[xFriendIndex][x] + "\n";
          }
        }
        //console.log(stringOfArray);

      // }
      if (nextXFriendIndex == arrayOfggDNAmatrix.length) {
        //console.log("REALLY REALLY DONE - we could do the Matches NOW - don't you think?")
      }
    }
}

 

 
function updateChart()  { condLog("function updateChart(");
  // nothing to see here
}

function processPeopleCollection() {  condLog("function processPeopleCollection(");
  // haven't decided yet what kind of processing is needed
}
function toggleDNAtype()  { condLog("function toggleDNAtype(");
  // haven't decided yet what kind of processing is needed
}

// function loadInitialRecords() { condLog("function loadInitialRecords()");
//   // PARAMETERS Array:
//   // ================
//   // [ WikiTree_UserNameN , FamilyMembers2BecomeNextGenOfCentralPersons , RelativesOfCentralPersonsNeeded, 
//   //    CentralPersonFieldNames, RelativesFieldNames, 
//   //    currentGeneration, numGenerations , currentDepth, howDeep ]
//   var thePerson1 = document.getElementById( "Person1");
//    theNumGens = document.getElementById( "numGensSteppervalue").innerHTML;
//   // var useYDNAtype = document.getElementById( "DNAtypeRadio0").checked;

//   //console.log("DNA value:" , theNumGens);
//   document.getElementById( "SVGchart").style.display = 'none';
//   document.getElementById( "ggDNAmatrixExplainer").style.display = 'none';
//   document.getElementById( "AppInfo").style.display = 'block';
//   // document.getElementById( "AppInfo").style.display = 'none';

//   if (thePerson1 && thePerson1.value > '') {
//     this.WikiTree_UserName1 = thePerson1.value.trim();
//   }


//   var FamilyMembers2BecomeNextGenOfCentralPersons  = "FatherMother";
  
//   var RelativesOfCentralPersonsNeeded = "getPeopleAncestors";
      
//   var CentralPersonFieldNames = "Names,Dates,Locations";
//   var RelativesFieldNames = "Names,Dates";
      
//   var currentGeneration = 1;
//   var numGenerations  = 10;//theNumGens.innerHTML;
//   var currentDepth = 1;
//   var howDeep = 0;

//   alsoAddParentsOfNextGen = 1;
  
//   // includeSiblingsInNextGen = true;

//   var parametersArray = [WikiTree_UserName1, FamilyMembers2BecomeNextGenOfCentralPersons , RelativesOfCentralPersonsNeeded, 
//       CentralPersonFieldNames, RelativesFieldNames, 
//       currentGeneration, theNumGens , currentDepth, howDeep];

//   loadCentralPersonInfo( parametersArray) ;
// }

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

function getFirstName ( personID) { condLog("function getFirstName ( " + personID + " )");
  let theName = "";
  if (PeopleCollection[personID]  && PeopleCollection[personID].FirstName){
    theName = PeopleCollection[personID].FirstName
    console.log("getFirstName:",theName,PeopleCollection[personID].IsLiving, PeopleCollection[personID].BirthDate, PeopleCollection[personID].DeathDate);
  } else if (PeopleCollection[personID]  && PeopleCollection[personID].RealName){
    theName = PeopleCollection[personID].RealName;
  } else {
    return "" ;
  }
     
  if (PeopleCollection[personID].IsLiving === true || PeopleCollection[personID].IsLiving === 1 ) {
    if (privacySetting == "0" || privacySetting == "FN") {
      return theName;
    } else if (privacySetting == "LN" ) {
      return "";
    } else if (privacySetting == "ABC" ) {
      return theName[0] + PeopleCollection[personID].LastNameAtBirth[0];
    } else if (privacySetting == "Living" ) {
      return "Living";
    }

  } else {
    return theName;
  }  
  
}

function getLastNameAtBirth ( personID) { condLog("function getFirstName ( " + personID + " )");
  if (PeopleCollection[personID]  && PeopleCollection[personID].LastNameAtBirth){
    // if (PeopleCollection[personID].FirstName.indexOf(" ") > 0) {
    //   return PeopleCollection[personID].FirstName.substring(0, PeopleCollection[personID].FirstName.indexOf(" ") ); 
    // } else {
    if (PeopleCollection[personID].IsLiving === true || PeopleCollection[personID].IsLiving === 1 ) {
      if (privacySetting == "0" || privacySetting == "LN") {
        return PeopleCollection[personID].LastNameAtBirth;
      } else if (privacySetting == "FN" || privacySetting == "ABC"  ||privacySetting == "Living"  ) {
        return "";
      }
      
    } else {
      return PeopleCollection[personID].LastNameAtBirth;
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




function isEndOfXLine( ahnenNum, thisGenNum,  maxGenNum) { condLog("function isEndOfXLine( ahnenNum, thisGenNum,  maxGenNum)");
  // //console.log("isEndOfXLine", ahnenNum, thisGenNum, maxGenNum);
  if (thisGenNum == maxGenNum) {
    return true;
  } else {
    var motherID = AhnenArray[ 2*ahnenNum + 1 ]; // Mother's ID
    var fatherID = AhnenArray[ 2*ahnenNum  ]; // Father's ID
    if (appMode == 'WT') {
      if (PeopleCollection[motherID]  && PeopleCollection[motherID].Name && PeopleCollection[fatherID]  && PeopleCollection[fatherID].Name){
        return false;
      } else if (PeopleCollection[motherID]  && PeopleCollection[motherID].Name && (ahnenNum % 2 == 0) ){
        return false;
      } else {
        return true;
      }
    } else {
      // appMode = GED
      if (PeopleCollection[motherID] && PeopleCollection[fatherID] ){
        return false;
      } else if (PeopleCollection[motherID]  && (ahnenNum % 2 == 0)   ){
        return false;
      } else {
        return true;
      }

    }

  }
}


function assignXAncChromePercent( amountPCent, ahnenNum, thisGenNum,  maxGenNum) { //condLog("function assignXAncChromePercent( amountPCent, ahnenNum, thisGenNum,  maxGenNum)");
  percentOfTerminalXAncChrome[ahnenNum] = amountPCent;
  if (thisGenNum < maxGenNum) {
    if (ahnenNum % 2 == 0) {
      assignXAncChromePercent(amountPCent, 2*ahnenNum + 1, thisGenNum + 1, maxGenNum);
    } else {
      assignXAncChromePercent(amountPCent/2, 2*ahnenNum , thisGenNum + 1, maxGenNum);
      assignXAncChromePercent(amountPCent/2, 2*ahnenNum + 1, thisGenNum + 1, maxGenNum);
    }
  }
}

function assignXAncChromePercentByGender( amountPCent, ahnenNum, thisGenNum,  maxGenNum, whichArray) { 
  //condLog("function assignXAncChromePercentByGender( amountPCent, ahnenNum, thisGenNum,  maxGenNum, whichArray)");
  whichArray[ahnenNum] = amountPCent;
  if (thisGenNum < maxGenNum) {
    if (ahnenNum % 2 == 0) {
      assignXAncChromePercentByGender(amountPCent, 2*ahnenNum + 1, thisGenNum + 1, maxGenNum , whichArray);
    } else {
      assignXAncChromePercentByGender(amountPCent/2, 2*ahnenNum , thisGenNum + 1, maxGenNum , whichArray);
      assignXAncChromePercentByGender(amountPCent/2, 2*ahnenNum + 1, thisGenNum + 1, maxGenNum , whichArray);
    }
  }
}

function setupPercentByGenderArrays(maxGenNum) { condLog("function setupPercentByGenderArrays(maxGenNum)");
  assignXAncChromePercentByGender( 100, 3, 1,  1*maxGenNum + 3.0, percentOfTerminalXAncChromeMale);
  assignXAncChromePercentByGender( 50, 2, 1,  1*maxGenNum + 3.0, percentOfTerminalXAncChromeFemale);
  assignXAncChromePercentByGender( 50, 3, 1,  1*maxGenNum + 3.0, percentOfTerminalXAncChromeFemale);
}

function removeFromXAncestorList (ahnNum) {
  let index = allXAncestorsArray.indexOf(ahnNum);
  //console.log("TERMINAL X ANC Removing item # ", index);
  allXAncestorsArray.splice(index, 1);
}

function listXAncestorsOf( ahnenNum, thisGenNum,  maxGenNum) { condLog("function listXAncestorsOf( ahnenNum, thisGenNum,  maxGenNum)");
  var thisText = "";
  var divStarter = "<DIV id=upperLegendAncOfRoot" + ahnenNum + " style='display:inline-block;background-color:white;'>";
  var showSpotlight = true;
  //console.log("listXAncestorsOf", ahnenNum, thisGenNum, maxGenNum, formatName(AhnenArray[ahnenNum ]) );
    
  if (formatName(AhnenArray[ahnenNum ]) == "Unknown") {
    // do nothing - you're done !
    //console.log("ahnenNum = " + (ahnenNum) , AhnenArray[ahnenNum], formatName(AhnenArray[ahnenNum ]) );
  } else {
    allXAncestorsArray.push(ahnenNum);
    if (isEndOfXLine( ahnenNum, thisGenNum,  maxGenNum)) {
      thisText += divStarter + "<B>"  +  formatNameBirth  ( ahnenNum  , false , privacySetting)  + "</B>";
      if (listOfTerminalXAncestors.indexOf(ahnenNum) > -1) {
        let repeatName = PeopleCollection[ AhnenArray[ahnenNum ] ].FirstName + " " +  PeopleCollection[ AhnenArray[ahnenNum ]].LastNameAtBirth;
        //console.log("WARNING WARNING - we have a REPEAT TERMINAL ANCESTOR : ",repeatName );
        let wifeIDnum = AhnenArray[ahnenNum];
        let kidIDnum = AhnenArray[Math.floor(ahnenNum/2)];
        addNewlyFoundXTerminalAncToAhnNumsOfggDNAmatrix(wifeIDnum, kidIDnum);
      } else {
        //console.log("TERMINAL X ANC: ", ahnenNum , PeopleCollection[ AhnenArray[ahnenNum ] ].FirstName + " " +  PeopleCollection[ AhnenArray[ahnenNum ]].LastNameAtBirth);
        let childOfTermX = Math.floor(ahnenNum/2) ;
        if (listOfTerminalXAncestors.indexOf(childOfTermX) > -1) {
          //console.log("TERMINAL X ANC DENIED STATUS because of child: ", childOfTermX , PeopleCollection[ AhnenArray[childOfTermX ] ].FirstName + " " +  PeopleCollection[ AhnenArray[childOfTermX ]].LastNameAtBirth);
          //console.log("TERMINAL X ANC - lists:",listOfTerminalXAncestors, allXAncestorsArray);
          // the CHILD is already a Terminal X Ancestor .. this must be a stand alone mother or father 
          // - let's NOT give this person (the parent) the Terminal status - it will only confuse matters (and crash the app)
          // AND ... to be doubly safe - let's remove this extra parent from the XAncestors list
          removeFromXAncestorList(ahnenNum);
          thisText += " (" + (ahnenNum % 2 == 0 ? "father" : "mother" ) + " of " + PeopleCollection[ AhnenArray[childOfTermX ] ].FirstName + " " +  PeopleCollection[ AhnenArray[childOfTermX ]].LastNameAtBirth + ")";
          showSpotlight = false;
        } else {
          // MOST of the TIME -  this will happen!
         listOfTerminalXAncestors[ listOfTerminalXAncestors.length ] = ahnenNum ;
        }

        let isMissingSpouse = false;
        let spouseAhnNum = 0;
        let spouseName = "Missing spouse ... !!!!";
        let parentType = '';
        let missingGender = "";
        let kidGender = "";

        // if (ahnenNum % 2 == 0) {
        //   // CURRENT ANCESTOR IS MALE -> SO LOOKING FOR MISSING WIFE
        //   if (AhnenArray[1*ahnenNum - 0 + 1] && PeopleCollection[ AhnenArray[1*ahnenNum - 0 + 1]]){
        //     isMissingSpouse = false;
        //   } else {
        //     isMissingSpouse = true;
        //     spouseAhnNum = ahnenNum - 0 + 1;
        //     parentType = "Mother";
        //     missingGender = "Female";
        //   }
        // } else {
        //   // CURRENT ANCESTOR IS FEMALE -> SO LOOKING FOR MISSING HUSBAND
        //   if (AhnenArray[ahnenNum - 1] && PeopleCollection[ AhnenArray[ahnenNum - 1]]){
        //     isMissingSpouse = false;
        //   } else {
        //     isMissingSpouse = true;
        //     spouseAhnNum = ahnenNum - 0 - 1;
        //     parentType = "Father";
        //     missingGender = "Male";
        //   }
        // }

        if (isMissingSpouse == true && 2==3) {
            spouseName += " .. of " + PeopleCollection[ AhnenArray[ahnenNum]].FirstName, PeopleCollection[ AhnenArray[ahnenNum]].LastNameAtBirth;

            // ADDING the wife to the People Collection and the AhnenArray  ---> then calling listXAncestorsOf function to register her properly as an TerminalXAncestor
            let spouseIDnum = PeopleCollection.length;
            while (PeopleCollection[spouseIDnum]) {
              spouseIDnum++;
            }

            spouseIDnum =  "00000" + spouseIDnum;
            spouseIDnum = spouseIDnum.substr(-4);
            let kidAhn = Math.floor(ahnenNum/2);
            let kidIDnum = AhnenArray[kidAhn];
            let spouseFirstName = "Unknown " + parentType;
            let spouseLastName = " of " +  PeopleCollection[AhnenArray[kidAhn]].FirstName + " " +  PeopleCollection[AhnenArray[kidAhn]].LastNameAtBirth;
            kidGender = PeopleCollection[AhnenArray[kidAhn]].Gender;
            

            spouseFirstName = spouseFirstName.replace(/ /g, "");
            spouseLastName = spouseLastName.replace(/ /g, "");

            let thisPersonObject = {
              Id: spouseIDnum , 
              Name: "GEDcom-" + spouseIDnum ,
              FirstName: spouseFirstName, 
              LastNameAtBirth: spouseLastName , 
              BirthDate: "" , 
              BirthLocation: "" , 
              DeathDate: "" , 
              DeathLocation: "" , 
              Gender: missingGender, 
              Fams: PeopleCollection[AhnenArray[ahnenNum]].Fams , 
              Famc: "" , 
              Father: 0 , 
              Mother: 0 , 
              IsLiving: "N" , 
              VeryOld: "Y" ,
              Children: [PeopleCollection[AhnenArray[kidAhn]].Id]
            };

            PeopleCollection[ spouseIDnum ] = thisPersonObject;
            if (ahnenNum % 2 == 0) {
              PeopleCollection[AhnenArray[kidAhn]].Mother = spouseIDnum;
            } else if (ahnenNum % 2 == 1) {
              PeopleCollection[AhnenArray[kidAhn]].Father = spouseIDnum;
            }

            AhnenArray[ spouseAhnNum] = spouseIDnum;

            if (kidGender == "Female" || missingGender == "Female") {
              listXAncestorsOf( spouseAhnNum, thisGenNum,  maxGenNum);
              // listOfTerminalXAncestors[ listOfTerminalXAncestors.length ] = spouseAhnNum ;
            }

          //console.log("WARNING : Check to make sure that SPOUSE is included in Person Collection as a possible terminal X Ancestor as well !", spouseFirstName,spouseLastName);
            
          }
        

      }

    
    

    } else {
      thisText +=  divStarter + formatName  ( AhnenArray[ahnenNum ] , false, privacySetting );
    }

    thisText  += "</DIV>&nbsp;"; 
    if (showSpotlight) {
      thisText += "<A onclick='highlightAncOfRoot(" + ahnenNum + ");'><img id=spotLightImg" + ahnenNum + " src=images/SpotLightOff.jpg width=16 /></A><BR>";  // add link to highlight segments on the chromosome rep for Root Individual of THIS particular ancestor
    }


    if (thisGenNum < maxGenNum) {
      if (ahnenNum % 2 == 0) {
        // Male --> can only inherit X-chromosome from Mother
        thisText += listXAncestorsOf(ahnenNum * 2 + 1 , thisGenNum + 1, maxGenNum);
      } else {
        // Female --> can inherit X-chromosome from both Mother and Father
        thisText += listXAncestorsOf(ahnenNum * 2  , thisGenNum + 1, maxGenNum);
        thisText += listXAncestorsOf(ahnenNum * 2 + 1 , thisGenNum + 1, maxGenNum);
      }
    }
    // wikiText += "#" + formatNameBirthWiki ( ahnenNum , 'y' )  + newLine;   
  }

  return thisText;
  // theSVGcode  += createBlockForAhnenNumber( 2**i  ) ;
      // theSVGcode  += createBlockForAhnenNumber( 2**(i - 1 + 2)  - 1) ;
    
}



function highlightAncOfRoot(ahnNum) {
  let oldLegend = document.getElementById("upperLegendAncOfRoot" + highlightedAncOfRoot);
  let newLegend = document.getElementById("upperLegendAncOfRoot" + ahnNum);
  let ExplainHighlightedAncsOfRootDIV = document.getElementById("ExplainHighlightedAncsOfRoot" );
  //console.log("Legends:", oldLegend, newLegend, highlightedAncOfRoot, ahnNum, newLegend.style);
  if (newLegend.style ) {
    //console.log("background-color:" , newLegend.style['background-color'] );
  }

  let OnOff = "";
  ExplainHighlightedAncsOfRootDIV.innerHTML = "";

  // first - let's turn off the highlights of the Terminal X Ancestors in the Chromosome Model legend below
  for (var i = 0; i < listOfTerminalXAncestors.length; i++) {
    let ahn = listOfTerminalXAncestors[i];
    let xLegend = document.getElementById("legendAncOfRoot" + ahn);
    let xRect = document.getElementById("rectXAncOfRoot" + ahn);
    let spotLightImg = document.getElementById( "spotLightImg" + ahn );
    if (spotLightImg) {
      spotLightImg.setAttribute("src" ,  "images/SpotLightOff.jpg"); //console.log("turning off spotlight",ahn);
    }
    if (xLegend) {xLegend.setAttribute("style" ,  "background-color:white; display:inline-block;");}
    if (xRect) {
      xRect.style['stroke'] = 'black';
      xRect.style['stroke-width'] = '1';
      let currHt = xRect.getAttribute("height");
      if (currHt > 20 ) {
        xRect.setAttribute("height", 20);
        xRect.setAttribute("y", xRect.getAttribute("y") * 1 + 2);
      }
      
    }

  }

  for (var i = 0; i < 2**theNumGens; i++) {
    let spotLightImg = document.getElementById( "spotLightImg" + i );
    if (spotLightImg) {
      spotLightImg.setAttribute("src" ,  "images/SpotLightOff.jpg"); //console.log("turning off spotlight",i);
    }
  }

  if (ahnNum == highlightedAncOfRoot) {
    OnOff = "OFF";
    if (newLegend) {
      newLegend.setAttribute("style" ,  "background-color:white; display:inline-block;");
      let spotLightImg = document.getElementById( "spotLightImg" + ahnNum );
      if (spotLightImg) {spotLightImg.setAttribute("src" ,  "images/SpotLightOff.jpg");}
    }
  } else {
    OnOff = "ON";
    if (newLegend) {newLegend.setAttribute("style" ,  "background-color:yellow; display:inline-block;");}
    
    let foundMatch = false; // found Match between ancestor ahnNum asked to highlight, and an X Terminal Ancestor
    let xRect = document.getElementById("rectXAncOfRoot" + ahnNum);
    
    let spotLightImg = document.getElementById( "spotLightImg" + ahnNum );
    if (spotLightImg) {spotLightImg.setAttribute("src" ,  "images/SpotLightOn.jpg");}

    if (xRect) {
      xRect.style['stroke'] = 'yellow';
      xRect.style['stroke-width'] = '3';
      let currHt = xRect.getAttribute("height");
      if (currHt < 24 ) {
        xRect.setAttribute("height", 24);
        xRect.setAttribute("y", xRect.getAttribute("y") * 1 - 2);
      }
      // the only way this xRect exists is if this ahnNum IS in fact a Terminal X Ancestor - so  ....
      foundMatch = true;
    }
    
    if (!foundMatch) {
      let foundMatches = [];
      // so ... if we did NOT find a match at first try - we need to go through ALL of the Terminal X ancestors
      // and highlight any of them that are ancestors of THIS obviously non-terminal ancestor
      for (var i = 0; i < listOfTerminalXAncestors.length; i++) {
        let xAhn = listOfTerminalXAncestors[i]; // ahnenTafel # for terminal X Ancestor
        let miniFoundMatch = false;
        while ( !miniFoundMatch && xAhn >= ahnNum && xAhn > 1) {
          //console.log("while i=",i, "xAhn:"+xAhn, '=='+ahnNum+' ? '+ (xAhn == ahnNum) );

          // IF xAhn == ahnNum - then - we've got a match, and we should light up this terinal X Ancestor as one of his contributors
          if (xAhn == ahnNum) {
              xRect = document.getElementById("rectXAncOfRoot" + listOfTerminalXAncestors[i]);
                // the only way this xRect exists is if this ahnNum IS in fact a Terminal X Ancestor - so  ....
              if (xRect) {
                xRect.style['stroke'] = 'yellow';
                xRect.style['stroke-width'] = '3';
                let currHt = xRect.getAttribute("height");
                if (currHt < 24 ) {
                  xRect.setAttribute("height", 24);
                  xRect.setAttribute("y", xRect.getAttribute("y") * 1 - 2);
                }
                miniFoundMatch = true;

                foundMatches.push(listOfTerminalXAncestors[i]);
              }
              let xLegend = document.getElementById("legendAncOfRoot" + listOfTerminalXAncestors[i]);
              // likewise ... this xLegend only exists if we have a contributing Terminal X Ancestor
              if (xLegend) {xLegend.setAttribute("style" ,  "background-color:yellow; display:inline-block;");}

          }
          // so ... as long as the terminal x ancestor's ahn # is larger than the ahnNum of the person we're trying to map
          // we need to keep on digging
          xAhn = Math.floor(xAhn/2);

        }
        let RootsPronoun = "his";
        if (PeopleCollection[AhnenArray[1]].Gender == "Female") {
          RootsPronoun = "his";
        }

        if (foundMatches.length == 1) {
          //console.log("MATCH is to a SINGLE PARENT: ", (foundMatches[0] % 2 == 0 ? "Father" : "Mother") , foundMatches );
          let parentType = (foundMatches[0] % 2 == 0 ? "father" : "mother");
          let ancPronoun = (ahnNum % 2 == 0 ? "his" : "her");
          ExplainHighlightedAncsOfRootDIV.innerHTML = 
            "The portion of X-Chromosome that " + PeopleCollection[AhnenArray[ahnNum]].FirstName + " passed onto " + PeopleCollection[AhnenArray[1]].FirstName + " was from " + ancPronoun + " " + parentType + ".";
          // "MATCH is to a SINGLE PARENT: "+ (foundMatches[0] % 2 == 0 ? "Father" : "Mother") + foundMatches ;
        } else if (foundMatches.length == 2 && Math.abs(foundMatches[0] - foundMatches[1]) == 1) {
          if (Math.floor(foundMatches[0]/2) == ahnNum) {
            // let parentType = (foundMatches[0] % 2 == 0 ? "father" : "mother");
            let ancPronoun = (ahnNum % 2 == 0 ? "his" : "her");
            ExplainHighlightedAncsOfRootDIV.innerHTML = 
            "The portion of X-Chromosome that " + PeopleCollection[AhnenArray[ahnNum]].FirstName + " passed onto " + PeopleCollection[AhnenArray[1]].FirstName + " was from " + ancPronoun + " parents.";
          
            // ExplainHighlightedAncsOfRootDIV.innerHTML = "MATCH is to a SET of PARENTS: "+ foundMatches ;
          } else {
            // ExplainHighlightedAncsOfRootDIV.innerHTML = "MATCH is to a SET of GRANDPARENTS: "+ foundMatches ;
            let ancPronoun = (ahnNum % 2 == 0 ? "his" : "her");
            ExplainHighlightedAncsOfRootDIV.innerHTML = 
            "The portion of X-Chromosome that " + PeopleCollection[AhnenArray[ahnNum]].FirstName + " passed onto " + PeopleCollection[AhnenArray[1]].FirstName + " was from " + ancPronoun + " grandparents.";
          }
        } else {
          // ExplainHighlightedAncsOfRootDIV.innerHTML = "MATCH is to a SET of ANCESTORS: "+ foundMatches ;
          let ancPronoun = (ahnNum % 2 == 0 ? "his" : "her");
            ExplainHighlightedAncsOfRootDIV.innerHTML = 
            "The portion of X-Chromosome that " + PeopleCollection[AhnenArray[ahnNum]].FirstName + " passed onto " + PeopleCollection[AhnenArray[1]].FirstName + " was from a combination of " + ancPronoun + " ancestors.";
        }

      }

    }

    if (highlightedAncOfRoot > 0) {
      OnOff += " ; turning OFF " + highlightedAncOfRoot;
      if (oldLegend) {oldLegend.setAttribute("style" ,  "background-color:white; display:inline-block;");}
    }

    for (var i = 0; i < listOfTerminalXAncestors.length; i++) {
      let ahn = listOfTerminalXAncestors[i];
      let xLegend = document.getElementById("legendAncOfRoot" + ahn);

      if (xLegend && ahn == ahnNum) {xLegend.setAttribute("style" ,  "background-color:yellow; display:inline-block;");}
    }
  }
  //console.log("highlightAncOfRoot",ahnNum, "turning: " + OnOff);

  if (OnOff == "OFF") {
    highlightedAncOfRoot = 0;
  } else {
    highlightedAncOfRoot = ahnNum;
  }


}

function convertPedigreeArray2AhenNumber( currPedigree ) { condLog("function convertPedigreeArray2AhenNumber( currPedigree )");
  let currAhnNum = 1;
  for (var i = currPedigree.length - 2; i >=  0; i--) {
    if (currPedigree[i] == 'M') {
      currAhnNum = 2 * currAhnNum;
    } else if (currPedigree[i] == 'F') {
      currAhnNum = 2 * currAhnNum  + 1*1.0;
    }
  }
  //console.log("convert", currPedigree, currAhnNum);
  return currAhnNum;
}

function updateGEDmatch4Person(wikiTreeID , firstGEDmatch) { condLog("function updateGEDmatch4Person(wikiTreeID , firstGEDmatch)");
  for (var i = 0; i < arrayOfggDNAmatrix.length; i++) {
    if (arrayOfggDNAmatrix[i][0] == wikiTreeID) {
      //console.log("FOUND that " + wikiTreeID + " is # " + i + " in the arrayOfggDNAmatrix");
      arrayOfggDNAmatrix[i][7] = firstGEDmatch;
      PeopleCollection[ arrayOfggDNAmatrix[i][0] ].GEDmatch = firstGEDmatch;
    }
  }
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
  
function hideShowAncestorNote() {
    let theSpan = document.getElementById("SummaryAncestorNoteSPAN");
    let theBtn = document.getElementById("hideShowAncestorNoteButton");
    if (theSpan.style.display == "none") {
        theSpan.style.display = "block";
        theBtn.textContent = "Hide Note";
    } else {
      theSpan.style.display = "none";
      theBtn.textContent = "Show Note";
    }
}
function hideShowXMatchNote() {
    let theSpan = document.getElementById("SummaryXMatchNoteSPAN");
    let theBtn = document.getElementById("hideShowXMatchNoteButton");
    if (theSpan.style.display == "none") {
        theSpan.style.display = "block";
        theBtn.textContent = "Hide Note";
    } else {
      theSpan.style.display = "none";
      theBtn.textContent = "Show Note";
    }
}

function whichXChromeAhnenAncIsOn ( ahnNum ) { condLog("function whichXChromeAhnenAncIsOn (ahnNum)"); 
  let terminalAhnNum = ahnNum;

  while  (terminalAhnNum > 3) {
    terminalAhnNum = Math.floor(terminalAhnNum/2);
  }

  if (terminalAhnNum == 2) {
    return 2;
  } else {
    return 1;
  }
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

 

function createBoxForPerson(ID, gen, originalXNum) {
  let nameFontSize = 14;
  let deetsFontSize = 10;
  let boxWidth = 120;
  let boxHeight = 120;
  let boxDY = 150;
  let thisPeep = PeopleCollection[ ID ];
  let thisPersonName = getFirstName(ID);
  let textLengthSetting = " textLength=" + (boxWidth - 10) + " ";
  let Xcolour = ['blue', 'red', 'orange', 'green', 'pink', 'cyan','magenta','lime', 'purple','brown','navy','yellow', 'grey', 'gold','chocolate', 'tan'];

  let DBuffer = (PeopleOnXTree.maxNumsAndSpacers - PeopleOnXTree["Gen" + gen].list.length - PeopleOnXTree["Spacers" + gen].list[PeopleOnXTree["Spacers" + gen].list.length - 1])/2;
  let xNum = originalXNum + DBuffer + PeopleOnXTree["Spacers" + gen].list[originalXNum];

  let theHighlightInfo = thisPersonName;
  let theHighlightNum = PeopleOnXTree.highlightInfo.length;

  if (thisPersonName.length <= 10) {
    textLengthSetting = "";
  } else if (thisPersonName.length > 20) {
    nameFontSize-=2;

  } else if (thisPersonName.length > 15) {
    nameFontSize-=1;
  } 

  let genderColour = "lightGray";
  let boxOutlineColour = "black";
  let boxOutlineWidth = 1;
  if (thisPeep.Gender == "Male" || thisPeep.Gender == "M") {
    genderColour = "lightblue";
  } else if (thisPeep.Gender == "Female" || thisPeep.Gender == "F") {
    genderColour = "lightpink";
  }

  let whereInListIsXTerminalAnc = PeopleOnXTree.terminalXAncsIDs.indexOf(ID);
  if (whereInListIsXTerminalAnc > -1) {
    boxOutlineColour = Xcolour[whereInListIsXTerminalAnc];
    boxOutlineWidth = 5;
  }

  let boxStyleString = ' style="fill:' + genderColour + ';stroke:' + boxOutlineColour + ';stroke-width:' + boxOutlineWidth + ';opacity:1" ';
  let highlightOutlineWidth = 15;
  let highlightStyleString = ' style="display:none;fill:yellow;stroke:yellow;stroke-width:' + highlightOutlineWidth + ';opacity:1" ';
  let styleString = ' style="fill:black;stroke:black;stroke-width:1;opacity:1" ';

  let theBox = "<rect id=highlightNum" + theHighlightNum + " rx=5 ry=5 x=" + (xNum * (boxWidth + 10) + 2) + " y=" + (2 + gen*(boxHeight + boxDY) - 10) + " width=" + boxWidth + " height=" + (boxHeight + 60) + highlightStyleString + " />";
  theBox += "<rect rx=5 ry=5 x=" + (xNum * (boxWidth + 10) + 2) + " y=" + (2 + gen*(boxHeight + boxDY)) + " width=" + boxWidth + " height=" + boxHeight + boxStyleString + " />";
  // FIRST NAME
  theBox += '<text font-size=' + nameFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (14 + gen*(boxHeight + boxDY)) + ' >' + thisPersonName +   '</text>';
  // LAST NAME at BIRtH
  thisPersonName = getLastNameAtBirth(ID);
  theHighlightInfo += " " + thisPersonName + "|b. " + getPrivateFieldName(ID, "BirthDate") + "|" + getPrivateFieldName(ID, "BirthLocation") + "|d. " + getPrivateFieldName(ID, "DeathDate") + "|" + getPrivateFieldName(ID, "DeathLocation") + "|";
  PeopleOnXTree.highlightInfo.push(theHighlightInfo.toUpperCase());

  textLengthSetting = " textLength=" + (boxWidth - 10) + " ";
  if (thisPersonName.length <= 10) {
    textLengthSetting = "";
  }

  theBox += '<text font-size=' + nameFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (28 + gen*(boxHeight + boxDY)) + ' >' + thisPersonName +   '</text>';

  styleString = '   style="fill:black;stroke:black;stroke-width:0.5;opacity:1" ';
  textLengthSetting = "";
  // BIRTH INFO
  let Loc1 = getPrivateFieldName(ID, "BirthLocation") ;
  let Loc2 = "";
  let comma1 = -1;
  if (Loc1 > "") { comma1 = Loc1.indexOf(",");}
  let comma2 = -1;
  if (comma1 > -1) {
    comma2 = Loc1.indexOf(",", comma1 + 1) ;
  }
  if (comma2 > -1) {
    Loc2 = Loc1.substring(comma2+1).trim();
    Loc1 = Loc1.substring(0,comma2+1);
  }

  theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (42 + gen*(boxHeight + boxDY)) + ' >b. ' + getPrivateFieldName(ID, "BirthDate") +   '</text>';
  theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (56 + gen*(boxHeight + boxDY)) + ' >   ' + Loc1 +   '</text>';
  if (Loc2 > ""){
    theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (70 + gen*(boxHeight + boxDY)) + ' >   ' + Loc2 +   '</text>';
  }
  // DEATH INFO
  Loc1 = getPrivateFieldName(ID, "DeathLocation") ;
  Loc2 = "";
  comma1 = Loc1.indexOf(",");
  comma2 = -1;
  if (comma1 > -1) {
    comma2 = Loc1.indexOf(",", comma1 + 1) ;
  }
  if (comma2 > -1) {
    Loc2 = Loc1.substring(comma2+1).trim();
    Loc1 = Loc1.substring(0,comma2+1);
  }
  if (thisPeep.DeathDate == "0000-00-00" || thisPeep.IsLiving === true) {
    // do nothing - unknown or still living
  } else {
    theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (86 + gen*(boxHeight + boxDY)) + ' >d. ' + getPrivateFieldName(ID, "DeathDate") +   '</text>';
  }  

  theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (100 + gen*(boxHeight + boxDY)) + ' >   ' + Loc1 +   '</text>';
  if (Loc2 > "") {
    theBox += '<text font-size=' + deetsFontSize + textLengthSetting + styleString + ' x=' + (xNum * (boxWidth + 10) + 10) + ' y=' + (114 + gen*(boxHeight + boxDY)) + ' >   ' + Loc2 +   '</text>';
  }

 

  theBox += buildXChromosomeVisual( ID , boxWidth, xNum * (boxWidth + 10)  + 2 , gen*(boxHeight + boxDY) + 125 , xNum, thisPeep.Gender, thisPeep.Father,thisPeep.Mother, whereInListIsXTerminalAnc);
  return theBox;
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


function addConnectingLinesToXBigFamilyTree () {
    //PeopleOnXTree.linesInfo.push(x0,y0, PeopleOnXTree[DadID].x0, PeopleOnXTree[DadID].y0, "Dad", MomID, DadID, false);
  const X0 = 0;
  const Y0 = 1;
  const ParentX = 2;
  const ParentY = 3;
  const WhichParent = 4;
  const MOM_ID = 5;
  const DAD_ID = 6;
  const USED = 7;
  let Xcolour = ['blue', 'red', 'orange', 'green', 'pink', 'darkcyan','magenta','lime', 'purple','brown','navy','yellow', 'grey', 'gold','chocolate', 'tan'];

  let boxWidth = 120;
  let boxHeight = 120;
  let boxDY = 150;


  let theLinesHTML = "";

  let linesToSort = [];
  for (var i = 0; i < PeopleOnXTree.linesInfo.length; i++) {
    // console.log(PeopleOnXTree.linesInfo[i]);
    linesToSort.push(PeopleOnXTree.linesInfo[i][DAD_ID] + "|" + PeopleOnXTree.linesInfo[i][MOM_ID] + "_" + i);
  }
  linesToSort.sort();
  // console.log(linesToSort);

  // Do the DAD lines first
  let currParentsCoords = {"Mom":{x0:-1, y0:-1} , "Dad":{x0:-1, y0:-1}};
  let currKids = {"Mom":[] , "Dad":[]};
  let currID = "";
  for (var i = 0; i < linesToSort.length; i++) {
    let whereUnderscore = linesToSort[i].indexOf("_");
    let wherePipe = linesToSort[i].indexOf("|");
    let thisID = linesToSort[i].substring(0,whereUnderscore);
    let thisNum = linesToSort[i].substring(whereUnderscore+1);
    let thisDadID = thisID.substring(0, wherePipe);
    let thisMomID = thisID.substring(wherePipe+1);
    let thisLineInfo = PeopleOnXTree.linesInfo[thisNum];
    // console.log("line " + i, "record # " + thisNum, thisLineInfo);
    currParentsCoords[thisLineInfo[WhichParent]].x0 = thisLineInfo[ParentX];
    currParentsCoords[thisLineInfo[WhichParent]].y0 = thisLineInfo[ParentY];
    currKids[thisLineInfo[WhichParent]].push(thisLineInfo[X0]);
    
    if (i + 1 == linesToSort.length || linesToSort[i+1].indexOf(thisID + "_") == -1) {
      // console.log("ADD LINE HERE for ",thisID);
      let DadColour = "Black";
      let MomColour = "Black";

      // START with the CONNECTIONS to DAD (if Dad exists)
      if (currParentsCoords.Dad.x0 > -1) {
        let theX0Stats = getStatsFromArrayOfNumbers(currKids.Dad);    

        for (var f = 0; f < arrayOfggDNAmatrix.length; f++) {
            if (arrayOfggDNAmatrix[f][0] == thisDadID) {
              DadColour = Xcolour[arrayOfggDNAmatrix[f][2][0] ];
              // console.log("DAD Colour Found:", DadColour);
              break;
            } 
        }    
        if (DadColour == "Black") {
          // not found - probably a Terminal ancestor
          for (var t = 0; t < listOfTerminalXAncestors.length; t++) {
            if (AhnenArray[listOfTerminalXAncestors[t]] == thisDadID) {
                DadColour = Xcolour[t];
                // console.log("DAD Colour Found TERMINALLY:", DadColour);
                break;
            }
          }
        }
        
        //FIND the next free Y value for the cross bar 
        let dadsX0 = (currParentsCoords.Dad.x0 + boxWidth/2);
        let crossBarY = thisLineInfo[Y0] - boxHeight - 4 - 30;
        let  MomsX0 = dadsX0;
        if (currParentsCoords.Mom.x0 > -1) {
          MomsX0 = (currParentsCoords.Mom.x0 + boxWidth/2);
        }
        let usedATC = true;

        if (theX0Stats.min <= dadsX0 && dadsX0 <= theX0Stats.max) {
          // line down straight from Dad to cross bar
            theLinesHTML +=  "<line x1=" + (currParentsCoords.Dad.x0 + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (currParentsCoords.Dad.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Dad.y0 + 25) + " stroke='" + DadColour + "' stroke-width='2' /> ";
            usedATC = false; // didn't run this through the ATC to verify safety of using crossBarY .. so mom better do her own safety check        
        } else {
            if (theX0Stats.min <= MomsX0 && MomsX0 <= theX0Stats.max) {
              // the Mom will just drop straight down - don't need to factor her into the equation
                 MomsX0 = dadsX0;
            }
            // lines from Dad to cross bar:  check function ( Y value for crossbar , minX, maxX)
            crossBarY = checkCrossBarYwithATC((thisLineInfo[Y0] - boxHeight - 4 - 30), Math.min(dadsX0, theX0Stats.avg), Math.max(dadsX0,theX0Stats.avg) );        

            // a) down from Dad till 15 px above cross bar
            theLinesHTML +=  "<line x1=" + (currParentsCoords.Dad.x0 + boxWidth/2) + " y1=" + (crossBarY) + "  x2=" + (currParentsCoords.Dad.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Dad.y0 + 25) + " stroke='" + DadColour + "' stroke-width='2' /> ";        
            // b) across to middle of cross bar
            theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (crossBarY) + "  x2=" + (currParentsCoords.Dad.x0 + boxWidth/2) + " y2=" + (crossBarY) + " stroke='" + DadColour + "' stroke-width='2' /> ";
            // c) little nub connecting to cross bar
            theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (theX0Stats.avg + boxWidth/2) + " y2=" + (crossBarY) + " stroke='" + DadColour + "' stroke-width='2' /> ";
        }

        // the cross bar above all the Dad's children (daughters only)
        theLinesHTML +=  "<line x1=" + (theX0Stats.min + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" +(theX0Stats.max + boxWidth/2) + " y2=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + " stroke='" + DadColour + "' stroke-width='2' /> ";
        // vertical connectors from children up to cross bar
        for (var j = 0; j < currKids.Dad.length; j++) {
          theLinesHTML +=  "<line x1=" + (currKids.Dad[j] + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" +(currKids.Dad[j] + boxWidth/2) + " y2=" + (thisLineInfo[Y0] - boxHeight - 4 ) + " stroke='" + DadColour + "' stroke-width='2' /> ";
        }
         
        // IF exists and has a coordinate, and still part of this ID, then she MUST share the same daughters, so let's add her connecting line to this
        if (currParentsCoords.Mom.x0 > -1) {
            for (var f = 0; f < arrayOfggDNAmatrix.length; f++) {
              if (arrayOfggDNAmatrix[f][0] == thisMomID) {
                MomColour = Xcolour[arrayOfggDNAmatrix[f][2][0] ];
                // console.log("Mom Colour Found:", MomColour);
                break;
              } 
            } 
            if (MomColour == "Black") {
              // not found - probably a Terminal ancestor
              for (var t = 0; t < listOfTerminalXAncestors.length; t++) {
                if (AhnenArray[listOfTerminalXAncestors[t]] == thisMomID) {
                    MomColour = Xcolour[t];
                    // console.log("Mom Colour Found TERMINALLY:", MomColour);
                    break;
                }
              }
            }

          // line from Mom to cross bar
          // theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 50) + " stroke='" + MomColour + "' stroke-width='2' /> ";
          
          if (theX0Stats.min <= MomsX0 && MomsX0 <= theX0Stats.max) {
            // line down straight from Mom to cross bar
            theLinesHTML +=  "<line x1=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 25) + " stroke='" + MomColour + "' stroke-width='2' /> ";        
            } else {

              if (!usedATC) {
                // we're going to have to do our own background check on the crossBarY value
                  crossBarY = checkCrossBarYwithATC((thisLineInfo[Y0] - boxHeight - 4 - 30), Math.min(MomsX0, theX0Stats.avg), Math.max(MomsX0,theX0Stats.avg) ); 
              }

              // a) down from Mom till 15 px above cross bar
              theLinesHTML +=  "<line x1=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y1=" + (crossBarY - 3) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 50) + " stroke='" + MomColour + "' stroke-width='2' /> ";        
              // b) across to middle of cross bar
              theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (crossBarY - 3) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (crossBarY - 3) + " stroke='" + MomColour + "' stroke-width='2' /> ";
              // c) little nub connecting to cross bar
              theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (theX0Stats.avg + boxWidth/2) + " y2=" + (crossBarY - 3) + " stroke='" + MomColour + "' stroke-width='2' /> ";
          }
          // REMOVE the x0s from the daughters, so then we can continue and display the connection between Moms and Sons only
          // console.log("CurrKidsMOM before splice :" , currKids.Mom , "DAD:", currKids.Dad);
          for (var j = 0; j < currKids.Dad.length; j++) {
            currKids.Mom.splice( currKids.Mom.indexOf(currKids.Dad[j]) , 1);
          }
          // console.log("CurrKidsMOM after splice :" , currKids.Mom );
      
        }  

      }


      // FINISH with the CONNECTIONS to MOM (if Mom exists)
       if (currParentsCoords.Mom.x0 > -1 && currKids.Mom.length > 0) {
        let theX0Stats = getStatsFromArrayOfNumbers(currKids.Mom);     
        let MomsX0 = (currParentsCoords.Mom.x0 + boxWidth/2);
        let crossBarY = (thisLineInfo[Y0] - boxHeight - 4 - 30);
        for (var f = 0; f < arrayOfggDNAmatrix.length; f++) {
            if (arrayOfggDNAmatrix[f][0] == thisMomID) {
              MomColour = Xcolour[arrayOfggDNAmatrix[f][2][0] ];
              // console.log("Mom Colour Found:", MomColour);
              break;
            } 
          }
        if (MomColour == "Black") {
              // not found - probably a Terminal ancestor
              for (var t = 0; t < listOfTerminalXAncestors.length; t++) {
                if (AhnenArray[listOfTerminalXAncestors[t]] == thisMomID) {
                    MomColour = Xcolour[t];
                    // console.log("Mom Colour Found TERMINALLY:", MomColour);
                    break;
                }
              }
            }


        if (theX0Stats.min <= MomsX0 && MomsX0 <= theX0Stats.max) {
            // line down straight from Mom to cross bar
            theLinesHTML +=  "<line x1=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 25) + " stroke='" + MomColour + "' stroke-width='2' /> ";        
        } else {
          crossBarY = checkCrossBarYwithATC((thisLineInfo[Y0] - boxHeight - 4 - 30), Math.min(MomsX0, theX0Stats.avg), Math.max(MomsX0, theX0Stats.avg)) ; 
        

        // line from Mom to cross bar
        // theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 50) + " stroke='" + MomColour + "' stroke-width='2' /> ";
          // a) down from Mom till 15 px above cross bar
          theLinesHTML +=  "<line x1=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y1=" + (crossBarY) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (currParentsCoords.Mom.y0 + 50) + " stroke='" + MomColour + "' stroke-width='2' /> ";        
          // b) across to middle of cross bar
          theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (crossBarY) + "  x2=" + (currParentsCoords.Mom.x0 + boxWidth/2) + " y2=" + (crossBarY) + " stroke='" + MomColour + "' stroke-width='2' /> ";
          // c) little nub connecting to cross bar
          theLinesHTML +=  "<line x1=" + (theX0Stats.avg + boxWidth/2) + " y1=" + (crossBarY) + "  x2=" + (theX0Stats.avg + boxWidth/2) + " y2=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + " stroke='" + MomColour + "' stroke-width='2' /> ";
        }
        // the cross bar above all the Mom's children (daughters only)
        theLinesHTML +=  "<line x1=" + (theX0Stats.min + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" +(theX0Stats.max + boxWidth/2) + " y2=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + " stroke='" + MomColour + "' stroke-width='2' /> ";
        // vertical connectors from children up to cross bar
        for (var j = 0; j < currKids.Mom.length; j++) {
          theLinesHTML +=  "<line x1=" + (currKids.Mom[j] + boxWidth/2) + " y1=" + (thisLineInfo[Y0] - boxHeight - 4 - 15) + "  x2=" +(currKids.Mom[j] + boxWidth/2) + " y2=" + (thisLineInfo[Y0] - boxHeight - 4 ) + " stroke='" + MomColour + "' stroke-width='2' /> ";
        }

      }

      currParentsCoords = {"Mom":{x0:-1, y0:-1} , "Dad":{x0:-1, y0:-1}};
      currKids = {"Mom":[] , "Dad":[]};
    }
    currID = thisID;
  }

  return theLinesHTML;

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
function showHighlights(matchText, doShow) {
  let theHighlightNum = PeopleOnXTree.highlightInfo.length;
  let numFound = 0;
  for (var i = 0; i < PeopleOnXTree.highlightInfo.length; i++) {
    let theHighlightInfo = PeopleOnXTree.highlightInfo[i]
    let thisHighlightBox = document.getElementById("highlightNum" + i);
    if (doShow == false) {
      thisHighlightBox.style.display = "none";
    } else {
      if (theHighlightInfo.indexOf(matchText) > -1) {
        thisHighlightBox.style.display = "inline-block";
        numFound++;
      } else {
        thisHighlightBox.style.display = "none";
      }
    }
  }
  if (doShow == true) {
    let foundSearchReportSPAN = document.getElementById("foundSearchReport");
    foundSearchReportSPAN.innerText = "Found " + numFound + " match" + (numFound != 1 ? "es.":".");
  }
}

function highlightOnXTree(what=1) {
  let searchXTreeINPUT = document.getElementById("searchXTree");
  let foundSearchReportSPAN = document.getElementById("foundSearchReport");
  if (what == -1) {
    // console.log("TIME to CLEAR THE HIGHLIGHTS");
    searchXTreeINPUT.value = "";
    foundSearchReportSPAN.innerText = "";
    showHighlights("", false)

  } else {
    let matchText = searchXTreeINPUT.value.toUpperCase();
    // console.log("DO THE HIGHLIGHT DANCE NOW PLEASE - searching for ",matchText);
    foundSearchReportSPAN.innerText = "Found 1 match.";
    showHighlights(matchText, true);

  }
}

function buildTreeOnPageFromPeopleOnXTreeObject() {
  let boxWidth = 120;
  let boxHeight = 120;
  let boxDY = 150;

  let thisDIV = document.getElementById("XTreeDIV"); 
  let header4thisDIV = "<h2>X-Friends Family Tree</h2>Showing all the potential X-Chromosome descendants of the top terminal X-Ancestors.<br><I>(Scroll to the right to view full tree)</I><br><b>Highlight:</b> <input type=text id=searchXTree onchange='highlightOnXTree();'> <span id=foundSearchReport></span> <button onclick='highlightOnXTree(-1);'> Clear</button> <br/><br/>";
  header4thisDIV += "Underneath each person is a potential representation of their X Chromosome(s),<br/>colour-coded by the Terminal X-Ancestors they may have inherited from (those ancestors at the top of the tree).<br/><br/>";
  let theHTML = header4thisDIV + "<DIV style='position:absolute;'><SVG width=" + ((boxWidth + 10) * PeopleOnXTree.maxNumsAndSpacers + 125 ) + " height=" + ((boxHeight + boxDY + 10) * PeopleOnXTree.numOfGens + 125 ) + ">";
  theHTML += '<rect  x=0 y=0 width=' + ((boxWidth + 10) * PeopleOnXTree.maxNumsAndSpacers + 125 ) + ' height=' + ((boxHeight + boxDY + 10) * PeopleOnXTree.numOfGens + 125 ) + ' style="fill:#FDFDFD;stroke:#FDFDFD;stroke-width:5;opacity:1" />';

  for (var g = 0; g <= PeopleOnXTree.numOfGens; g++) {
    // theHTML += "<br/>";
    for (var i = 0; i < PeopleOnXTree["Gen" + g].list.length; i++) {
      let thisID = PeopleOnXTree["Gen" + g].list[i];
      // let thisPeep = PeopleCollection[ thisID ];
      // let thisPersonName = getFullName(thisID);
      // if (i>0) { theHTML += " | ";}
      theHTML += createBoxForPerson(thisID, g, i);
    }
  }

  theHTML += addConnectingLinesToXBigFamilyTree();

  theHTML += "</SVG></DIV>";
  thisDIV.innerHTML = theHTML;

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


  function getGEDcomName( num ) {
    if (PeopleCollection[num]) {
      let thisName = "";
      if (PeopleCollection[num].FirstName) {
        thisName = PeopleCollection[num].FirstName;
      } else if (PeopleCollection[num].RealName) {
        thisName = PeopleCollection[num].RealName;
      } 
      if (PeopleCollection[num].MiddleName) {
        thisName += " " + PeopleCollection[num].MiddleName;
      }
      if (PeopleCollection[num].LastNameAtBirth) {
        thisName += " /" + PeopleCollection[num].LastNameAtBirth + "/";
      }
      return thisName;
    } else {
      return "";
    }
  }





