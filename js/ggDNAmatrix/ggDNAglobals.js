//ggDNAglobals
var startAppTime = new Date().getTime();
var startLoadTime = new Date().getTime();
var currLoadTime = new Date().getTime();

var thePeopleList = {}; // key for each object in this list will be the WikiTree ID # for person (WTNum) - or - "O" + OtherID from "others" table in DB
var testerAhnentafels = []; // array of Ahnentafel arrays for each Tester ... using same index as currentMatrix.details.testerList 
var testerAncestorPeeps = []; // array of ancestor WT ID#s for each Tester ... needed in case of private people in between Tester and Shared Ancestors
var edgeAncestors = []; // list of ancestors that don't have an entry in thePeopleList (YET) ... if > 10 generations is required, then these are the peeps to retrieve next


var peopleLoaderTracker = {ancestors:{},ancestors4NonWT:{},ancestors4WTtester:{},testers:{},matches:{},gateways:{}}; // Object used to keep track of people  being loaded for a matrix so that the LOADING message can be correctly adjusted

var chartType = 'x'; 
var theNumGens = 5;
// var arrayOfggDNAmatrix = [];
// var listXDIVsArray = ['XAncsListDIV'];
// var listOfTerminalXAncestors = [];
// var percentOfTerminalXAncChrome = [];
// var percentOfTerminalXAncChromeMale = [];
// var percentOfTerminalXAncChromeFemale = [];
// var arrayOfggDNAmatrixAhnenNums = [];
var appMode = 'WT'; // GED or WT are the two modes

// var allXAncestorsArray = [];

// var highlightedAncOfRoot = 0;

var privacySetting = 0; // 0, FN, LN, ABC, Living
var privacyShowLivingDates = true;
var privacyShowLivingPlaces = true;

var currentUserWikiTreeProfile = "";
var currentNegativeNumberCounter = 100;

var fileNameINFO = ""; // used to collect the GEDcom filename and last modified date from the input file widget


var spanProcessing = "<span style='background-color:orange; font-size:18px; font-weight:bold; text-align:center;'>&nbsp;&nbsp;&nbsp;Please be patient ... app is still processing data ...&nbsp;&nbsp;&nbsp;</span><br/>";
var doneProcessing = "<span style='background-color:lime; font-size:18px; font-weight:bold; text-align:center;'>&nbsp;&nbsp;&nbsp;DONE !&nbsp;&nbsp;&nbsp;</span>";

var theHlinesATC = {};

var matrixStatus = {loaded:false,numTesters:0,numAncestors:0,numDNAmatches:0, haveEditRights:true, numOwners:0, numAdmins: 0,  numContributors: 0,  numViewers: 0,  numWithAccess: 0};

var currentMatrix = {name:"",shortName:"", adminRole:"", adminSettings:"", settings:{LivingNames:"all",ShowLivingDates:true,ShowLivingPlaces:true,NameFormat:"LNAB",LastNameAllCaps:false},creationDate:"",creatorWTID:"",creatorWTNum:0,creatorName:""};
var TheMatrixesList = {};

var allDNAtestTypes = [];
      allDNAtestTypes[1] = {id:1, type:"auDNA", name:"23andMe"};
      allDNAtestTypes[2] = {id:2, type:"auDNA", name:"AncestryDNA"};
      allDNAtestTypes[3] = {id:3, type:"yDNA", name:"AncestryDNA Paternal Lineage"};
      allDNAtestTypes[4] = {id:4, type:"mtDNA", name:"AncestryDNA Maternal Lineage"};
      allDNAtestTypes[6] = {id:6, type:"auDNA", name:"Family Tree DNA Family Finder"};
      allDNAtestTypes[7] = {id:7, type:"mtDNA", name:"Family Tree DNA mtDNA"};
      allDNAtestTypes[8] = {id:8, type:"yDNA", name:"Family Tree DNA yDNA"};
      allDNAtestTypes[39] = {id:9, type:"auDNA", name:"Other auDNA"};
      allDNAtestTypes[30] = {id:10, type:"mtDNA", name:"Other mtDNA"};
      allDNAtestTypes[31] = {id:11, type:"yDNA", name:"Other yDNA"};
      allDNAtestTypes[12] = {id:12, type:"auDNA", name:"MyHeritage DNA"};
      allDNAtestTypes[13] = {id:13, type:"auDNA", name:"Living DNA"};

