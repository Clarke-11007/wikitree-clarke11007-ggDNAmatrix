<?php

session_start();
$_SESSION['app'] = "WikiTree"; // say something to initialize session
date_default_timezone_set('UTC');

// This app is built originally on the WikiApp framework used by Greg Clarke for his standalone apps
// First thing: Need to identify a unique $app ID that can be used henceforth in variable names and function calls
$app = "ggDNAmatrix"; 


?>
<html>
<head>
<meta charset="utf-8" />
	<TITLE>Loading...</TITLE>
	<LINK REL="stylesheet" TYPE="text/css" HREF="../css/ggDNAmatrix.css"/>
	<LINK REL="stylesheet" TYPE="text/css" HREF="../css/treeapp-tabs.css"/>
	<LINK REL="stylesheet" TYPE="text/css" HREF="../css/base.css"/>
	<LINK REL="stylesheet" TYPE="text/css" HREF="../WTapps.css"/>

<!-- <style>
/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
	-webkit-appearance: none;
	margin: 0;
}

/* Firefox */
input[type=number] {
	-moz-appearance: textfield;
}

textarea {
  box-sizing: border-box; /* Solution 1: To fix the border issue */
  float: center; /* Solution 2 : Float to fix the height issue */
  padding: 0;
}
</style>
 -->

<!-- Load JQuery and default WikiTree js -->
<script src="//ajax.googleapis.com/ajax/libs/jquery/1.10.2/jquery.min.js"></script>
<script src="/apps/jquery.cookie.js"></script>
<!-- <script src="/apps/wikitree.js"></script>  replaced by WikiTreeAuthGPC.js  -->
<script src="/apps/clarke11007/wikitree.js"></script>
<script src="../js/WikiTreeAuthGPC.js"></script>

<script src="../js/globalVars.js"></script>



<!-- Load GG DNA Matrix specific JavaScript  -->
<!-- * Custom Variables (to customize WikiApp framework) -->
<script src="../js/customVars_ggDNAmatrix.js"></script>

<!-- * Global Variables used throughout the GG DNA Matrix app -->
<script src="../js/ggDNAmatrix/ggDNAglobals.js"></script>

<!-- * single Custom Functions JS file is NOW SPREAD OVER MULTIPLE FILES -->
<!-- <script src="../js/customFns_ggDNAmatrix.js"></script> -->
<script src="../js/ggDNAmatrix/ggDNAcoreFns.js"></script>

<script src="../js/ggDNAmatrix/ggDNAtesters.js"></script>
<script src="../js/ggDNAmatrix/ggDNAancestors.js"></script>
<script src="../js/ggDNAmatrix/ggDNAmatches.js"></script>
<script src="../js/ggDNAmatrix/ggDNAdrawing.js"></script>
<script src="../js/ggDNAmatrix/ggDNAlists.js"></script>
<script src="../js/ggDNAmatrix/ggDNAsettings.js"></script>


<!-- Core files from the WikiApp framework -->
<script src="../js/WikiAppFunctions.js"></script>
<script src="../js/WikiDataFunctions.js"></script>
<script src="../js/WikiDisplayFunctions.js"></script>
<script src="../js/dnaTestComparatorFunctions.js"></script>

<script src="https://wikitree.com/skins/wikitree/dnaTestComparatorX.js+jquery.auto-complete.min.js,q2.pagespeed.jc.YuFfRiQFxB.js"></script>
<style>#dnaTestComparator{display:none;position:fixed;bottom:10px;right:10px;width:200px;height:200px;overflow:auto;background:#fff;border:3px solid #f2b600;padding:10px;color:#000;overflow:hidden;-webkit-border-radius:1em;-moz-border-radius:1em;border-radius:1em}#dtcCloser{color:#060;cursor:pointer;color:#060;float:right}#dtcStatus{clear:both;float:left;color:#a00000;display:hidden}.dtcAddTest{color:#060;text-decoration:underline;outline:0}.dtcAddTest:hover{text-decoration:none;background:#ffe270;cursor:pointer}.dtcAddTest:active{color:#8ec641;text-decoration:none}.dtcTestSection{margin-top:10px}.dtcTestSection:first{margin-top:0}.dtcTestTitle{font-weight:bold;font-size:110%;float:left}.dtcTestButton{float:right;margin:10px;color:#fff;background:#25422d;border:0;outline:none;cursor:pointer;text-align:center;padding:7px 15px;font-size:.9em;text-transform:uppercase;-moz-border-radius:5px;-webkit-border-radius:5px;border-radius:5px;font-weight:normal;text-decoration:none!important;line-height:normal}.dtcTestButton:hover,dtcTestButton:hover,input[type="submit"]:hover,input[type="reset"]:hover,input[type="button"]:hover{color:#fff;background:#8ec641}.dtcTestButton:active,dtcTestButton:active,input[type="submit"]:active,input[type="reset"]:active,input[type="button"]:active{position:relative;top:1px;color:#fff}.dtcTestList{list-style-type:none;margin:0;padding:0;clear:left}.dtcTestList li{display:inline-block;float:left;margin:1px;background-color:#fff;color:#000;border:1px solid #060;padding:2px}.dtcTestList li:first{clear:left;margin-left:5px}.dtcTestList li .selected{background-color:#00f;color:#fff}.dtcRemoveTestButton{cursor:pointer;float:left;margin-right:2px;font-size:50%}.dtcManualPlaceholder{display:none}#dtcManualSection{display:none}#dtcCloseManualButton{cursor:pointer;float:left;margin-right:2px;font-size:50%}#dtcHelpButton{position:absolute;bottom:5px;right:5px}#dtcSectionButtonBox{position:absolute;bottom:5px;left:5px}.dtcSectionButton{float:left}</style>