var appDNAtestTypes = [
      {id2:1, idTag:"1", type:"auDNA", name:"23andMe - auDNA"},
      {id2:2, idTag:"2", type:"auDNA", name:"AncestryDNA - auDNA"} , 
      {id2:6, idTag:"6", type:"auDNA", name:"Family Tree DNA - Family Finder  - auDNA"} , 
      {id2:40, idTag:"40", type:"auDNA", name:"GEDmatch - auDNA"} , 
      {id2:13, idTag:"13", type:"auDNA", name:"Living DNA - auDNA"},  
      {id2:12, idTag:"12", type:"auDNA", name:"MyHeritage DNA - auDNA"} , 
      {id2:9, idTag:"9", type:"auDNA", name:"Other auDNA"} , 
      {id2:-1, idTag:"", type:"mtDNA", name:"-"} , 
      {id2:4, idTag:"4", type:"mtDNA", name:"AncestryDNA Maternal Lineage - mtDNA"} , 
      {id2:7, idTag:"7", type:"mtDNA", name:"Family Tree DNA - Full Sequence - mtDNA"} , 
      {id2:41, idTag:"41", type:"mtDNA", name:"mitoYDNA - mtDNA"} , 
      {id2:10, idTag:"10", type:"mtDNA", name:"Other mtDNA"} , 
      {id2:-2, idTag:"", type:"yDNA", name:"-"} , 
      {id2:3, idTag:"3", type:"yDNA", name:"AncestryDNA Paternal Lineage - Y DNA"} , 
      {id2:8.1, idTag:"8a", type:"yDNA", name:"Family Tree DNA - 37 marker  - Y DNA"} , 
      {id2:8.2, idTag:"8b", type:"yDNA", name:"Family Tree DNA - 67 marker  - Y DNA"} , 
      {id2:8.3, idTag:"8c", type:"yDNA", name:"Family Tree DNA - 111 marker  - Y DNA"} , 
      {id2:8.8, idTag:"8h", type:"yDNA", name:"Family Tree DNA - BigY  - Y DNA"} , 
      {id2:42, idTag:"42", type:"yDNA", name:"mitoYDNA - Y DNA"} , 
      {id2:11, idTag:"11", type:"yDNA", name:"Other Y DNA"} , 
];      

var appDNAtestTypesByIDtag = {
      "1" : {id2:1, idTag:"1", type:"auDNA", name:"23andMe"},
      "2" : {id2:2, idTag:"2", type:"auDNA", name:"AncestryDNA"} , 
      "6" : {id2:6, idTag:"6", type:"auDNA", name:"Family Tree DNA - Family Finder "} , 
      "40" : {id2:40, idTag:"40", type:"auDNA", name:"GEDmatch"} , 
      "13" : {id2:13, idTag:"13", type:"auDNA", name:"Living DNA"},  
      "12" : {id2:12, idTag:"12", type:"auDNA", name:"MyHeritage DNA"} , 
      "9" : {id2:9, idTag:"9", type:"auDNA", name:"Other auDNA"} , 
      
      "4" : {id2:4, idTag:"4", type:"mtDNA", name:"AncestryDNA Maternal Lineage"} , 
      "7" : {id2:7, idTag:"7", type:"mtDNA", name:"Family Tree DNA - Full Sequence"} , 
      "41" : {id2:41, idTag:"41", type:"mtDNA", name:"mitoYDNA"} , 
      "10" : {id2:10, idTag:"10", type:"mtDNA", name:"Other mtDNA"} , 

      "3" : {id2:3, idTag:"3", type:"yDNA", name:"AncestryDNA Paternal Lineage"} , 
      "8a" : {id2:8.1, idTag:"8a", type:"yDNA", name:"Family Tree DNA - 37 marker "} , 
      "8b" : {id2:8.2, idTag:"8b", type:"yDNA", name:"Family Tree DNA - 67 marker "} , 
      "8c" : {id2:8.3, idTag:"8c", type:"yDNA", name:"Family Tree DNA - 111 marker "} , 
      "8h" : {id2:8.8, idTag:"8h", type:"yDNA", name:"Family Tree DNA - BigY "} , 
      "42" : {id2:42, idTag:"42", type:"yDNA", name:"mitoYDNA"} , 
      "11" : {id2:11, idTag:"11", type:"yDNA", name:"Other Y DNA"} , 
};      

var tempSVG = "";

var currentSelectedDNAtester = -1;
var currentSelectedAncestor = -1;

var currentSettings = { 
    FullPedigree : { nameFormat:"Full" , showDates:false, numGens:3, directionFormat:"NWNE", condense:false}, 
    SelectedPedigree:{directionFormat:"bottom"},
    SwapOrders : { 4 : {bottom:[]} , 7:{top:[], bottom:[]}, 10:{top:[], bottom:[]} }
  };

var currentDNAtestersTestsCrossMatrix = {};


var uniquePeoplePlacer = {};
var uniqueRowPlacer = {};
var uniqueConnectors = [];

var personPositions = {};
var theLog = {};

var testerOrderArray = [];


var foundFirstPersonForSelector = -1;

var numOfIndis = 0;
var numOfFams = 0;
var currentIndi = 0;
var currentFam = 0;
var inBirthMode = false;
var inDeathMode = false;
var inEventMode = false;
var selectorHTML = "<SELECT id=selectINDI style='width: 800px; border: 3px solid green;'><option value=-2>Click drop down to choose ROOT person:</option>";
var selectorHTMLByLastName = "<SELECT id=selectINDI style='width: 800px; border: 3px solid green;'><option value=-2>Click drop down to choose ROOT person:</option>";
var warningMsg = "";
var option4Selector = '';
var option4SelectorByLastName = '';
var firstOptionSelector = '';
var firstOptionSelectorByLastName = '';
var optionSelectorArray = [];
var optionSelectorArrayByLastName = [];
var previousPerp = "";
var previousPerpByLastName = "";

var currentPersonPopup = "";
var currentMatrixMatchPopup = "";

var currentNewAncestorAhnenNum = -1;
  
// var PeopleOnXTree = {};

// var XtreeBarWidth = 256;

  

// <a href="https://www.flaticon.com/free-icons/trash" title="trash icons">Trash icons created by Freepik - Flaticon</a>

function resetAllVariables() {

      peopleLoaderTracker = {ancestors:{},ancestors4NonWT:{},ancestors4WTtester:{},testers:{},matches:{},ancestors4gatewayDesc:{}};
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

      thePeopleList = {}; // key for each object in this list will be the WikiTree ID # for person (WTNum) - or - "O" + OtherID from "others" table in DB
      testerAhnentafels = []; // array of Ahnentafel arrays for each Tester ... using same index as currentMatrix.details.testerList 
      edgeAncestors = []; // list of ancestors that don't have an entry in thePeopleList (YET) ... if > 10 generations is required, then these are the peeps to retrieve next

      currentSelectedDNAtester = -1;
      currentSelectedAncestor = -1;



      currentDNAtestersTestsCrossMatrix = {};

      uniquePeoplePlacer = {};
      uniqueRowPlacer = {};
      uniqueConnectors = [];

      personPositions = {};

      testerOrderArray = [];


      foundFirstPersonForSelector = -1;

      numOfIndis = 0;
      numOfFams = 0;
      currentIndi = 0;
      currentFam = 0;
      inBirthMode = false;
      inDeathMode = false;
      inEventMode = false;

      previousPerp = "";
      previousPerpByLastName = "";

      currentPersonPopup = "";
      currentMatrixMatchPopup = "";
}

// TOUR variables 

var modeH1s = [
  "Home page / Dashboard" ,
  "Add DNA Tester",
  "Remove DNA Tester",
  "View DNA Tester - Full Pedigree",
  "View DNA Tester to Shared Ancestors only",
  "Add Shared Ancestor",
  "Remove Shared Ancestor",
  "View Shared Ancestors - ALL Ancestors' Paths to DNA Testers",
  "View Single Ancestor Path to DNA Testers",
  "Enter / Edit DNA match info between Testers",
  "View Full DNA Matrix showing connections among Testers and to Ancestors",
  "Adjust Settings"
];