<!--  READY FUNCTION and LOGIN FUNCTIONS -->
<script type="text/javascript">

	// import WikiTreeAuth from '../js/WikiTreeAuth.js'

	var API_URL = 'https://api.wikitree.com/api.php';
	var isLoggedIn = false;

	var rowsOfGEDcom = [];
	var showDebugMsgs = false;

	function gotoGEDcom() {		
		window.open("ggDNAmatrix.html");
	}

	function condLog(msg) {
		if (showDebugMsgs) {
			console.log(msg);
		}
	}

	async function retrieveFromSQL(SQLpseudoCmd = "BeginNow", parameters = [] ) {
	 		let theURL = "https://uptergrove.com/GGdnaMatrix/GGdnaMatrixUpdater.php?action=" + SQLpseudoCmd;
	 		for (var i = 0; i < parameters.length; i++) {
	 			theURL += "&" + ( parameters[i] );
	 		}
	 		console.log({currentUserWikiTreeProfile});

	 		if (currentUserWikiTreeProfile && currentUserWikiTreeProfile.Id > 0){
	 		 		theURL += "&adminWTNum=" + currentUserWikiTreeProfile.Id;
	 		}

	    console.log("SQL command - and subsequent FETCH: ", theURL);

			const myInit = {
				  method: 'POST',
				  mode: 'cors',
				  cache: 'default'
				};
			const response = await fetch(theURL, myInit);

			let data;
	        try {
	            data = await response.json();
	            console.log("RESPONSE:", data);
	            return data; 
	         } catch (error) {
	            if (error.name == "SyntaxError") {
	            	console.log({error});
	            } else if (error.name !== "AbortError") {
	                console.error("Error when fetching Uptergrove:", error);
	            } else {
	                // return [true, null];
	            }
	        }
     
  }

  async function loadSingleProfileFromWikiTree(WTID = "Clarke-11007") {
			console.log("LOAD PROFILES FOR WikiTreeProfile", WTID);

			url = `https://api.wikitree.com/api.php?appId=ggDNA&action=getPeople&resolveRedirect=1&fields=Id,Name,RealName,LastNameAtBirth,Derived.BirthNamePrivate,Derived.ShortName,LastNameCurrent,Derived.LongNamePrivate&keys=` + WTID;// wikitree.session.user_id;
			// url = `https://api.wikitree.com/api.php?appId=ggDNA&action=getProfile&resolveRedirect=1&fields=Id,Name,RealName,LastNameAtBirth,Derived.BirthNamePrivate&key=` + WTID;// wikitree.session.user_id;
	        // console.log(url);
	        this.cancelFetchController = new AbortController();
	        const theResponse = await fetch(url, { signal: this.cancelFetchController.signal });
	        let theData4WikiTreeProfile;
	        try {
	            theData4WikiTreeProfile = await theResponse.json();
	            // console.log("GOT THE DATA HERE FOR THE PROFILES IN PROGRESS !!!!");
	            console.log(theData4WikiTreeProfile);
	            let thisWTnum = theData4WikiTreeProfile[0].resultByKey[WTID].Id;
	            thisWikiTreeProfile = theData4WikiTreeProfile[0].people[thisWTnum];

	            if (!thisWikiTreeProfile) {
	            	// NO SUCH profile because there is a private person here
	            	thisWikiTreeProfile = {RealName:"Private",LastNameAtBirth:"Person",BirthNamePrivate:"Private Person",Name:WTID, Id:thisWTnum};
  	            document.getElementById("welcomeFullName").innerText = "Private Person";
		            return thisWikiTreeProfile;
	            } else {
	              // currentUserWikiTreeProfile = theData4WikiTreeProfile[0].people[thisWTnum];
  	            if (thisWikiTreeProfile.RealName && thisWikiTreeProfile.RealName > "") {
  	            	document.getElementById("welcomeFullName").innerText = thisWikiTreeProfile.RealName + " " + thisWikiTreeProfile.LastNameAtBirth;
  	            } else {
  	            	document.getElementById("welcomeFullName").innerText = thisWikiTreeProfile.BirthNamePrivate;
  	            }
  
  	            return thisWikiTreeProfile;
  	          }
	            // document.getElementById("welcomeWikiTreeID").innerText = thisWikiTreeProfile.Name;

	        } catch (error) {
	            if (error.name !== "AbortError") {
	               console.log("Error when fetching WikiTreeProfile:", error);
	  	            // document.getElementById("welcomeFullName").innerText = "You !";
		            	// document.getElementById("welcomeWikiTreeID").innerText = WTID;
		            	thisWikiTreeProfile = {RealName:"Private",LastNameAtBirth:"Person",BirthNamePrivate:"Private Person",Name:WTID, Id:-1}
		            	if (WTID == wikitree.session.user_name) {
		            		thisWikiTreeProfile.Id = wikitree.session.user_id;
		            	}

	            } else {
	            		if (WTID == wikitree.session.user_name) {
	            			thisWikiTreeProfile = {RealName:"Private",LastNameAtBirth:"Person",BirthNamePrivate:"Private Person",Name:WTID, Id:wikitree.session.user_id};
		            		return thisWikiTreeProfile;
		            	}
	                return [true, null];
	            }
	        }  

		}

		

		async function loadInfoFromWikiTree(action = 'getPeople', keys = "Clarke-11007", requestType = 'person') {
				console.log("LOAD INFO from WikiTree", {action}, {keys}, {requestType});

				let fieldList = "Id,Name,RealName,LastNameAtBirth,Derived.BirthNamePrivate,Derived.ShortName,LastNameCurrent,Derived.LongNamePrivate,Gender,BirthDate,BirthLocation,BirthDateDecade,IsLiving,DeathDate,DeathLocation,Photo";
				url = `https://api.wikitree.com/api.php?appId=ggDNA&action=` + action + `&resolveRedirect=1&fields=` + fieldList + `&keys=` + keys;// wikitree.session.user_id;

				if (requestType == "DNAtests") {
					url = `https://api.wikitree.com/api.php?appId=ggDNA&action=` + action + `&resolveRedirect=1` + `&key=` + keys;// wikitree.session.user_id;
				} else if (requestType == "ancestors" || requestType == "ancestors4NonWT" || requestType == "ancestors4WTtester" || requestType == "ancestors4gatewayDesc") {
					// peopleLoaderTracker = {ancestors:{},testers:{},matches:{},gateways:{}};
					peopleLoaderTracker[requestType] [ keys ] = {loading:true};
					fieldList += ",Mother,Father";
					let ancestorsCritera = "&ancestors=10";
					if (requestType == "ancestors4gatewayDesc") {
							ancestorsCritera = "&ancestors=3";
					}
					url = `https://api.wikitree.com/api.php?appId=ggDNA&action=` + action + `&resolveRedirect=1&fields=` + fieldList + ancestorsCritera + `&keys=` + keys;// wikitree.session.user_id;
				}


	      // console.log(url);

	        this.cancelFetchController = new AbortController();
	        const theResponse = await fetch(url, { signal: this.cancelFetchController.signal });
	        let theDataFromWikiTree;
	        try {
	            theDataFromWikiTree = await theResponse.json();
	            // console.log("GOT THE DATA HERE FOR THE PROFILES IN PROGRESS !!!!");
	            console.log(theDataFromWikiTree);

	            if (requestType == "person") {
	            	let thisID = theDataFromWikiTree[0].resultByKey[keys].Id;
	            	console.log({thisID});
	            	console.log(theDataFromWikiTree[0].people[thisID]);
	            	if (theDataFromWikiTree[0].people[thisID] == undefined) {
	            		console.log("inside the UNDEFINED if stmt");
	            		// PRIVATE PERSON  returned only a -1
	            		// so let's send back a private person record
	            		let thisWikiTreeProfile = {RealName:"Private",LastNameAtBirth:"Person",BirthNamePrivate:"Private Person",Name:keys, Id:thisID};
	            		let theDataFromWikiTreeV2 = [{people:{}, resultByKey:theDataFromWikiTree[0].resultByKey}];
	            		theDataFromWikiTreeV2[0].people[ 1.0 * thisID] = thisWikiTreeProfile;
	            		console.log({theDataFromWikiTreeV2});
		            	return theDataFromWikiTreeV2;
	            	}
	            }
	            
	            if (requestType == "ancestors") { 
	            	updateTestersAncestors( keys, theDataFromWikiTree);
	            } else if (requestType == "ancestors4WTtester") { 
	            	updateWTtesterAncestors( keys, theDataFromWikiTree);
	            }

	            return theDataFromWikiTree;
	            // document.getElementById("welcomeWikiTreeID").innerText = thisWikiTreeProfile.Name;

	        } catch (error) {
	            if (error.name !== "AbortError") {
	               console.error("Error when fetching WikiTreeProfile:", error);	  	            

	            } else {
	                return [true, null];
	            }
	        }  

		}



	var openFile = function(event) {
      console.log("OPEN FILE button PRESSED !!!");
      var input = event.target;

      // RESET the COLLECTIONS
      PeopleCollection = [];
      FamilyCollection = [];
      rowsOfGEDcom = [];


      var reader = new FileReader();
      reader.onload = function(){
        var text = reader.result;
        var node = document.getElementById('GEDcomParmsDIV');
        var IndiDIV = document.getElementById('Individuals');

        // node.innerText = text;
        console.log(reader.result.substring(0, 200));

        rowsOfGEDcom = text.split('\n');

      
	    };
	    reader.readAsText(input.files[0]);
	     // ADD input.files[0] to a NEWLY CREATED SPAN for GEDcomFileName
	    if (document.getElementById("GEDcomFileName") && input.files[0]) {
	    		document.getElementById("GEDcomFileName").innerHTML = "Filename: " + input.files[0].name + "<br>" + "Last Modified: " + input.files[0].lastModifiedDate;
	    		console.log(input.files[0]);
	  	}

    }

  
  function doWikiTreeCheckLogin (opts){
		console.log({opts});
		var self = wikitree.session;
		console.log({self});

		if (opts && opts.user_id) { self.user_id = opts.user_id; }
		if (opts && opts.user_name) { self.user_name = opts.user_name; }

		console.log("do 'login' for checkLogin() with user_id = "+self.user_id);
		var request = $.ajax({
			url: wikitree.API_URL,
			crossDomain: true,
			xhrFields: { withCredentials: true },
			type: 'POST',			
			dataType: 'json',
			data: { 'action': 'clientLogin', 'user_id': self.user_id, 'appId':'checkLogin4ClarkeApps' },	

			// Local success handling to set our cookies.
			success: function(data) { 
			console.log("returned data = ");
			console.log(data);
				if (data.login.result == self.user_id) { 
					$.cookie('wikitree_wtb_UserID', self.user_id, { path: '/' } );
					$.cookie('wikitree_wtb_UserName', self.user_name, { path: '/' } );
					self.loggedIn = true;
				} else { 
					$.cookie('wikitree_wtb_UserID', '');
					$.cookie('wikitree_wtb_UserName', '');
					self.loggedIn = false;
				}
			}, 
			error: function(xhr, status) { 
				$.cookie('wikitree_wtb_UserID', '');
				$.cookie('wikitree_wtb_UserName', '');
				self.loggedIn = false;
			}
		});

		return request.promise();

	}
		
      

 
	$(document).ready(function(){ 
		$('.ebWBE').hide(); 
		console.log("READY");
		let theNeedLoginDIV = document.getElementById("needs_login");
		let theOldLoginDIV = document.getElementById("need_login");
		console.log("Initially: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
		showDebugMsgs = (gup("debug") == "Y");
		let theAuthCode = gup("authcode");

		console.log("Showing DEBUG  / AuthCode messages = ", showDebugMsgs, theAuthCode);
		if (theAuthCode > "") {
			let cookies = document.cookie;
			let lastFind = -1;
			while (cookies.indexOf("WikiTreeAPI_userid", lastFind + 1) > -1) {
				let whereThisIDStarts = cookies.indexOf("WikiTreeAPI_userid", lastFind + 1);
				let whereThisIDEnds = cookies.indexOf(";", whereThisIDStarts);
				let thisID = cookies.substring(whereThisIDStarts,whereThisIDEnds);
				console.log(whereThisIDStarts, whereThisIDEnds, thisID);
				lastFind = whereThisIDEnds;
			}

		}

			$(document).keyup(function(e) {
		     if (e.key === "Escape") { // escape key maps to keycode `27`
		        console.log("ESCAPE NOW!!!");
		        // escapeFunction();
		        closeRecentFloater();
		    } else {
		    	isUp(e.key);
		    }
		});

		
		$('.ebWBE').hide(); 
		wikitree.init({});
		$('.ebWBE').hide(); 
		document.title = lilAppName;
		headerMenuArray[0][3] = "https://api.wikitree.com/api.php?appId=ggDNA&action=clientLogin&returnURL=https://apps.wikitree.com/apps/clarke11007/apps/ggDNAmatrix.php";

		// SWAP the My WikiTree menu options around
		headerMenuArray[1][6][0] = headerMenuArray[1][6][3];
		headerMenuArray[1][6][1] = headerMenuArray[1][6][2];
		headerMenuArray[1][6][2] = [" ", "none", "", "", ""];
		headerMenuArray[1][6][3] = headerMenuArray[1][6][4];
		headerMenuArray[1][6].splice(4);

		// Tweak the wording of the first two items
		headerMenuArray[1][6][0][0] = "My Profile (" + wikitree.session.user_name + ")";
		headerMenuArray[1][6][1][0] = "My Nav Page";

		// <div id="appNameAtTop" style="display:inline-block;"><H1 id=H1inBigHeader>GG DNA Matrix</H1></div>

		// console.log({headerMenuArray});
		//alert("Init done");

		console.log("Before CheckLogin: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
						$('#needs_login').hide();
		console.log("Just Before CheckLogin: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);

		// wikitree.session.checkLogin({})

		// await login();
		// doWikiTreeCheckLogin({})
		login()
				.then(function(data) { 
					wikitree.session.loggedIn = thisUserIsLoggedIn;
					wikitree.session.user_name = getUserName();
					wikitree.session.user_id = getUserId();
					$('.ebWBE').hide(); 
					// alert("in checkLogin");
						console.log("If Logged in 0: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
						$('#needs_login').hide();

					if (wikitree.session.loggedIn) { 
						console.log("If Logged in 1: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
						$('#needs_login').hide();
						console.log("If Logged in 2: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);

						/* We're already logged in and have a valid session. */
						// alert("Logged In @ " + wikitree.session.user_name);
						isLoggedIn = true;
						buildMenus();
						swapHeader("bigOnly");
						$('#loadingNowDIV').hide();
						$('#need_login').hide();
						// document.TheForm.Person1.value = wikitree.session.user_name;
						// document.TheForm.WikiTreeUserName.value = wikitree.session.user_name;
						// $('#logged_in').show();
					} 
					else { 
						/* We're not yet logged in, but maybe we've been returned-to with an auth-code */
						// alert ("Not logged in yet - in process");
						console.log("Else (not Logged in) 1: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
						var x = window.location.href.split('?');
						var queryParams = new URLSearchParams( x[1] );
						if (queryParams.has('authcode')) { 
							console.log("Else (has authcode) 1: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
							var authcode = queryParams.get('authcode');
							wikitree.session.clientLogin( {'authcode': authcode}  )
								.then(function(data) {
									if (wikitree.session.loggedIn) { 
										$('#needs_login').hide();
										$('#loadingNowDIV').hide();
										/* If the auth-code was good, redirect back to ourselves without the authcode in the URL (don't want it bookmarked, etc). */
										window.location = 'ggDNAmatrix.php';
									}
									else { 
										$('#loadingNowDIV').hide();
										$('#needs_login').show();
										$('.ebWBE').hide(); // HIDE the "enabled by Wikitree Browser Extension" message underneath the logo in top left
										// $('#logged_in').hide();
									}
								});
							console.log("Else (has authcode) 1: theNeedLoginDIV display is:", theNeedLoginDIV.style.display);
						} else { 
							// alert ("NOT logged at all!!");

							$('#loadingNowDIV').hide();
							$('#needs_login').show();
							$('#theBlobTable').hide();
										$('.ebWBE').hide(); // HIDE the "enabled by Wikitree Browser Extension" message underneath the logo in top left
							// $('#logged_in').hide();
						}
					}
				});
			//alert ("After session.checkLogin");

		$('.ebWBE').hide();  // HIDE the "enabled by Wikitree Browser Extension" message underneath the logo in top left

		buildMenus();
		swapHeader("bigOnly");
		

		WikiTree_UserName1 = gup("id");
		if (WikiTree_UserName1 == 'na' && wikitree.session.user_name && wikitree.session.user_name > "") {
			WikiTree_UserName1 = wikitree.session.user_name;
			WikiTree_UserID1 = wikitree.session.user_id;
		}
		// alert ("Let's start investigating " + WikiTree_UserName1);
		if (WikiTree_UserName1 == 'na' || WikiTree_UserName1 == 'NA' || alwaysStartWithEntryForm === true) {
			getInitialParameters();
		// } else {
			// loadInitialRecords();
		}

		loadSingleProfileFromWikiTree(WikiTree_UserName1);
		$('.ebWBE').hide();
	});

	function makeCompareLinksActiveForDTC() {
			$('.dtcAddTest').click(function(){dtcAddTest($(this));}); 
	}
			// console.log("Activating the Compare Links now ...");

	function copyDataText (widget) {
            navigator.clipboard.writeText(widget.getAttribute("data-copy-text"));
      // console.log("copyDataText:", widget, widget.getAttribute("data-copy-text"));
  };

  function showHiddenAdminLoginDIV() {
  	if (document.getElementById("adminLoginDIV").style.display == "none") {
  		document.getElementById("adminLoginDIV").style.display = "revert";
  	} else {
  		document.getElementById("adminLoginDIV").style.display = "none";
  	}
  }


</script>






<meta name="viewport" content="width=device-width, user-scalable=no" />
</head>
<body id=theBODY>
	<!-- SETUP BASIC STRUCTURE of APP in HTML then let JavaScript tweak it as it goes along -->
	<!-- TOP part of App is inside the WRAPPER and floats above the chart -->
	<div id=theHeaderWrapper class="wrapper" itemprop="mainEntity" itemscope itemtype="https://schema.org/Person" itemtype="http://historical-data.org/Person.html">
				<div id="header"></div>
				

				<div id=otherHeaderStuff style="display:none;">
					<TABLE id=TABLEinBigHeader valign=top align=center width=100%>
					</TABLE>
				</div>

	</div>
	
	
	<BR>


<div id=bigContainerDIV align="left" style='margin-left:50px;'>

        


	<div id="settingsPod" draggable=true class="ui-draggable ui-draggable-handle popup pop-up" style="display: none; position:absolute ; left:500px; width: fit-content; background-color: aliceblue; border: 4px solid darkgreen; border-radius: 15px; padding: 15px;"><span style="color:red; position:absolute; top:-0.2em; right:-0.0em; cursor:pointer;"><a onclick="toggleDIV('settingsPod');"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2ZM15.36 14.3C15.65 14.59 15.65 15.07 15.36 15.36C15.21 15.51 15.02 15.58 14.83 15.58C14.64 15.58 14.45 15.51 14.3 15.36L12 13.06L9.7 15.36C9.55 15.51 9.36 15.58 9.17 15.58C8.98 15.58 8.79 15.51 8.64 15.36C8.35 15.07 8.35 14.59 8.64 14.3L10.94 12L8.64 9.7C8.35 9.41 8.35 8.93 8.64 8.64C8.93 8.35 9.41 8.35 9.7 8.64L12 10.94L14.3 8.64C14.59 8.35 15.07 8.35 15.36 8.64C15.65 8.93 15.65 9.41 15.36 9.7L13.06 12L15.36 14.3Z" fill="red"></path>
        </svg></a></span><ul class="treeapp-tabs"><li onclick="setActiveTab('privacy');" id="privacy-tab" class=" current">Privacy</li><li  onclick="setActiveTab('display');" id="display-tab" class="">Display</li> </ul><!-- </ul></ul> -->

        <div id="privacy-panel" style="display: block;"><!-- <label class="subsectionSelector" style="display: none;">Subsection: 
        	<select><option value="Rules">Privacy Rules</option></select></label> -->
        	<div class="subsectionsContainer">
        		<div class="subsectionPanel">
        		 <div>
        		  <TABLE>

							<tr>
				        	<td colspan="2" style="padding: 5px; background-color: white;border-color: beige;" align=center valign=top>
				        		 <P align=left><label id=privacySettingLabelFull><input type=radio id=privacyRadio1 name=privacySettingLiving value='Full' checked onclick='updatePrivacySetting(0, true);' >Display all Names </label><br/>
				        <br/><label id=privacySettingLabelFN><input type=radio id=privacyRadio2 name=privacySettingLiving value='FN'  onclick='updatePrivacySetting(1, true);' >Living people: First Names only  </label>
				        <br/><label id=privacySettingLabelLN><input type=radio id=privacyRadio3 name=privacySettingLiving value='LN'  onclick='updatePrivacySetting(2, true);' >Living people: Last Names only  </label>
				        <br/><label id=privacySettingLabelABC><input type=radio id=privacyRadio4 name=privacySettingLiving value='ABC'  onclick='updatePrivacySetting(3, true);' >Living people: Initials only  </label>
				        <br/><label id=privacySettingLabelLiving><input type=radio id=privacyRadio5 name=privacySettingLiving value='Living'  onclick='updatePrivacySetting(4, true);' >Living people: 'Living'  </label>
				        <br/>
				        <br/><label id=privacySettingLabelDates><input type=checkBox id=privacyShowLivingDates name=privacyShowLivingDates value='showDates' checked onclick='updatePrivacySetting(5,true);'  >Show Dates for Living people  </label>
				        <br/><label id=privacySettingLabelPlaces><input type=checkBox id=privacyShowLivingPlaces name=privacyShowLivingPlaces value='showPlaces' checked onclick='updatePrivacySetting(6,true);'  >Show Places for Living people  </label>
				        	</td>
        			</tr>
      			  </TABLE>
        		 </div>
        		</div>
        	</div>
        </div>

        <div id="display-panel" style="display: none;"><!-- <label class="subsectionSelector" style="display: none;">Subsection: <select><option value="Rules">Privacy Rules</option></select></label> -->
        	<div class="subsectionsContainer">
        		<div class="subsectionPanel">
        		 <div>
        		  <TABLE>

							<tr>
				        	<td colspan="2" style="padding: 5px; background-color: white;border-color: beige;" align=left valign=top>
				        		<label><input type=radio id=displayNameSettingsRadio0 name=displaySettingNames checked value='LNAB'  onclick='updateDisplaySetting(0, true);' > First Name  LNAB  </label>
				        		<br/><label><input type=radio id=displayNameSettingsRadio1 name=displaySettingNames value='CLN'  onclick='updateDisplaySetting(1, true);' > First Name (LNAB) CurrentLastName  </label>
				        		<br/><label><input type=radio id=displayNameSettingsRadio2 name=displaySettingNames value='Long'  onclick='updateDisplaySetting(2, true);' > First Name  Intials (LNAB) CurrentLastName</label>
				        
				        		 <P align=left><label><input type=checkbox id=displayAllCapsLNAME name=displayAllCapsLNAME value=1 onclick='updateDisplaySetting(3, true);' >Display Last Names in ALL CAPS</label><br/><br/>
				        	
				        		<button style='display:none;' class='small bkgdOrange' id=showHiddenAdminLoginDIVbutton onclick=showHiddenAdminLoginDIV();>*</button>

				        	</td>
        			</tr>        			
      			</TABLE>
        	 </div>
        	</div>
        </div>
       </div>

        </div>

      

<div id=ggDNAmatrixExplainer>
	

  
</div>

	

  
</div>

<div id="theTourDIV" style="display: none; width:1220px; background-color: white; white;border: 20px darkgreen solid;border-radius: 20px;">
	<P align=right style="line-height: 0;margin-right: -20px;margin-top: -6px;"> <SPAN align=right onclick="endTour();" style="color:white; background-color: red; font-size: 24px">&nbsp;x&nbsp;</SPAN></P>
<H1>Enjoy your Tour of the <B>Genetic Genealogy DNA Matrix</B> app!</H1><H3 style="color:blue;">Click on an icon below for a description of its function in the app.</H3><BR>
		<table id="TABLEinTOUR" valign="top" align="center" width="100%"><tbody><tr><td id="LeftmostTD" align="left" width="">&nbsp;<span id="displayLabelspan">&nbsp;<font color="black">   Home:</font>&nbsp;</span><span id="tourModespan">&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode0" name="toggleMode" value="0" checked="" onclick="toggleMode4Tour('toggleMode0');"> <img id="tourMode0Img" src="https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/houseTrue.png" style="cursor:pointer;"></label></span><span id="spacer1span">&nbsp; &nbsp;</span></td><td id="TesterTD" align="left"><span id="displayLabelspan">&nbsp;<font color="black">   Tester:</font>&nbsp;</span><span id="tourModespan">&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode1" name="toggleMode" value="1" checked="" onclick="toggleMode4Tour('toggleMode1');"> <img id="tourMode1Img" src="../pix/ggDNAmatrix/plus.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode2" name="toggleMode" value="2" onclick="toggleMode4Tour('toggleMode2');"> <img id="tourMode2Img" src="../pix/ggDNAmatrix/minus.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode3" name="toggleMode" value="3" onclick="toggleMode4Tour('toggleMode3');"> <img id="tourMode3Img" src="../pix/ggDNAmatrix/testerPedigree.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode4" name="toggleMode" value="4" onclick="toggleMode4Tour('toggleMode4');"> <img id="tourMode4Img" src="../pix/ggDNAmatrix/testerCompact.png" style="cursor:pointer;"></label></span><span id="spacer1span">&nbsp; &nbsp;</span></td><td id="AncestorTD" align="left"><span id="displayLabelspan">&nbsp;<font color="black">   Ancestor:</font>&nbsp;</span><span id="tourModespan">&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode5" name="toggleMode" value="5" checked="" onclick="toggleMode4Tour('toggleMode5');"> <img id="tourMode5Img" src="../pix/ggDNAmatrix/plus.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode6" name="toggleMode" value="6" onclick="toggleMode4Tour('toggleMode6');"> <img id="tourMode6Img" src="../pix/ggDNAmatrix/minus.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode7" name="toggleMode" value="7" onclick="toggleMode4Tour('toggleMode7');"> <img id="tourMode7Img" src="../pix/ggDNAmatrix/allAncs.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode8" name="toggleMode" value="8" onclick="toggleMode4Tour('toggleMode8');"> <img id="tourMode8Img" src="../pix/ggDNAmatrix/oneAnc.png" style="cursor:pointer;"></label></span><span id="spacer1span">&nbsp; &nbsp;</span></td><td id="DNATD" align="left"><span id="displayLabelspan">&nbsp;<font color="black">   DNA:</font>&nbsp;</span><span id="tourModespan">&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode9" name="toggleMode" value="9" checked="" onclick="toggleMode4Tour('toggleMode9');"> <img id="tourMode9Img" src="../pix/ggDNAmatrix/dnaEntry.png" style="cursor:pointer;"></label>&nbsp;<label><input style="appearance:none;" type="radio" id="tourMode10" name="toggleMode" value="10" onclick="toggleMode4Tour('toggleMode10');"> <img id="tourMode10Img" src="../pix/ggDNAmatrix/dnaMatrixBig.png" style="cursor:pointer;"></label></span><span id="spacer1span">&nbsp; &nbsp;</span></td><td id="SettingsTD" align="right"><span id="spacer2span">&nbsp;<font color="white">WWWW</font>&nbsp;</span>&nbsp;<a id="SETTINGSdivAtagCLICK4Tour" class="noUnderline" style="cursor:pointer;" onclick="toggleMode4Tour('toggleMode11');"><img width=40px id="tourMode11Img" src="../pix/ggDNAmatrix/settings.png" style="cursor:pointer;"></a>&nbsp;&nbsp;</td></tr> </tbody></table> <HR>
		<DIV id=TourDetails></DIV>
	</div>





<div id="loadingNowDIV" align=center  style="display:block; background-color:yellow">
	<H1><B>Currently loading app ....</B></H1><BR><BR>Please hold ...</BR></BR><I>(Thank you for your patience!)</I>
</div>
<div id="need_login" align=center  style="display:none; background-color:yellow; color:yellow;"> GOTCHA! <span id=welcomeFullName style="display:none; background-color:yellow; color:yellow;"></span></div>
<div id="needs_login" align=center  style="display:none; background-color:lime">
		
	<BR/>&nbsp;
	  <p>You are NOT currently logged in to apps.wikitree.com.<br/>
	  	To access the data in your Family Tree, you need to login.<br><br>
	 Login with the same information that you use for WikiTree.
	    <form action="https://api.wikitree.com/api.php" method="POST">
	    <input type="hidden" name="action" value="clientLogin">
	    <input type="hidden" name="appId" value="GGdna">
	    <input type="hidden" name="returnURL" value="https://apps.wikitree.com/apps/clarke11007/apps/ggDNAmatrix.php">
	    <input type="submit" class="button" value="Client Login">
	    </form>
	    
	    <BR/>&nbsp;
	  </p>
	  
</div>


  <div id='GEDcomParmsDIV'><div id='GedComProcessingMsgBox'></div></div>
		<div id=LoadingHeader></div><svg id=TickerTape></svg><div id=LoadingMessage></div>

    <div id='Individuals'></div>
		<div id="AppInfo"></div><BR>
		<svg id="SVGchart" style="background-color:none;"></svg>
	</div>

	<!-- <div class=popupBox id='mydiv'>
			<div id='mydivheader' align=left style='display:block;'>
				<div align=left width=1 id=xxx onclick='closeFloater();' style='background-color: red; display:inline-block; font-family: sans-serif;'>&nbsp;x&nbsp;</div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
				</div>
				<div align=right width=10px id=PIN onclick='unPin();' style='background-color: DarkOrange; transform-origin:50%; transform:rotate(45deg); display:inline-block; font-family: sans-serif; color:#0000FF;  border-left: 10px solid transparent; border-right: 10px solid transparent; border-top: 10px solid transparent; border-bottom: 10px solid transparent; border-radius: 20px;'>T</div>
				<div id='mydivcontent'><B>Click or Rollover someone's name.</B>
				<BR/><I>Click again to pin or unpin an ancestor.</I><BR/>
					<BR/><A >Wiki ID link will take you to their WikiTree profile</A>
					<BR/>
					<BR/>b. Birthdate, Birth Place
					<BR/>d. Date of Death, Place of Death
					<BR/><A>
					<BR/><I>Click fan icon to view new Fan Chart</I>
			</div>
	</div> -->

	<div id="mydiv" draggable="true" style="display: none; position: fixed; left: 20px; background-color: rgb(249, 249, 249); min-width:270px; border: 4px solid darkgreen; border-radius: 15px; padding: 15px; z-index: 100000;" class="ui-draggable ui-draggable-handle popup pop-up">
            <div class="popup-box" style="border-color: rgba(204, 102, 102, .5); background-color: white; border-radius: 10px; border: 2px solid lightgray; padding: 10px;">
            
                <div class="top-info">
                <span style="color:red; position:absolute; right:-0.2em; top:-0.2em; cursor:pointer;"><a onclick="removePopup('mydiv');"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2ZM15.36 14.3C15.65 14.59 15.65 15.07 15.36 15.36C15.21 15.51 15.02 15.58 14.83 15.58C14.64 15.58 14.45 15.51 14.3 15.36L12 13.06L9.7 15.36C9.55 15.51 9.36 15.58 9.17 15.58C8.98 15.58 8.79 15.51 8.64 15.36C8.35 15.07 8.35 14.59 8.64 14.3L10.94 12L8.64 9.7C8.35 9.41 8.35 8.93 8.64 8.64C8.93 8.35 9.41 8.35 9.7 8.64L12 10.94L14.3 8.64C14.59 8.35 15.07 8.35 15.36 8.64C15.65 8.93 15.65 9.41 15.36 9.7L13.06 12L15.36 14.3Z" fill="red"></path>
    </svg></a></span>
                    <div class="image-box"><img id=popupDivIMG style="float:left; padding-right: 10px;" src="https://www.wikitree.com/images/icons/female.gif">
                    <br>
                    </div>
                    <div class="vital-info">
                        <div class="name">
                        <a id=popupDivNameAtag href="https://www.wikitree.com/wiki/Brown-194707" target="_blank">Mme Prime Minister Harriet Brown</a><br/>
                        <span class="tree-links"><a target=_blank id=popupDivURL4fanchart href="#name=Brown-194707&amp;view=fanchart" title="View this person's Ancestors in a Fan Chart"><img style="width:45px; height:30px;" src="https://apps.wikitree.com/apps/clarke11007/pix/fan180.png"></a></span>
                        <span class="tree-links"><a target=_blank id=popupDivURL4descendants href="#name=Brown-194707&amp;view=descendants" title="View this person's Descendants list"><svg width="30" height="30" viewBox="0 0 30 30" stroke="#25422d" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 4 5 L 10 5 L 10 9 L 24 9 M 16 9 L 16 13 L 24 13 M 10 9 L 10 19 L 24 19 M 16 19 L 16 23 L 24 23 M 16 23 L 16 27 L 24 27" fill="none"></path>
        </svg></a></span>
                        <span class="tree-links"><a target=_blank id=popupDivURL4superbig href="#name=Brown-194707&amp;view=superbig" title="View this person's Super (big family) Tree"><img style="width:45px; height:30px;" src="https://apps.wikitree.com/apps/clarke11007/pix/SuperBigFamTree.png"></a></span>
                        </div><br/>
                        <div id=popupDivVITALbirth class="birth vital">b. <strong>1820</strong> in Hampshire, England, United Kingdom.</div>
                        <div id=popupDivVITALdeath class="death vital">d. <strong>22 Feb 1865</strong> in Mara, Ontario, Ontario, Canada.</div>						  
                        <div id=popupDivDNAtestInfo class=""></div>						  
                        
                        
                        <hr class="treeapp-personpopup">
                        WikiTree ID: <span id=popupDivWikiTreeID>Brown-194707</span>&nbsp;&nbsp;<button id=popupDivCopyButton aria-label="Copy ID" class="copyWidget x-widget borderless" onclick="copyDataText(this);" data-copy-text="Brown-194707" style="color:#8fc641; background:white; padding:2px; font-size:16px;" accesskey="i"><img src="https://wikitree.com/images/icons/scissors.png">ID</button>
                        
                    </div>
                </div>

            </div>
  </div>

	<div id="matchesDIV" draggable="true" style="display: none; position: fixed; left: 20px; background-color: rgb(249, 249, 249); border: 4px solid darkgreen; border-radius: 15px; padding: 15px; z-index: 100000;" class="ui-draggable ui-draggable-handle popup pop-up">
            <div class="popup-box" style="border-color: rgba(204, 102, 102, .5); background-color: white; border-radius: 10px; border: 2px solid lightgray; padding: 10px;">
            
                <div class="top-info">
                <span style="color:red; position:absolute; right:-0.2em; top:-0.2em; cursor:pointer;"><a onclick="removePopup('matchesDIV');">
                	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2ZM15.36 14.3C15.65 14.59 15.65 15.07 15.36 15.36C15.21 15.51 15.02 15.58 14.83 15.58C14.64 15.58 14.45 15.51 14.3 15.36L12 13.06L9.7 15.36C9.55 15.51 9.36 15.58 9.17 15.58C8.98 15.58 8.79 15.51 8.64 15.36C8.35 15.07 8.35 14.59 8.64 14.3L10.94 12L8.64 9.7C8.35 9.41 8.35 8.93 8.64 8.64C8.93 8.35 9.41 8.35 9.7 8.64L12 10.94L14.3 8.64C14.59 8.35 15.07 8.35 15.36 8.64C15.65 8.93 15.65 9.41 15.36 9.7L13.06 12L15.36 14.3Z" fill="red"></path>
    </svg></a></span><H2><span id=matchesDIVareNone></span>DNA Match<span id=matchesDIVaddS></span> between ...</H2>
    	<table border=0 align=center>
    		<tr>
    					<td>
                <img id=matchesDivIMG1 style="padding-right: 10px;" src="https://www.wikitree.com/images/icons/female.gif"><BR>
                    <a id=matchesDivNameAtag1 href="https://www.wikitree.com/wiki/Brown-194707" target="_blank">Mme Prime Minister Harriet Brown</a><br/>
                    <div id=matchesDivVITALbirth1 class="birth vital">b. <strong>1820</strong> in Hampshire, England, United Kingdom.</div>
              </td>
					<td width=100px align=center>and</td>                    
    					<td>
                <img id=matchesDivIMG2 style="padding-right: 10px;" src="https://www.wikitree.com/images/icons/male.gif"><BR>
                    <a id=matchesDivNameAtag2 href="https://www.wikitree.com/wiki/Brown-194707" target="_blank">Prime Minister Justin Thyme</a><br/>
                    <div id=matchesDivVITALbirth2 class="birth vital">b. <strong>1820</strong> in Uptergrove, Ontario.</div>
              </td>
            </tr>

            <tr><td id=matchesDivDNAtestInfoTD colspan="3">
            	DNA Test Information will go here .... 

            </td>
          </tr>
        </table>
                    

                 
                   
        </div>

    </div>
  </div>

  <div id="adminLoginDIV" align=center  style="display:none; background-color:orange">
		<TABLE>
			
			<tr style='display:block' id=loginUsingAliasTR>
	      	<td colspan="2" style="padding: 5px; background-color: orange;border-color: beige;" align=center valign=top>
	      		 <P align=left>Login using WikiTree ID: <BR><input type=text id=aliasWikiTreeID name=aliasWikiTreeID onclick='loginUsingAlias();' ><BR>
	      		 	<button class='small' onclick='loginUsingAlias();' >LOGIN</button><br/>
	      
	      	</td>
			</tr>
		</TABLE>
</div>


	<div id="dnaTestComparator">
		<div id="dtcCloser" onClick="dtcCloseComparator()">X</div>
		<div id="dtcSectionContainer"></div>
		<div id="dtcStatus"></div>
		<div id="dtcManualSection">
			<span id="dtcCloseManualButton" onClick="dtcManuallyAddTest(\\'close\\');">X</span>
			<input type="text" class="small" name="dtcManualAddTestId" id="dtcManualAddTestId" value="" size=10>
			<input type="hidden" name="dtcManualAddTestName" id="dtcManualAddTestName" value="">
			<div class="dtcManualPlaceholder" id="dtcManualPlaceholder" data-test-id="" data-test-name=""></div>
			<input type="button" class="button small" name="dtcManualAddButton" id="dtcManualAddButton" value="Add" onClick="dtcDoManuallyAddTest();">
		</div>
		<div id="dtcSectionButtonBox" class="small"></div>
		<span id="dtcHelpButton" class="small">[<a href="/wiki/Help:DNA_Comparison" target="_Help" title="Click here for help on DNA test comparisons">help</a>]</span>
	</div>

<I>Last Updated: 

		23 Feb 2026 - 2:45 pm

</I>
</body>
</html>