var modeDetails = [
    "Depending on whether you have loaded a Matrix or not, the Home page/Dashboard will look different.<P><H2><B>(1) NO MATRIX LOADED</B></H2><BR/><IMG width=60% style='border:dashed blue;' src=/apps/clarke11007/pix/ggDNAmatrix/Tour0-HomeNotLoggedIn.png><BR>A Tour will be available (this Tour). As well, you'll see the standard options:<P><B>LOAD GG DNA Matrix</B><BR>All GG DNA Matrices are saved under your WikiTree ID will be listed here.<BR>If you have been given privileges to view/edit other GG DNA Matrices, those will also be listed after.<P><B>NEW GG DNA Matrix</B><UL><LI>Enter unique name for GG DNA Matrix</LI><LI>Set default privacy settings<UL><LI>public: viewable but not editable</LI><LI>private: only accessible to owner and WikiTreers given permissions</LI></UL></LI><LI>Optionally add links to FTDNA project(s) and/or Free Space Page(s)</LI><LI>Optionally add WikiTreeIDs for DNA Matrix project managers and contributors</LI><LI>Q: Add yourself as DNA Tester # 1 to project? (Yes/No)</LI></UL><P><H2><B>(2) GG DNA Matrix is Loaded</B></H2><BR><IMG width=30% style='float:left; border:dashed blue;' src=/apps/clarke11007/pix/ggDNAmatrix/Tour0-HomeLoggedIn.png>" +            
          "<B>QUICK LINKS:</B> for quick access to useful resources outside of this app<BR><BR>"+
          "<B>QUICK STATS:</B> list of key components - Testers / Shared Ancestors / DNA Matches - and option to  add / modify / remove<BR><BR>"+
          "<B>USERS:</B> list of WikiTree Members who have access to this GG DNA Matrix - administrators, contributors and viewers (add/modify/remove)<BR><BR>"+
          "<B>PROJECT SETTINGS:</B> Modify GG DNA Matrix parameters - name / settings / permissions<BR><BR>"+
          "<B>CLOSE MATRIX:</B> close this matrix and go back to the Load Matrix home page<BR>" ,
    "This function will always be available once a GG DNA Matrix has been selected.<P><B>Add a new DNA Tester to the GG DNA Matrix, and enter info about them.</B><BR/>The amount of information you have to add varies greatly depending on whether the DNA Tester is a WikiTree Member or not.<BR><BR>" +
    "<IMG width=30% valign=top style='border:dashed blue;' src=/apps/clarke11007/pix/ggDNAmatrix/Tour1-AddTesterWikiTree.png>&nbsp;&nbsp;<IMG width=40% style='border:dashed blue;' src=/apps/clarke11007/pix/ggDNAmatrix/Tour1-AddTesterNotWikiTree.png>"
    ,
    "This function is only available if you have at least 1 DNA Tester designated in the GG DNA Matrix.<P>Select the DNA Tester to remove.<BR>A confirmation pop-up will appear to make SURE that you're sure.<BR>Confirming that will remove the selected Tester from the list and future displays.<P>NOTE: If you only wish to HIDE the DNA Tester, but not remove their DNA Matches data,<BR>there will be that option given. (useful for simplifying displays)",
    "This function is only available if there is at least 1 DNA Tester.<P>View the Full Pedigree of a single DNA Tester, showing all of their ancestors, not just those shared with others in the GG DNA Matrix.",
    "This function is only available if there is at least 1 DNA Tester.<P>View all paths from a selected DNA Tester to all Shared Ancestors they descend from.",
    "This function will always be available once a GG DNA Matrix has been selected.<P>METHOD 1: Identify an Ancestor in the Pedigree of an existing DNA Tester to be marked as Shared.<P>METHOD 2: Add a new Shared Ancestor to the GG DNA Matrix, and enter info about them.<P>METHOD 3: Automatic selection: Once multiple DNA Testers are part of the GG DNA Matrix,<BR>any Ancestors that 2 or more Testers share in common will <BR><B>automatically</B> be added to the Shared Ancestors list.",
    "This function is only available if you have at least one Shared Ancestor designated in the GG DNA Matrix.<P>Select the Shared Ancestor to remove.<BR>A confirmation pop-up will appear to make SURE that you're sure.<BR>Confirming that will remove the selected Ancestor from the list and future displays.",
    "This function is only available if you have 1 or more DNA Testers and 2 or more Shared Ancestors.<P>This view will show all DNA Testers connected to all the Shared Ancestors in Family Tree style.<BR/>This can get VERY large, fairly quickly, so be warned.<BR>This view is also the foundational view used for the final option (Viewing all DNA Matches and connections).",
    "This function is only available if there is at least 1 DNA Tester and at least 1 Shared Ancestor.  <BR>It is only INTERESTING if there are multiple DNA Testers who share the same Ancestor.<P>A drop down list of all Shared Ancestors will be available.<P>All paths from the selected Shared Ancestor to all DNA Testers who descend from them will be displayed, <BR/>potentially multiple paths to DNA Testers who are connected in multiple ways<BR/> (from pedigree collapse).",
    "This is where the DNA Matches between DNA Testers are recorded and updated.<P><UL><LI>Choose a DNA Tester</LI><LI>A matrix of <B>Other DNA Testers</B> x <B>DNA Test Types</B> will appear</LI><LI>Choose a cell to populate, and enter info for that test.</LI><LI>Rinse, Lather, Repeat, until all matches for the DNA Tester are recorded.</LI><LI>Pick a different DNA Tester, and add their matches.<BR><I>Note: Some will be filled in because of the reciprocal nature of DNA Matches</I></LI></UL><P> OR ... some other type of Data Entry screen setup, designed by Mags ...",
    "This function is only available if you have 2 or more DNA Testers and at least 1 DNA Match entered into the GG DNA Matrix.<P>The default view will show all DNA Testers connected to all the Shared Ancestors in Family Tree style.<BR/>Layered on top of that display will be the connections BETWEEN the DNA Testers,<BR/>labelled with the appropriate match values<BR/><I>(cMs in the case of autosomal matches, GDs in terms of Y or mtDNA matches)</I>.<P><B>NEED SOME EXAMPLES FROM MAGS HERE ...</B>",
    "This function is always available.<P>Click on the Settings Gear to adjust settings for this GG DNA Matrix,<BR>for example - Privacy settings (how you wish to hide/show details about Living people)"
  ];
